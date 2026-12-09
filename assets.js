const STORAGE_KEY = 'bubub_memory_canvas_v3';

const ACCESSORIES = [
  {
    id: 'tape-pink',
    label: 'Washi Pink',
    svg: `<svg viewBox="0 0 120 36"><rect x="4" y="4" width="112" height="28" rx="2" fill="rgba(244,114,182,0.55)" stroke="rgba(255,255,255,0.6)" stroke-dasharray="4 3"/></svg>`
  },
  {
    id: 'tape-cream',
    label: 'Selotip Kraft',
    svg: `<svg viewBox="0 0 120 36"><polygon points="6,4 114,2 118,32 2,34" fill="rgba(217,185,142,0.65)"/></svg>`
  },
  {
    id: 'clip',
    label: 'Paperclip',
    svg: `<svg viewBox="0 0 60 120"><path d="M22 30 V88 A12 12 0 0 0 46 88 V24 A18 18 0 0 0 10 24 V82" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'heart-3d',
    label: 'Puffy Love',
    svg: `<svg viewBox="0 0 100 100"><defs><radialGradient id="hg" cx="35%" cy="30%"><stop offset="0%" stop-color="#fda4af"/><stop offset="60%" stop-color="#e11d48"/><stop offset="100%" stop-color="#881337"/></radialGradient></defs><path d="M50 86 C50 86 10 58 10 31 C10 16 22 6 35 6 C43 6 48 11 50 16 C52 11 57 6 65 6 C78 6 90 16 90 31 C90 58 50 86 50 86 Z" fill="url(#hg)"/></svg>`
  },
  {
    id: 'star-y2k',
    label: 'Y2K Star',
    svg: `<svg viewBox="0 0 100 100"><path d="M50 4 L61 39 L96 50 L61 61 L50 96 L39 61 L4 50 L39 39 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2"/></svg>`
  },
  {
    id: 'cd-disc',
    label: 'Mini CD',
    svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="url(#cdg)" stroke="#cbd5e1" stroke-width="2"/><circle cx="50" cy="50" r="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><defs><linearGradient id="cdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fbcfe8"/><stop offset="50%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#ddd6fe"/></linearGradient></defs></svg>`
  },
  {
    id: 'pin-red',
    label: 'Push Pin',
    svg: `<svg viewBox="0 0 80 80"><ellipse cx="44" cy="54" rx="14" ry="8" fill="rgba(0,0,0,0.2)"/><circle cx="40" cy="34" r="18" fill="#ef4444"/><circle cx="34" cy="28" r="6" fill="rgba(255,255,255,0.65)"/></svg>`
  },
  {
    id: 'crown',
    label: 'Doodle Crown',
    svg: `<svg viewBox="0 0 120 80"><path d="M12 64 L22 22 L46 44 L60 14 L74 44 L98 22 L108 64 Z" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linejoin="round"/></svg>`
  }
];