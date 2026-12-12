const WORKER_URL = 'https://adadeh.tra81898.workers.dev';

const DRAFT_KEY = 'bubub_new_board_draft_v1';

let currentBoardId = null;
let state = {
  theme: 'scrapbook',
  globalMotion: true,
  customBg: null,
  pin: '',
  viewerMode: false,
  items: []
};

let camera = { scale: 1, panX: 0, panY: 0 };
let selectedId = null;
let panMediaMode = false;
let inspectorCollapsed = false;
let mouseNorm = { x: 0, y: 0 };

function getDefaultItems() {
  const initW = Math.min(240, window.innerWidth - 60);
  return [
    {
      id: 'welcome-note',
      type: 'note',
      text: 'tap "+ Foto/Vid" atau "+ Teks" di atas buat mulai nyusun halaman kamu. kalau udah selesai klik "☁️ Simpan & Buat Link"!',
      x: Math.max(24, (window.innerWidth - initW) / 2),
      y: Math.max(130, window.innerHeight * 0.26),
      width: initW,
      rotate: -2,
      zIndex: 1,
      zDepth: 25,
      tiltX: 0,
      tiltY: 0,
      followCursor: true
    }
  ];
}

function detectRepoFromLocation() {
  const host = window.location.hostname;
  if (host.endsWith('.github.io')) {
    const owner = host.split('.')[0];
    const parts = window.location.pathname.split('/').filter(Boolean);
    const repo = parts[0] || `${owner}.github.io`;
    return { owner, repo };
  }
  return null;
}

async function fetchBoardById(boardId) {
  const urls = [];
  if (WORKER_URL) {
    urls.push(`${WORKER_URL}?id=${encodeURIComponent(boardId)}`);
  }
  const detected = detectRepoFromLocation();
  if (detected) {
    urls.push(`https://raw.githubusercontent.com/${detected.owner}/${detected.repo}/main/boards/${boardId}.json?t=${Date.now()}`);
  }
  urls.push(`./boards/${boardId}.json?t=${Date.now()}`);

  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {}
  }
  return null;
}

async function init() {
  const params = new URLSearchParams(window.location.search);
  const boardId = params.get('id');

  if (boardId) {
    currentBoardId = boardId;
    const loader = document.getElementById('loading-overlay');
    loader.classList.remove('hidden');
    loader.classList.add('flex');

    const boardData = await fetchBoardById(boardId);
    loader.classList.add('hidden');
    loader.classList.remove('flex');

    if (boardData) {
      const unlocked = sessionStorage.getItem('unlocked_board_' + boardId) === '1';
      state = {
        theme: boardData.theme || 'scrapbook',
        globalMotion: boardData.globalMotion ?? true,
        customBg: boardData.customBg || null,
        pin: boardData.pin || '',
        viewerMode: !unlocked,
        items: boardData.items || []
      };
    } else {
      alert('Halaman dengan ID tersebut tidak ditemukan. Membuka kanvas baru...');
      window.history.replaceState({}, '', window.location.pathname);
      currentBoardId = null;
      state.items = getDefaultItems();
    }
  } else {
    const draft = localStorage.getItem(DRAFT_KEY);
    if (draft) {
      try {
        state = { ...state, ...JSON.parse(draft), viewerMode: false };
      } catch (e) {
        state.items = getDefaultItems();
      }
    } else {
      state.items = getDefaultItems();
    }
  }

  applyThemeUI();
  applyModeUI();
  applyCameraTransform();
  renderAccessoryGrid();
  renderAllItems();
  setupStageGestures();
  setupCropHandlers();
  startAnimationLoop();
}

function saveDraft() {
  if (currentBoardId) return;
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({
      theme: state.theme,
      globalMotion: state.globalMotion,
      customBg: state.customBg,
      items: state.items
    }));
  } catch (e) {}
}

function resetBoardToBlank() {
  if (!confirm('Bersihkan semua foto & catatan di kanvas ini?')) return;
  deselectAll();
  state.items = [];
  if (!currentBoardId) {
    localStorage.removeItem(DRAFT_KEY);
  }
  renderAllItems();
}

// ==========================================
// SIMPAN MULTI-USER VIA CLOUDFLARE WORKER
// ==========================================
function openSaveModal() {
  const titleEl = document.getElementById('save-modal-title');
  const descEl = document.getElementById('save-modal-desc');
  const pinInput = document.getElementById('board-pin-input');

  if (currentBoardId) {
    titleEl.textContent = '☁️ Perbarui Link Kamu';
    descEl.textContent = 'Perubahan akan langsung tersimpan ke link unik kamu yang sudah ada.';
    pinInput.value = state.pin || '';
  } else {
    titleEl.textContent = '☁️ Simpan & Buat Link Unik';
    descEl.textContent = 'Buat PIN rahasia (3–6 angka/huruf) agar hanya kamu yang bisa mengedit ulang halaman ini nanti.';
    pinInput.value = '';
  }

  document.getElementById('save-modal').classList.remove('hidden');
  document.getElementById('save-modal').classList.add('flex');
}

function closeSaveModal() {
  document.getElementById('save-modal').classList.add('hidden');
  document.getElementById('save-modal').classList.remove('flex');
}

function closeShareModal() {
  document.getElementById('share-modal').classList.add('hidden');
  document.getElementById('share-modal').classList.remove('flex');
}

function copyGeneratedLink() {
  const input = document.getElementById('generated-link-input');
  input.select();
  navigator.clipboard.writeText(input.value).catch(() => document.execCommand('copy'));
  const btn = document.getElementById('btn-copy-share');
  btn.textContent = '✅ Link Tersalin!';
  setTimeout(() => { btn.textContent = '📋 Salin Link'; }, 2000);
}

async function submitSaveBoard() {
  const pinVal = document.getElementById('board-pin-input').value.trim();
  if (pinVal.length < 3) {
    alert('Masukkan PIN minimal 3 karakter!');
    return;
  }

  const btn = document.getElementById('btn-confirm-save');
  btn.textContent = '⏳ Menyimpan ke server...';
  btn.disabled = true;

  try {
    const res = await fetch(WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: currentBoardId,
        pin: pinVal,
        boardData: {
          theme: state.theme,
          globalMotion: state.globalMotion,
          customBg: state.customBg,
          items: state.items
        }
      })
    });

    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Gagal menyimpan');
    }

    currentBoardId = data.id;
    state.pin = pinVal;
    sessionStorage.setItem('unlocked_board_' + currentBoardId, '1');
    localStorage.removeItem(DRAFT_KEY);

    const shareUrl = `${window.location.origin}${window.location.pathname}?id=${currentBoardId}`;
    window.history.replaceState({}, '', `?id=${currentBoardId}`);

    closeSaveModal();
    applyModeUI();

    document.getElementById('generated-link-input').value = shareUrl;
    document.getElementById('share-modal').classList.remove('hidden');
    document.getElementById('share-modal').classList.add('flex');
  } catch (err) {
    alert('Gagal menyimpan: ' + err.message);
  } finally {
    btn.textContent = 'Simpan & Dapatkan Link';
    btn.disabled = false;
  }
}

// ==========================================
// ZOOM IN / ZOOM OUT & PAN CAMERA
// ==========================================
function applyCameraTransform() {
  const camEl = document.getElementById('canvas-camera');
  camEl.style.transform = `translate3d(${camera.panX}px, ${camera.panY}px, 0) scale(${camera.scale})`;
  document.getElementById('zoom-label').textContent = Math.round(camera.scale * 100) + '%';
}

function zoomAt(newScale, focalX, focalY) {
  newScale = Math.min(3.0, Math.max(0.35, newScale));
  const ratio = newScale / camera.scale;
  camera.panX = focalX - (focalX - camera.panX) * ratio;
  camera.panY = focalY - (focalY - camera.panY) * ratio;
  camera.scale = newScale;
  applyCameraTransform();
}

function stepZoom(delta) {
  zoomAt(camera.scale + delta, window.innerWidth / 2, window.innerHeight / 2);
}

function resetCamera() {
  camera = { scale: 1, panX: 0, panY: 0 };
  applyCameraTransform();
}

function setupStageGestures() {
  const stage = document.getElementById('stage-container');
  const pointers = new Map();
  let lastPinchDist = 0;
  let lastPinchMid = null;
  let isPanningBg = false;
  let panStart = { x: 0, y: 0 };
  let camStart = { x: 0, y: 0 };

  stage.addEventListener('pointerdown', (e) => {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 2) {
      isPanningBg = false;
      document.body.classList.remove('is-dragging');
      const pts = Array.from(pointers.values());
      lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      lastPinchMid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      return;
    }

    if (e.target.id === 'stage-container' || e.target.id === 'canvas-camera' || e.target.id === 'canvas-world') {
      deselectAll();
      isPanningBg = true;
      panStart = { x: e.clientX, y: e.clientY };
      camStart = { x: camera.panX, y: camera.panY };
    }
  });

  stage.addEventListener('pointermove', (e) => {
    mouseNorm.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouseNorm.y = (e.clientY / window.innerHeight) * 2 - 1;

    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 2) {
      const pts = Array.from(pointers.values());
      const currDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const currMid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };

      if (lastPinchDist > 0 && lastPinchMid) {
        camera.panX += currMid.x - lastPinchMid.x;
        camera.panY += currMid.y - lastPinchMid.y;
        const scaleFactor = currDist / lastPinchDist;
        zoomAt(camera.scale * scaleFactor, currMid.x, currMid.y);
      }
      lastPinchDist = currDist;
      lastPinchMid = currMid;
    } else if (pointers.size === 1 && isPanningBg) {
      camera.panX = camStart.x + (e.clientX - panStart.x);
      camera.panY = camStart.y + (e.clientY - panStart.y);
      applyCameraTransform();
    }
  });

  const endPointer = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) {
      lastPinchDist = 0;
      lastPinchMid = null;
    }
    if (pointers.size === 0) {
      isPanningBg = false;
    }
  };

  stage.addEventListener('pointerup', endPointer);
  stage.addEventListener('pointercancel', endPointer);

  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.1 : 0.9;
    zoomAt(camera.scale * factor, e.clientX, e.clientY);
  }, { passive: false });
}

window.addEventListener('deviceorientation', (e) => {
  if (e.gamma !== null && e.beta !== null) {
    mouseNorm.x = Math.max(-1, Math.min(1, e.gamma / 30));
    mouseNorm.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
  }
});

// ==========================================
// TEMA, KUSTOM BACKGROUND & MODE VIEWER
// ==========================================
function setTheme(themeName) {
  state.theme = themeName;
  state.customBg = null;
  applyThemeUI();
  saveDraft();
}

function applyThemeUI() {
  document.body.classList.remove(
    'theme-scrapbook',
    'theme-y2k',
    'theme-minimal',
    'theme-retro',
    'theme-brutalism',
    'theme-galaxy'
  );
  document.body.classList.add('theme-' + state.theme);

  if (state.customBg && state.customBg.type === 'color') {
    document.body.style.background = state.customBg.value;
  } else if (state.customBg && state.customBg.type === 'image') {
    document.body.style.background = `url("${state.customBg.value}") center center / cover no-repeat fixed`;
  } else {
    document.body.style.background = '';
  }

  document.querySelectorAll('[data-theme-btn]').forEach(btn => {
    const active = !state.customBg && btn.getAttribute('data-theme-btn') === state.theme;
    btn.classList.toggle('bg-white', active);
    btn.classList.toggle('shadow-sm', active);
    btn.classList.toggle('font-bold', active);
  });
}

function openBgModal() {
  const modal = document.getElementById('bg-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeBgModal() {
  const modal = document.getElementById('bg-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function setCustomBgColor(hexColor) {
  state.customBg = { type: 'color', value: hexColor };
  applyThemeUI();
  saveDraft();
}

function resetCustomBg() {
  state.customBg = null;
  applyThemeUI();
  saveDraft();
  closeBgModal();
}

const bgImageInput = document.getElementById('bg-image-upload');
if (bgImageInput) {
  bgImageInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1280;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        state.customBg = {
          type: 'image',
          value: canvas.toDataURL('image/jpeg', 0.78)
        };
        applyThemeUI();
        saveDraft();
        closeBgModal();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });
}

function toggleGlobalMotion() {
  state.globalMotion = !state.globalMotion;
  const btn = document.getElementById('global-motion-btn');
  btn.innerHTML = state.globalMotion
    ? '🌀 <span>3D: On</span>'
    : '📌 <span>3D: Diam</span>';
  saveDraft();
}

function toggleHideEditorUI(hide) {
  const topbar = document.getElementById('editor-topbar');
  const showBtn = document.getElementById('show-ui-btn');
  if (hide) {
    topbar.classList.add('hidden');
    showBtn.classList.remove('hidden');
    deselectAll();
  } else {
    topbar.classList.remove('hidden');
    showBtn.classList.add('hidden');
  }
}

function toggleInspectorCollapse() {
  inspectorCollapsed = !inspectorCollapsed;
  const body = document.getElementById('inspector-body');
  const btn = document.getElementById('btn-collapse-inspector');
  if (inspectorCollapsed) {
    body.classList.add('hidden');
    btn.textContent = '⌃';
  } else {
    body.classList.remove('hidden');
    btn.textContent = '⌄';
  }
}

function togglePanMediaMode() {
  panMediaMode = !panMediaMode;
  renderAllItems();
  syncInspector();
}

function resetMediaFraming() {
  const item = state.items.find(i => i.id === selectedId);
  if (!item) return;
  item.mediaZoom = 1;
  item.mediaX = 0;
  item.mediaY = 0;
  renderAllItems();
  syncInspector();
  saveDraft();
}

function enterBububMode() {
  deselectAll();
  if (currentBoardId) {
    sessionStorage.removeItem('unlocked_board_' + currentBoardId);
  }
  state.viewerMode = true;
  applyModeUI();
}

function promptUnlockEditor() {
  const input = prompt('Masukkan PIN halaman ini untuk mengedit:');
  if (input === null) return;
  if (input === state.pin) {
    if (currentBoardId) {
      sessionStorage.setItem('unlocked_board_' + currentBoardId, '1');
    }
    state.viewerMode = false;
    applyModeUI();
  } else {
    alert('PIN salah!');
  }
}

function applyModeUI() {
  const topbar = document.getElementById('editor-topbar');
  const showBtn = document.getElementById('show-ui-btn');
  const cornerActions = document.getElementById('viewer-corner-actions');
  const previewBtn = document.getElementById('btn-preview-viewer');
  const zoomCtrl = document.getElementById('zoom-controls');

  if (state.viewerMode) {
    document.body.classList.add('viewer-mode');
    topbar.classList.add('hidden');
    showBtn.classList.add('hidden');
    cornerActions.classList.remove('hidden');
    cornerActions.classList.add('flex');
    zoomCtrl.className = 'fixed bottom-3 left-3 z-40 flex items-center gap-1 bg-black/25 backdrop-blur-md text-white/85 px-2 py-1 rounded-full text-xs transition-opacity duration-150';
    deselectAll();
  } else {
    document.body.classList.remove('viewer-mode');
    topbar.classList.remove('hidden');
    showBtn.classList.add('hidden');
    cornerActions.classList.add('hidden');
    cornerActions.classList.remove('flex');
    previewBtn.classList.toggle('hidden', !currentBoardId);
    zoomCtrl.className = 'fixed top-24 md:top-auto md:bottom-3 left-2.5 z-40 flex items-center gap-1 bg-white/85 backdrop-blur-md text-zinc-800 px-2 py-1 rounded-full shadow-md border border-black/10 text-xs transition-opacity duration-150';
  }
}

// ==========================================
// UPLOAD FOTO (AUTO KOMPRES) & VIDEO
// ==========================================
function getSpawnPosition(itemWidth) {
  const centerX = (window.innerWidth / 2 - camera.panX) / camera.scale - itemWidth / 2;
  const centerY = (window.innerHeight * 0.42 - camera.panY) / camera.scale - itemWidth / 2;
  return {
    x: Math.round(centerX + (Math.random() - 0.5) * 30),
    y: Math.round(centerY + (Math.random() - 0.5) * 30)
  };
}

function compressImageFile(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1100;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const isPng = file.type === 'image/png';
        resolve(isPng ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function readFileAsDataURL(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

document.getElementById('media-upload').addEventListener('change', async (e) => {
  const files = Array.from(e.target.files || []);
  let lastId = null;

  for (const file of files) {
    const isVideo = file.type.startsWith('video/');
    if (isVideo && file.size > 8 * 1024 * 1024) {
      alert('Ukuran video maksimal 8MB agar cepat disimpan ke link.');
      continue;
    }

    const dataUrl = isVideo ? await readFileAsDataURL(file) : await compressImageFile(file);
    const isPng = file.type === 'image/png';
    const defaultW = Math.min(isVideo ? 220 : 190, Math.round(window.innerWidth * 0.55));
    const pos = getSpawnPosition(defaultW);
    const id = 'item-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
    lastId = id;

    state.items.push({
      id,
      type: isVideo ? 'video' : 'image',
      src: dataUrl,
      caption: 'our moment ♥',
      frame: isPng ? 'frameless' : 'polaroid',
      aspectRatio: 'auto',
      mediaZoom: 1,
      mediaX: 0,
      mediaY: 0,
      stickerOutline: isPng,
      outlineSize: 4,
      shadowSize: 18,
      x: pos.x,
      y: pos.y,
      width: defaultW,
      rotate: Math.round((Math.random() - 0.5) * 12),
      zIndex: state.items.length + 1,
      zDepth: isPng ? 45 : 10,
      tiltX: 0,
      tiltY: 0,
      followCursor: true
    });
  }
  e.target.value = '';
  renderAllItems();
  if (lastId) selectItem(lastId);
  saveDraft();
});

function addNoteItem() {
  const id = 'note-' + Date.now();
  const w = Math.min(200, Math.round(window.innerWidth * 0.58));
  const pos = getSpawnPosition(w);
  state.items.push({
    id,
    type: 'note',
    text: 'tulis pesan manis di sini...',
    x: pos.x,
    y: pos.y,
    width: w,
    rotate: Math.round((Math.random() - 0.5) * 10),
    zIndex: state.items.length + 1,
    zDepth: 20,
    tiltX: 0,
    tiltY: 0,
    followCursor: true
  });
  renderAllItems();
  selectItem(id);
  saveDraft();
}

function renderAccessoryGrid() {
  const grid = document.getElementById('accessory-grid');
  grid.innerHTML = ACCESSORIES.map(acc => `
    <button onclick="addAccessory('${acc.id}')" class="p-2 rounded-xl border hover:border-pink-500 hover:bg-pink-50 transition flex flex-col items-center gap-1">
      <div class="w-11 h-11 flex items-center justify-center">${acc.svg}</div>
      <span class="text-[10px] font-medium">${acc.label}</span>
    </button>
  `).join('');
}

function openAccessoryModal() {
  document.getElementById('accessory-modal').classList.remove('hidden');
  document.getElementById('accessory-modal').classList.add('flex');
}

function closeAccessoryModal() {
  document.getElementById('accessory-modal').classList.add('hidden');
  document.getElementById('accessory-modal').classList.remove('flex');
}

function addAccessory(accId) {
  const acc = ACCESSORIES.find(a => a.id === accId);
  if (!acc) return;
  const id = 'acc-' + Date.now();
  const pos = getSpawnPosition(90);
  state.items.push({
    id,
    type: 'accessory',
    svg: acc.svg,
    x: pos.x,
    y: pos.y,
    width: 90,
    rotate: Math.round((Math.random() - 0.5) * 20),
    zIndex: state.items.length + 5,
    zDepth: 55,
    tiltX: 0,
    tiltY: 0,
    followCursor: true
  });
  closeAccessoryModal();
  renderAllItems();
  selectItem(id);
  saveDraft();
}

// ==========================================
// MODAL CROP FOTO INTERAKTIF
// ==========================================
let cropRect = { x: 20, y: 20, w: 160, h: 160 };
let cropPresetRatio = null;

function openCropModal() {
  const item = state.items.find(i => i.id === selectedId);
  if (!item || item.type !== 'image') return;

  const modal = document.getElementById('crop-modal');
  const img = document.getElementById('crop-target-img');
  img.onload = () => {
    const iw = img.clientWidth;
    const ih = img.clientHeight;
    const size = Math.round(Math.min(iw, ih) * 0.8);
    cropRect = {
      x: Math.round((iw - size) / 2),
      y: Math.round((ih - size) / 2),
      w: size,
      h: size
    };
    cropPresetRatio = null;
    updateCropRatioButtons('free');
    renderCropBox();
  };
  img.src = item.src;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeCropModal() {
  const modal = document.getElementById('crop-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function updateCropRatioButtons(activeKey) {
  document.querySelectorAll('[data-crop-ratio]').forEach(btn => {
    const isAct = btn.getAttribute('data-crop-ratio') === activeKey;
    btn.className = isAct
      ? 'px-3 py-1.5 rounded-xl bg-pink-600 font-semibold'
      : 'px-3 py-1.5 rounded-xl bg-white/10 font-semibold';
  });
}

function setCropPreset(key) {
  updateCropRatioButtons(key);
  const img = document.getElementById('crop-target-img');
  const iw = img.clientWidth;
  const ih = img.clientHeight;

  const map = { 'free': null, '1:1': 1, '4:5': 4 / 5, '3:4': 3 / 4, '16:9': 16 / 9 };
  cropPresetRatio = map[key];

  if (cropPresetRatio) {
    let w = iw * 0.8;
    let h = w / cropPresetRatio;
    if (h > ih * 0.85) {
      h = ih * 0.85;
      w = h * cropPresetRatio;
    }
    cropRect = {
      x: Math.round((iw - w) / 2),
      y: Math.round((ih - h) / 2),
      w: Math.round(w),
      h: Math.round(h)
    };
    renderCropBox();
  }
}

function renderCropBox() {
  const box = document.getElementById('crop-box');
  box.style.left = cropRect.x + 'px';
  box.style.top = cropRect.y + 'px';
  box.style.width = cropRect.w + 'px';
  box.style.height = cropRect.h + 'px';
}

function setupCropHandlers() {
  const box = document.getElementById('crop-box');
  let mode = null;
  let startX = 0, startY = 0;
  let origRect = null;

  box.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    mode = e.target.dataset.handle || 'move';
    startX = e.clientX;
    startY = e.clientY;
    origRect = { ...cropRect };
    box.setPointerCapture(e.pointerId);
  });

  box.addEventListener('pointermove', (e) => {
    if (!mode || !origRect) return;
    const img = document.getElementById('crop-target-img');
    const maxW = img.clientWidth;
    const maxH = img.clientHeight;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const minSize = 44;

    if (mode === 'move') {
      cropRect.x = Math.max(0, Math.min(maxW - origRect.w, origRect.x + dx));
      cropRect.y = Math.max(0, Math.min(maxH - origRect.h, origRect.y + dy));
    } else {
      let { x, y, w, h } = origRect;
      if (mode.includes('e')) w = Math.max(minSize, Math.min(maxW - x, origRect.w + dx));
      if (mode.includes('s')) h = Math.max(minSize, Math.min(maxH - y, origRect.h + dy));
      if (mode.includes('w')) {
        const newX = Math.max(0, Math.min(origRect.x + origRect.w - minSize, origRect.x + dx));
        w = origRect.w + (origRect.x - newX);
        x = newX;
      }
      if (mode.includes('n')) {
        const newY = Math.max(0, Math.min(origRect.y + origRect.h - minSize, origRect.y + dy));
        h = origRect.h + (origRect.y - newY);
        y = newY;
      }

      if (cropPresetRatio) {
        h = w / cropPresetRatio;
        if (y + h > maxH) {
          h = maxH - y;
          w = h * cropPresetRatio;
        }
      }
      cropRect = { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) };
    }
    renderCropBox();
  });

  const endCropDrag = () => { mode = null; origRect = null; };
  box.addEventListener('pointerup', endCropDrag);
  box.addEventListener('pointercancel', endCropDrag);
}

function applyCropImage() {
  const item = state.items.find(i => i.id === selectedId);
  const dispImg = document.getElementById('crop-target-img');
  if (!item || !dispImg.clientWidth) return;

  const scaleX = dispImg.naturalWidth / dispImg.clientWidth;
  const scaleY = dispImg.naturalHeight / dispImg.clientHeight;

  const sx = Math.round(cropRect.x * scaleX);
  const sy = Math.round(cropRect.y * scaleY);
  const sw = Math.max(10, Math.round(cropRect.w * scaleX));
  const sh = Math.max(10, Math.round(cropRect.h * scaleY));

  const canvas = document.createElement('canvas');
  canvas.width = sw;
  canvas.height = sh;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(dispImg, sx, sy, sw, sh, 0, 0, sw, sh);

  item.src = canvas.toDataURL('image/png');
  item.mediaZoom = 1;
  item.mediaX = 0;
  item.mediaY = 0;

  closeCropModal();
  renderAllItems();
  syncInspector();
  saveDraft();
}

// ==========================================
// AUTO HAPUS BACKGROUND (CLIENT-SIDE CUTOUT)
// ==========================================
function removeSelectedBackground() {
  const item = state.items.find(i => i.id === selectedId);
  if (!item || item.type !== 'image') return;

  const btn = document.getElementById('btn-remove-bg');
  btn.textContent = '⏳ Memotong...';
  btn.disabled = true;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const canvas = document.createElement('canvas');
    const maxDim = 900;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);

    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;
    const w = canvas.width;
    const h = canvas.height;

    const corners = [
      [0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1],
      [Math.floor(w / 2), 0], [0, Math.floor(h / 2)], [w - 1, Math.floor(h / 2)]
    ];
    const bgSamples = corners.map(([cx, cy]) => {
      const idx = (cy * w + cx) * 4;
      return [data[idx], data[idx + 1], data[idx + 2]];
    });

    const visited = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let head = 0, tail = 0;

    function colorDist(r, g, b) {
      let minD = 9999;
      for (let i = 0; i < bgSamples.length; i++) {
        const dr = r - bgSamples[i][0];
        const dg = g - bgSamples[i][1];
        const db = b - bgSamples[i][2];
        const d = Math.sqrt(dr * dr + dg * dg + db * db);
        if (d < minD) minD = d;
      }
      return minD;
    }

    for (let x = 0; x < w; x++) {
      queue[tail++] = x;
      queue[tail++] = (h - 1) * w + x;
    }
    for (let y = 0; y < h; y++) {
      queue[tail++] = y * w;
      queue[tail++] = y * w + (w - 1);
    }

    const tolerance = 56;
    while (head < tail) {
      const pos = queue[head++];
      if (visited[pos]) continue;
      visited[pos] = 1;

      const idx = pos * 4;
      const dist = colorDist(data[idx], data[idx + 1], data[idx + 2]);
      if (dist < tolerance) {
        data[idx + 3] = dist > tolerance - 14 ? Math.round(((dist - (tolerance - 14)) / 14) * 180) : 0;

        const x = pos % w;
        const y = (pos - x) / w;
        if (x > 0 && !visited[pos - 1]) queue[tail++] = pos - 1;
        if (x < w - 1 && !visited[pos + 1]) queue[tail++] = pos + 1;
        if (y > 0 && !visited[pos - w]) queue[tail++] = pos - w;
        if (y < h - 1 && !visited[pos + w]) queue[tail++] = pos + w;
      }
    }

    ctx.putImageData(imgData, 0, 0);
    item.src = canvas.toDataURL('image/png');
    item.frame = 'frameless';
    item.aspectRatio = 'auto';
    item.stickerOutline = true;
    item.zDepth = Math.max(item.zDepth, 45);

    btn.textContent = '🪄 Hapus BG';
    btn.disabled = false;
    renderAllItems();
    syncInspector();
    saveDraft();
  };
  img.src = item.src;
}

// ==========================================
// RENDER KANVAS & DRAG (KANVAS / ISI FOTO)
// ==========================================
function renderAllItems() {
  const world = document.getElementById('canvas-world');
  world.innerHTML = '';

  state.items.forEach(item => {
    const isSel = item.id === selectedId && !state.viewerMode;
    const el = document.createElement('div');
    el.className = 'canvas-item' + (isSel ? ' selected' : '') + (isSel && panMediaMode ? ' pan-media-active' : '');
    el.dataset.id = item.id;
    el.style.left = item.x + 'px';
    el.style.top = item.y + 'px';
    el.style.width = item.width + 'px';
    el.style.zIndex = item.zIndex;

    if (item.type === 'image' || item.type === 'video') {
      const frameClass = 'frame-' + (item.frame || 'polaroid');
      const isFrameless = item.frame === 'frameless';
      const isSquareShape = item.frame === 'heart' || item.frame === 'star';
      const effectiveRatio = isSquareShape ? '1/1' : (item.aspectRatio || 'auto');

      let filterStyle = '';
      if (isFrameless) {
        const s = item.stickerOutline ? (item.outlineSize ?? 4) : 0;
        const sh = item.shadowSize ?? 18;
        const parts = [];
        if (s > 0) {
          parts.push(`drop-shadow(${s}px 0 0 #fff)`);
          parts.push(`drop-shadow(-${s}px 0 0 #fff)`);
          parts.push(`drop-shadow(0 ${s}px 0 #fff)`);
          parts.push(`drop-shadow(0 -${s}px 0 #fff)`);
        }
        if (sh > 0) {
          parts.push(`drop-shadow(0 ${Math.round(sh * 0.6)}px ${sh}px rgba(0,0,0,0.35))`);
        }
        filterStyle = `filter: ${parts.join(' ')};`;
      }

      const mZoom = item.mediaZoom ?? 1;
      const mX = item.mediaX ?? 0;
      const mY = item.mediaY ?? 0;
      const mediaTransform = `transform: translate(${mX}%, ${mY}%) scale(${mZoom}); transform-origin: center center;`;
      const mediaFitClass = effectiveRatio !== 'auto'
        ? 'w-full h-full object-cover block pointer-events-none'
        : 'w-full h-auto block pointer-events-none';

      const innerStyle = effectiveRatio !== 'auto' ? `style="aspect-ratio: ${effectiveRatio};"` : '';

      const mediaHtml = item.type === 'video'
        ? `<video src="${item.src}" autoplay loop muted playsinline class="${mediaFitClass}" style="${mediaTransform}"></video>`
        : `<img src="${item.src}" class="${mediaFitClass}" style="${filterStyle} ${mediaTransform}" />`;

      const captionHtml = (item.frame === 'polaroid' || item.frame === 'dark-polaroid')
        ? `<div class="font-handwriting text-xl text-center mt-1.5 pointer-events-none">${item.caption || ''}</div>`
        : '';

      const digicamOverlay = item.frame === 'digicam'
        ? `<div class="font-pixel text-xs text-emerald-400 flex justify-between px-1 pt-1 pointer-events-none"><span>● REC</span><span>'26 12 08</span></div>`
        : '';

      el.innerHTML = `
        <div class="${frameClass} relative">
          <div class="media-inner relative overflow-hidden" ${innerStyle}>
            ${mediaHtml}
            <div class="glare-overlay"></div>
          </div>
          ${captionHtml}
          ${digicamOverlay}
        </div>
      `;
    } else if (item.type === 'note') {
      el.innerHTML = `
        <div class="bg-amber-100/95 text-zinc-800 p-3.5 rounded-xl shadow-xl border border-amber-300/60 relative">
          <div class="font-handwriting text-xl leading-snug whitespace-pre-wrap pointer-events-none">${item.text}</div>
          <div class="glare-overlay"></div>
        </div>
      `;
    } else if (item.type === 'accessory') {
      el.innerHTML = `
        <div class="w-full drop-shadow-md pointer-events-none">
          ${item.svg}
        </div>
      `;
    }

    attachDragHandler(el, item);
    world.appendChild(el);
  });
}

function attachDragHandler(el, item) {
  let activeDragId = null;
  let startX = 0, startY = 0;
  let origX = 0, origY = 0;
  let origMX = 0, origMY = 0;
  let hasMoved = false;

  el.addEventListener('pointerdown', (e) => {
    if (state.viewerMode) return;
    if (!e.isPrimary) {
      activeDragId = null;
      document.body.classList.remove('is-dragging');
      return;
    }

    e.stopPropagation();
    const wasAlreadySelected = selectedId === item.id;
    selectItem(item.id);

    activeDragId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    origX = item.x;
    origY = item.y;
    origMX = item.mediaX ?? 0;
    origMY = item.mediaY ?? 0;
    hasMoved = false;
    el.dataset.panningInside = (wasAlreadySelected && panMediaMode && (item.type === 'image' || item.type === 'video')) ? '1' : '0';

    el.setPointerCapture(e.pointerId);
  });

  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== activeDragId) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!hasMoved && Math.hypot(dx, dy) > 4) {
      hasMoved = true;
      document.body.classList.add('is-dragging');
    }

    if (hasMoved) {
      if (el.dataset.panningInside === '1') {
        const sensitivity = 100 / Math.max(80, item.width * camera.scale);
        item.mediaX = Math.max(-50, Math.min(50, Math.round(origMX + dx * sensitivity)));
        item.mediaY = Math.max(-50, Math.min(50, Math.round(origMY + dy * sensitivity)));
        const mediaEl = el.querySelector('img, video');
        if (mediaEl) {
          mediaEl.style.transform = `translate(${item.mediaX}%, ${item.mediaY}%) scale(${item.mediaZoom ?? 1})`;
        }
      } else {
        item.x = origX + dx / camera.scale;
        item.y = origY + dy / camera.scale;
        el.style.left = item.x + 'px';
        el.style.top = item.y + 'px';
      }
    }
  });

  const finishDrag = (e) => {
    if (e.pointerId !== activeDragId) return;
    activeDragId = null;
    document.body.classList.remove('is-dragging');
    if (hasMoved) {
      syncInspector();
      saveDraft();
    }
  };

  el.addEventListener('pointerup', finishDrag);
  el.addEventListener('pointercancel', finishDrag);
}

function selectItem(id) {
  if (state.viewerMode) return;
  if (selectedId !== id) panMediaMode = false;
  selectedId = id;
  document.querySelectorAll('.canvas-item').forEach(el => {
    const isSel = el.dataset.id === id;
    el.classList.toggle('selected', isSel);
    el.classList.toggle('pan-media-active', isSel && panMediaMode);
  });
  syncInspector();
}

function deselectAll() {
  selectedId = null;
  panMediaMode = false;
  document.querySelectorAll('.canvas-item').forEach(el => {
    el.classList.remove('selected', 'pan-media-active');
  });
  document.getElementById('inspector-panel').classList.add('hidden');
  document.getElementById('inspector-panel').classList.remove('flex');
}

function syncInspector() {
  const item = state.items.find(i => i.id === selectedId);
  const panel = document.getElementById('inspector-panel');
  if (!item) {
    panel.classList.add('hidden');
    return;
  }
  panel.classList.remove('hidden');
  panel.classList.add('flex');

  const labels = { image: 'Atur Foto', video: 'Atur Video', note: 'Atur Catatan', accessory: 'Atur Stiker' };
  document.getElementById('inspector-title').textContent = labels[item.type] || 'Atur Elemen';

  const canEditText = item.type === 'note' || item.frame === 'polaroid' || item.frame === 'dark-polaroid';
  document.getElementById('btn-edit-text').classList.toggle('hidden', !canEditText);

  const yesBtn = document.getElementById('btn-follow-yes');
  const noBtn = document.getElementById('btn-follow-no');
  if (item.followCursor) {
    yesBtn.className = 'py-1.5 px-2 rounded-lg font-semibold border bg-indigo-600 text-white border-indigo-600';
    noBtn.className = 'py-1.5 px-2 rounded-lg font-semibold border bg-white text-zinc-700 border-zinc-200';
  } else {
    noBtn.className = 'py-1.5 px-2 rounded-lg font-semibold border bg-zinc-800 text-white border-zinc-800';
    yesBtn.className = 'py-1.5 px-2 rounded-lg font-semibold border bg-white text-zinc-700 border-zinc-200';
  }

  const photoControls = document.getElementById('photo-controls');
  if (item.type === 'image' || item.type === 'video') {
    photoControls.classList.remove('hidden');
    document.getElementById('image-only-actions').classList.toggle('hidden', item.type !== 'image');
    document.getElementById('frame-select').value = item.frame || 'polaroid';

    const isFixedSquare = item.frame === 'heart' || item.frame === 'star';
    document.getElementById('ratio-box').classList.toggle('opacity-40', isFixedSquare);
    document.getElementById('ratio-select').disabled = isFixedSquare;
    document.getElementById('ratio-select').value = isFixedSquare ? '1/1' : (item.aspectRatio || 'auto');

    const panBtn = document.getElementById('btn-pan-media-mode');
    if (panMediaMode) {
      panBtn.className = 'w-full py-1.5 px-2.5 rounded-lg font-bold border bg-sky-600 text-white border-sky-600 transition text-[11px]';
      panBtn.textContent = '👆 Geser Isi Foto: AKTIF (Seret Foto)';
    } else {
      panBtn.className = 'w-full py-1.5 px-2.5 rounded-lg font-semibold border bg-white text-sky-900 border-sky-300 transition text-[11px]';
      panBtn.textContent = '👆 Mode Geser Isi Foto: Mati';
    }

    document.getElementById('rng-mzoom').value = item.mediaZoom ?? 1;
    document.getElementById('val-mzoom').textContent = (item.mediaZoom ?? 1).toFixed(2) + 'x';
    document.getElementById('rng-mx').value = item.mediaX ?? 0;
    document.getElementById('val-mx').textContent = (item.mediaX ?? 0) + '%';
    document.getElementById('rng-my').value = item.mediaY ?? 0;
    document.getElementById('val-my').textContent = (item.mediaY ?? 0) + '%';

    document.getElementById('cutout-controls').classList.toggle('hidden', item.frame !== 'frameless');
    document.getElementById('chk-outline').checked = !!item.stickerOutline;
    document.getElementById('rng-outline').value = item.outlineSize ?? 4;
    document.getElementById('val-outline').textContent = (item.outlineSize ?? 4) + 'px';
    document.getElementById('rng-shadow').value = item.shadowSize ?? 18;
    document.getElementById('val-shadow').textContent = (item.shadowSize ?? 18) + 'px';
  } else {
    photoControls.classList.add('hidden');
  }

  document.getElementById('rng-width').value = item.width;
  document.getElementById('val-width').textContent = item.width + 'px';
  document.getElementById('rng-rotate').value = item.rotate;
  document.getElementById('val-rotate').textContent = item.rotate + '°';
  document.getElementById('rng-z').value = item.zDepth;
  document.getElementById('val-z').textContent = item.zDepth + 'px';
  document.getElementById('rng-tx').value = item.tiltX;
  document.getElementById('val-tx').textContent = item.tiltX + '°';
  document.getElementById('rng-ty').value = item.tiltY;
  document.getElementById('val-ty').textContent = item.tiltY + '°';
}

function editSelectedText() {
  const item = state.items.find(i => i.id === selectedId);
  if (!item) return;
  if (item.type === 'note') {
    const next = prompt('Ubah isi catatan:', item.text);
    if (next !== null) {
      item.text = next;
      renderAllItems();
      saveDraft();
    }
  } else if (item.frame === 'polaroid' || item.frame === 'dark-polaroid') {
    const next = prompt('Ubah tulisan bawah Polaroid:', item.caption || '');
    if (next !== null) {
      item.caption = next;
      renderAllItems();
      saveDraft();
    }
  }
}

function updateSelected(key, value) {
  const item = state.items.find(i => i.id === selectedId);
  if (!item) return;
  item[key] = value;
  renderAllItems();
  syncInspector();
  saveDraft();
}

function changeLayer(delta) {
  const item = state.items.find(i => i.id === selectedId);
  if (!item) return;
  item.zIndex = Math.max(1, (item.zIndex || 1) + delta);
  renderAllItems();
  saveDraft();
}

function deleteSelected() {
  state.items = state.items.filter(i => i.id !== selectedId);
  deselectAll();
  renderAllItems();
  saveDraft();
}

// ==========================================
// LOOP ANIMASI 3D CURSOR & PARALLAX
// ==========================================
function startAnimationLoop() {
  function tick() {
    const nodes = document.querySelectorAll('.canvas-item');
    nodes.forEach(el => {
      const item = state.items.find(i => i.id === el.dataset.id);
      if (!item) return;

      const active3D = state.globalMotion && item.followCursor;
      const depthFactor = 1 + (item.zDepth || 0) / 140;

      const cursorTiltY = active3D ? mouseNorm.x * 11 * depthFactor : 0;
      const cursorTiltX = active3D ? -mouseNorm.y * 11 * depthFactor : 0;
      const cursorShiftX = active3D ? mouseNorm.x * 14 * depthFactor : 0;
      const cursorShiftY = active3D ? mouseNorm.y * 14 * depthFactor : 0;

      const totalZ = item.zDepth || 0;
      const totalRX = (item.tiltX || 0) + cursorTiltX;
      const totalRY = (item.tiltY || 0) + cursorTiltY;
      const totalRZ = item.rotate || 0;

      el.style.transform = `translate3d(${cursorShiftX}px, ${cursorShiftY}px, ${totalZ}px) rotateX(${totalRX}deg) rotateY(${totalRY}deg) rotateZ(${totalRZ}deg)`;

      const glare = el.querySelector('.glare-overlay');
      if (glare) {
        if (active3D) {
          const gx = 50 + mouseNorm.x * 45;
          const gy = 50 + mouseNorm.y * 45;
          glare.style.opacity = '0.45';
          glare.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.85), transparent 65%)`;
        } else {
          glare.style.opacity = '0';
        }
      }
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

init();