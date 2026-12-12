const ACCESSORIES = [
  // === BAWAAN KLASIK ===
  {
    id: 'tape-beige',
    label: 'Selotip Krem',
    svg: `<svg viewBox="0 0 120 45" class="w-full h-full"><polygon points="6,4 114,2 110,41 2,43" fill="#f3e5ab" fill-opacity="0.88" stroke="#d4c27a" stroke-width="1.5"/></svg>`
  },
  {
    id: 'heart-glossy',
    label: 'Hati Merah',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M50 88 C50 88 10 60 10 34 C10 18 22 10 35 10 C43 10 48 15 50 20 C52 15 57 10 65 10 C78 10 90 18 90 34 C90 60 50 88 50 88 Z" fill="#f43f5e" stroke="#fff" stroke-width="4"/><ellipse cx="33" cy="28" rx="8" ry="4" transform="rotate(-30 33 28)" fill="#fff" fill-opacity="0.65"/></svg>`
  },
  {
    id: 'star-y2k',
    label: 'Bintang Emas',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><polygon points="50,6 63,36 95,39 70,60 78,92 50,74 22,92 30,60 5,39 37,36" fill="#facc15" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'sparkle-4',
    label: 'Kilau',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M50 5 Q54 46 95 50 Q54 54 50 95 Q46 54 5 50 Q46 46 50 5 Z" fill="#fef08a" stroke="#eab308" stroke-width="3"/></svg>`
  },

  // === 1-8: WASHI TAPE, PIN & SCRAPBOOK ===
  {
    id: 'tape-pink-dots',
    label: 'Tape Polka',
    svg: `<svg viewBox="0 0 120 45" class="w-full h-full"><polygon points="4,5 116,3 112,40 8,42" fill="#fbcfe8" stroke="#f472b6" stroke-width="1.5"/><circle cx="25" cy="16" r="3.5" fill="#fff"/><circle cx="50" cy="28" r="3.5" fill="#fff"/><circle cx="75" cy="15" r="3.5" fill="#fff"/><circle cx="98" cy="27" r="3.5" fill="#fff"/></svg>`
  },
  {
    id: 'tape-gingham',
    label: 'Tape Kotak',
    svg: `<svg viewBox="0 0 120 45" class="w-full h-full"><polygon points="5,4 115,4 112,41 3,41" fill="#dbeafe"/><rect x="20" y="4" width="14" height="37" fill="#93c5fd" fill-opacity="0.55"/><rect x="52" y="4" width="14" height="37" fill="#93c5fd" fill-opacity="0.55"/><rect x="84" y="4" width="14" height="37" fill="#93c5fd" fill-opacity="0.55"/><rect x="4" y="16" width="111" height="12" fill="#60a5fa" fill-opacity="0.35"/></svg>`
  },
  {
    id: 'tape-starry',
    label: 'Tape Bintang',
    svg: `<svg viewBox="0 0 120 45" class="w-full h-full"><polygon points="3,6 117,3 114,39 6,42" fill="#312e81"/><text x="16" y="29" fill="#fde047" font-size="18">★  ✦  ★  ✦</text></svg>`
  },
  {
    id: 'tape-clear',
    label: 'Selotip Bening',
    svg: `<svg viewBox="0 0 120 45" class="w-full h-full"><polygon points="6,5 114,3 110,40 3,42" fill="#ffffff" fill-opacity="0.42" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 2"/></svg>`
  },
  {
    id: 'paperclip-silver',
    label: 'Klip Kertas',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M35 28 V70 A15 15 0 0 0 65 70 V22 A10 10 0 0 0 45 22 V66 A5 5 0 0 0 55 66 V30" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'pushpin-red',
    label: 'Pin Jarum',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><line x1="50" y1="58" x2="50" y2="92" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/><ellipse cx="50" cy="56" rx="22" ry="9" fill="#dc2626"/><rect x="38" y="28" width="24" height="28" rx="4" fill="#ef4444"/><ellipse cx="50" cy="28" rx="18" ry="8" fill="#f87171"/></svg>`
  },
  {
    id: 'wax-seal',
    label: 'Segel Lilin',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="50" cy="50" r="38" fill="#be123c" stroke="#9f1239" stroke-width="5"/><circle cx="50" cy="50" r="27" fill="none" stroke="#fda4af" stroke-width="2" stroke-opacity="0.5"/><path d="M50 66 C50 66 32 53 32 42 C32 35 38 31 43 31 C47 31 49 34 50 36 C51 34 53 31 57 31 C62 31 68 35 68 42 C68 53 50 66 50 66 Z" fill="#fecdd3"/></svg>`
  },
  {
    id: 'postmark-stamp',
    label: 'Cap Pos',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="38" cy="50" r="24" fill="none" stroke="#334155" stroke-width="3"/><circle cx="38" cy="50" r="18" fill="none" stroke="#334155" stroke-width="1.5"/><text x="23" y="54" fill="#334155" font-size="10" font-weight="bold">LOVE</text><path d="M62 38 Q72 32 82 38 T96 38 M62 50 Q72 44 82 50 T96 50 M62 62 Q72 56 82 62 T96 62" fill="none" stroke="#334155" stroke-width="2.5"/></svg>`
  },

  // === 9-17: Y2K & CYBER ===
  {
    id: 'y2k-cd',
    label: 'CD Disc',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="50" cy="50" r="42" fill="#e2e8f0" stroke="#fff" stroke-width="3"/><path d="M50 50 L20 20 A42 42 0 0 1 65 10 Z" fill="#f472b6" fill-opacity="0.45"/><path d="M50 50 L80 80 A42 42 0 0 1 35 90 Z" fill="#38bdf8" fill-opacity="0.45"/><circle cx="50" cy="50" r="14" fill="#fff" stroke="#94a3b8" stroke-width="2"/><circle cx="50" cy="50" r="6" fill="#64748b"/></svg>`
  },
  {
    id: 'y2k-butterfly',
    label: 'Kupu Y2K',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M48 48 C25 15 6 25 14 52 C20 66 38 60 48 54 Z" fill="#38bdf8" stroke="#fff" stroke-width="3"/><path d="M52 48 C75 15 94 25 86 52 C80 66 62 60 52 54 Z" fill="#38bdf8" stroke="#fff" stroke-width="3"/><path d="M48 54 C28 62 20 82 36 86 C45 88 49 72 49 58 Z" fill="#818cf8" stroke="#fff" stroke-width="3"/><path d="M52 54 C72 62 80 82 64 86 C55 88 51 72 51 58 Z" fill="#818cf8" stroke="#fff" stroke-width="3"/><rect x="47" y="34" width="6" height="36" rx="3" fill="#1e1b4b"/></svg>`
  },
  {
    id: 'pixel-heart',
    label: 'Hati Pixel',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M22 22 H42 V32 H58 V22 H78 V32 H88 V52 H78 V62 H68 V72 H58 V82 H42 V72 H32 V62 H22 V52 H12 V32 H22 Z" fill="#ec4899" stroke="#18181b" stroke-width="4"/><rect x="24" y="34" width="10" height="10" fill="#fbcfe8"/></svg>`
  },
  {
    id: 'disco-ball',
    label: 'Bola Disko',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><line x1="50" y1="2" x2="50" y2="18" stroke="#94a3b8" stroke-width="3"/><circle cx="50" cy="54" r="36" fill="#cbd5e1" stroke="#fff" stroke-width="3"/><ellipse cx="50" cy="54" rx="22" ry="36" fill="none" stroke="#64748b" stroke-width="2"/><ellipse cx="50" cy="54" rx="36" ry="14" fill="none" stroke="#64748b" stroke-width="2"/><line x1="50" y1="18" x2="50" y2="90" stroke="#64748b" stroke-width="2"/><circle cx="38" cy="40" r="5" fill="#fff"/></svg>`
  },
  {
    id: 'lightning-bolt',
    label: 'Petir Neon',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><polygon points="56,8 22,54 48,54 40,92 78,44 52,44" fill="#fde047" stroke="#18181b" stroke-width="4" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'cherry-gloss',
    label: 'Lip Gloss',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><rect x="36" y="38" width="28" height="50" rx="8" fill="#fb7185" stroke="#fff" stroke-width="3"/><rect x="38" y="14" width="24" height="24" rx="4" fill="#f43f5e" stroke="#fff" stroke-width="3"/><rect x="43" y="46" width="6" height="32" rx="3" fill="#fff" fill-opacity="0.6"/></svg>`
  },
  {
    id: 'cyber-star-ring',
    label: 'Planet Y2K',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="50" cy="50" r="22" fill="#a855f7" stroke="#fff" stroke-width="3"/><ellipse cx="50" cy="50" rx="42" ry="13" transform="rotate(-22 50 50)" fill="none" stroke="#38bdf8" stroke-width="5"/></svg>`
  },
  {
    id: 'y2k-tribals',
    label: 'Sayap Y2K',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M50 62 C32 32 8 28 10 48 C12 60 28 60 36 58 C24 68 26 80 42 74 L50 68 L58 74 C74 80 76 68 64 58 C72 60 88 60 90 48 C92 28 68 32 50 62 Z" fill="#f472b6" stroke="#fff" stroke-width="3"/></svg>`
  },
  {
    id: 'y2k-headphones',
    label: 'Headphone',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M22 56 V48 A28 28 0 0 1 78 48 V56" fill="none" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/><rect x="14" y="50" width="16" height="28" rx="8" fill="#38bdf8" stroke="#fff" stroke-width="2.5"/><rect x="70" y="50" width="16" height="28" rx="8" fill="#38bdf8" stroke="#fff" stroke-width="2.5"/></svg>`
  },

  // === 18-25: RETRO WEB 90S ===
  {
    id: 'retro-cursor',
    label: 'Kursor 90s',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><polygon points="24,14 24,78 40,62 52,86 64,80 52,56 74,56" fill="#ffffff" stroke="#18181b" stroke-width="5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'retro-folder',
    label: 'Folder Jadul',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M12 26 H40 L48 34 H88 V78 H12 Z" fill="#facc15" stroke="#18181b" stroke-width="4" stroke-linejoin="round"/><line x1="14" y1="44" x2="86" y2="44" stroke="#18181b" stroke-width="3"/></svg>`
  },
  {
    id: 'retro-floppy',
    label: 'Disket',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><polygon points="16,14 74,14 86,26 86,86 16,86" fill="#3b82f6" stroke="#18181b" stroke-width="4"/><rect x="30" y="14" width="36" height="24" fill="#e2e8f0" stroke="#18181b" stroke-width="3"/><rect x="26" y="52" width="48" height="34" fill="#fff" stroke="#18181b" stroke-width="3"/></svg>`
  },
  {
    id: 'retro-window',
    label: 'Window OK',
    svg: `<svg viewBox="0 0 110 85" class="w-full h-full"><rect x="6" y="6" width="98" height="73" fill="#f5ebd6" stroke="#18181b" stroke-width="4"/><rect x="6" y="6" width="98" height="18" fill="#1d4ed8" stroke="#18181b" stroke-width="4"/><rect x="86" y="10" width="12" height="10" fill="#ef4444"/><text x="55" y="48" text-anchor="middle" fill="#18181b" font-size="13" font-weight="bold">CUTIE.EXE</text><rect x="37" y="56" width="36" height="15" fill="#cbd5e1" stroke="#18181b" stroke-width="2.5"/><text x="55" y="67" text-anchor="middle" fill="#18181b" font-size="10" font-weight="bold">OK</text></svg>`
  },
  {
    id: 'retro-pc',
    label: 'Komputer 90s',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><rect x="20" y="14" width="60" height="48" rx="4" fill="#e7e5e4" stroke="#18181b" stroke-width="4"/><rect x="28" y="22" width="44" height="30" fill="#0d9488" stroke="#18181b" stroke-width="3"/><rect x="14" y="66" width="72" height="18" rx="2" fill="#d6d3d1" stroke="#18181b" stroke-width="4"/><line x1="56" y1="75" x2="76" y2="75" stroke="#18181b" stroke-width="4"/></svg>`
  },
  {
    id: 'retro-smiley',
    label: 'Smiley Retro',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="50" cy="50" r="40" fill="#fb923c" stroke="#18181b" stroke-width="4"/><rect x="34" y="34" width="8" height="14" rx="4" fill="#18181b"/><rect x="58" y="34" width="8" height="14" rx="4" fill="#18181b"/><path d="M30 56 Q50 76 70 56" fill="none" stroke="#18181b" stroke-width="5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'retro-hourglass',
    label: 'Jam Pasir',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><rect x="24" y="12" width="52" height="8" fill="#18181b"/><rect x="24" y="80" width="52" height="8" fill="#18181b"/><polygon points="30,20 70,20 50,50" fill="#fef08a" stroke="#18181b" stroke-width="4"/><polygon points="50,50 70,80 30,80" fill="#facc15" stroke="#18181b" stroke-width="4"/></svg>`
  },
  {
    id: 'retro-globe',
    label: 'Bola Dunia',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="50" cy="50" r="38" fill="#06b6d4" stroke="#18181b" stroke-width="4"/><ellipse cx="50" cy="50" rx="18" ry="38" fill="none" stroke="#18181b" stroke-width="3"/><line x1="12" y1="50" x2="88" y2="50" stroke="#18181b" stroke-width="3"/><line x1="50" y1="12" x2="50" y2="88" stroke="#18181b" stroke-width="3"/></svg>`
  },

  // === 26-33: NEO BRUTALISM BADGES ===
  {
    id: 'brutal-cute',
    label: 'Tag 100% Cute',
    svg: `<svg viewBox="0 0 120 55" class="w-full h-full"><rect x="8" y="8" width="106" height="40" rx="20" fill="#18181b"/><rect x="4" y="4" width="106" height="40" rx="20" fill="#fb7185" stroke="#18181b" stroke-width="3.5"/><text x="57" y="29" text-anchor="middle" fill="#18181b" font-size="14" font-weight="900">100% CUTE</text></svg>`
  },
  {
    id: 'brutal-love',
    label: 'Tag LOVE IT',
    svg: `<svg viewBox="0 0 120 55" class="w-full h-full"><rect x="8" y="8" width="106" height="40" rx="8" fill="#18181b"/><rect x="4" y="4" width="106" height="40" rx="8" fill="#fde047" stroke="#18181b" stroke-width="3.5"/><text x="57" y="29" text-anchor="middle" fill="#18181b" font-size="15" font-weight="900">♥ LOVE IT!</text></svg>`
  },
  {
    id: 'brutal-bff',
    label: 'Tag BFF',
    svg: `<svg viewBox="0 0 110 55" class="w-full h-full"><rect x="8" y="8" width="96" height="40" rx="20" fill="#18181b"/><rect x="4" y="4" width="96" height="40" rx="20" fill="#34d399" stroke="#18181b" stroke-width="3.5"/><text x="52" y="29" text-anchor="middle" fill="#18181b" font-size="16" font-weight="900">★ BFF ★</text></svg>`
  },
  {
    id: 'brutal-hi',
    label: 'Balon HI!',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M18 22 H86 V68 H46 L26 84 V68 H18 Z" fill="#18181b"/><path d="M14 18 H82 V64 H42 L22 80 V64 H14 Z" fill="#a78bfa" stroke="#18181b" stroke-width="4" stroke-linejoin="round"/><text x="48" y="48" text-anchor="middle" fill="#18181b" font-size="22" font-weight="900">HI!</text></svg>`
  },
  {
    id: 'brutal-arrow',
    label: 'Panah Tebal',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><polygon points="14,38 56,38 56,20 88,50 56,80 56,62 14,62" fill="#38bdf8" stroke="#18181b" stroke-width="4" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'brutal-flower',
    label: 'Bunga Pop',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="50" cy="24" r="16" fill="#fb7185" stroke="#18181b" stroke-width="4"/><circle cx="74" cy="40" r="16" fill="#fb7185" stroke="#18181b" stroke-width="4"/><circle cx="66" cy="70" r="16" fill="#fb7185" stroke="#18181b" stroke-width="4"/><circle cx="34" cy="70" r="16" fill="#fb7185" stroke="#18181b" stroke-width="4"/><circle cx="26" cy="40" r="16" fill="#fb7185" stroke="#18181b" stroke-width="4"/><circle cx="50" cy="50" r="16" fill="#fde047" stroke="#18181b" stroke-width="4"/></svg>`
  },
  {
    id: 'brutal-memories',
    label: 'Tag Memories',
    svg: `<svg viewBox="0 0 130 50" class="w-full h-full"><rect x="7" y="7" width="118" height="36" rx="6" fill="#18181b"/><rect x="3" y="3" width="118" height="36" rx="6" fill="#ffffff" stroke="#18181b" stroke-width="3.5"/><text x="62" y="26" text-anchor="middle" fill="#18181b" font-size="13" font-weight="900">MEMORIES ✦</text></svg>`
  },
  {
    id: 'brutal-starburst',
    label: 'Ledakan WOW',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><polygon points="50,6 62,24 84,16 78,38 96,50 78,62 84,84 62,76 50,94 38,76 16,84 22,62 4,50 22,38 16,16 38,24" fill="#fde047" stroke="#18181b" stroke-width="4" stroke-linejoin="round"/><text x="50" y="55" text-anchor="middle" fill="#18181b" font-size="15" font-weight="900">WOW!</text></svg>`
  },

  // === 34-41: GALAXY & COSMIC ===
  {
    id: 'galaxy-saturn',
    label: 'Saturnus',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="50" cy="50" r="24" fill="#c4b5fd" stroke="#fff" stroke-width="3"/><ellipse cx="50" cy="50" rx="44" ry="12" transform="rotate(-25 50 50)" fill="none" stroke="#fde047" stroke-width="5"/></svg>`
  },
  {
    id: 'galaxy-moon',
    label: 'Bulan Sabit',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M62 14 A36 36 0 1 0 84 72 A28 28 0 1 1 62 14 Z" fill="#fef08a" stroke="#fff" stroke-width="3"/></svg>`
  },
  {
    id: 'galaxy-rocket',
    label: 'Roket Mini',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><polygon points="32,62 18,76 36,74" fill="#f43f5e"/><polygon points="68,62 82,76 64,74" fill="#f43f5e"/><path d="M50 12 C68 30 68 62 62 74 H38 C32 62 32 30 50 12 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/><circle cx="50" cy="42" r="9" fill="#38bdf8" stroke="#fff" stroke-width="2.5"/><polygon points="42,74 50,92 58,74" fill="#fb923c"/></svg>`
  },
  {
    id: 'galaxy-ufo',
    label: 'UFO Lucu',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M32 46 A18 18 0 0 1 68 46 Z" fill="#bae6fd" stroke="#fff" stroke-width="2.5"/><ellipse cx="50" cy="52" rx="40" ry="13" fill="#a78bfa" stroke="#fff" stroke-width="3"/><circle cx="30" cy="52" r="3.5" fill="#fde047"/><circle cx="50" cy="55" r="3.5" fill="#fde047"/><circle cx="70" cy="52" r="3.5" fill="#fde047"/></svg>`
  },
  {
    id: 'galaxy-cloud',
    label: 'Awan Lembut',
    svg: `<svg viewBox="0 0 110 75" class="w-full h-full"><path d="M28 60 H84 A18 18 0 0 0 82 24 A24 24 0 0 0 36 20 A18 18 0 0 0 28 60 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="3"/></svg>`
  },
  {
    id: 'galaxy-rainbow',
    label: 'Pelangi',
    svg: `<svg viewBox="0 0 110 70" class="w-full h-full"><path d="M12 60 A43 43 0 0 1 98 60" fill="none" stroke="#fb7185" stroke-width="8" stroke-linecap="round"/><path d="M20 60 A35 35 0 0 1 90 60" fill="none" stroke="#fde047" stroke-width="8" stroke-linecap="round"/><path d="M28 60 A27 27 0 0 1 82 60" fill="none" stroke="#38bdf8" stroke-width="8" stroke-linecap="round"/></svg>`
  },
  {
    id: 'galaxy-crystal',
    label: 'Kristal Ungu',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><polygon points="50,8 76,34 68,88 32,88 24,34" fill="#c084fc" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/><polyline points="24,34 50,44 76,34" fill="none" stroke="#f3e8ff" stroke-width="2.5"/><line x1="50" y1="44" x2="50" y2="88" stroke="#f3e8ff" stroke-width="2.5"/></svg>`
  },
  {
    id: 'galaxy-shooting-star',
    label: 'Bintang Jatuh',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M14 78 Q38 68 62 38" fill="none" stroke="#fde047" stroke-width="6" stroke-linecap="round" stroke-dasharray="6 6"/><polygon points="68,14 74,30 92,32 78,43 82,60 68,50 54,60 58,43 44,32 62,30" fill="#facc15" stroke="#fff" stroke-width="3"/></svg>`
  },

  // === 42-50: COQUETTE, BUAH, BUNGA, MUSIK & LUCU ===
  {
    id: 'coquette-bow',
    label: 'Pita Pink',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M46 46 C22 20 8 34 16 54 C22 66 38 56 46 50 Z" fill="#f472b6" stroke="#fff" stroke-width="3"/><path d="M54 46 C78 20 92 34 84 54 C78 66 62 56 54 50 Z" fill="#f472b6" stroke="#fff" stroke-width="3"/><path d="M46 52 L28 84 L38 86 L49 56 Z" fill="#ec4899"/><path d="M54 52 L72 84 L62 86 L51 56 Z" fill="#ec4899"/><circle cx="50" cy="49" r="8" fill="#fbcfe8" stroke="#fff" stroke-width="2.5"/></svg>`
  },
  {
    id: 'twin-cherries',
    label: 'Ceri Kembar',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M32 64 Q44 30 62 18 Q64 38 68 66" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/><ellipse cx="68" cy="20" rx="12" ry="6" transform="rotate(-20 68 20)" fill="#22c55e"/><circle cx="30" cy="70" r="16" fill="#e11d48" stroke="#fff" stroke-width="3"/><circle cx="68" cy="72" r="16" fill="#e11d48" stroke="#fff" stroke-width="3"/><circle cx="25" cy="65" r="3.5" fill="#fff" fill-opacity="0.7"/><circle cx="63" cy="67" r="3.5" fill="#fff" fill-opacity="0.7"/></svg>`
  },
  {
    id: 'cute-strawberry',
    label: 'Stroberi',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M26 36 C26 24 74 24 74 36 C74 64 56 88 50 88 C44 88 26 64 26 36 Z" fill="#fb7185" stroke="#fff" stroke-width="3"/><path d="M30 30 L50 38 L70 30 L60 20 L50 26 L40 20 Z" fill="#22c55e"/><circle cx="42" cy="48" r="2" fill="#fef08a"/><circle cx="58" cy="48" r="2" fill="#fef08a"/><circle cx="50" cy="62" r="2" fill="#fef08a"/></svg>`
  },
  {
    id: 'daisy-flower',
    label: 'Bunga Daisy',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><ellipse cx="50" cy="22" rx="10" ry="18" fill="#fff" stroke="#e2e8f0" stroke-width="2"/><ellipse cx="50" cy="78" rx="10" ry="18" fill="#fff" stroke="#e2e8f0" stroke-width="2"/><ellipse cx="22" cy="50" rx="18" ry="10" fill="#fff" stroke="#e2e8f0" stroke-width="2"/><ellipse cx="78" cy="50" rx="18" ry="10" fill="#fff" stroke="#e2e8f0" stroke-width="2"/><circle cx="50" cy="50" r="14" fill="#facc15"/></svg>`
  },
  {
    id: 'lucky-clover',
    label: 'Daun Clover',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M50 52 Q54 76 66 88" fill="none" stroke="#15803d" stroke-width="5" stroke-linecap="round"/><circle cx="38" cy="36" r="15" fill="#4ade80" stroke="#fff" stroke-width="2.5"/><circle cx="62" cy="36" r="15" fill="#4ade80" stroke="#fff" stroke-width="2.5"/><circle cx="38" cy="58" r="15" fill="#4ade80" stroke="#fff" stroke-width="2.5"/><circle cx="62" cy="58" r="15" fill="#4ade80" stroke="#fff" stroke-width="2.5"/></svg>`
  },
  {
    id: 'cassette-tape',
    label: 'Kaset Pita',
    svg: `<svg viewBox="0 0 110 75" class="w-full h-full"><rect x="6" y="8" width="98" height="58" rx="8" fill="#1e293b" stroke="#fff" stroke-width="3"/><rect x="16" y="16" width="78" height="32" rx="4" fill="#fda4af"/><circle cx="36" cy="32" r="8" fill="#fff" stroke="#1e293b" stroke-width="3"/><circle cx="74" cy="32" r="8" fill="#fff" stroke="#1e293b" stroke-width="3"/><polygon points="24,66 30,54 80,54 86,66" fill="#475569"/></svg>`
  },
  {
    id: 'mini-camera',
    label: 'Kamera Mini',
    svg: `<svg viewBox="0 0 100 85" class="w-full h-full"><rect x="10" y="20" width="80" height="54" rx="10" fill="#f472b6" stroke="#fff" stroke-width="3"/><rect x="24" y="12" width="18" height="10" rx="3" fill="#ec4899"/><circle cx="50" cy="47" r="16" fill="#1e293b" stroke="#fff" stroke-width="4"/><circle cx="50" cy="47" r="7" fill="#38bdf8"/><circle cx="76" cy="31" r="4" fill="#fef08a"/></svg>`
  },
  {
    id: 'music-note',
    label: 'Nada Musik',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M40 72 V24 L78 16 V64" fill="none" stroke="#8b5cf6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="31" cy="72" r="12" fill="#8b5cf6" stroke="#fff" stroke-width="3"/><circle cx="69" cy="64" r="12" fill="#8b5cf6" stroke="#fff" stroke-width="3"/></svg>`
  },
  {
    id: 'peeking-cat',
    label: 'Kucing Intip',
    svg: `<svg viewBox="0 0 100 85" class="w-full h-full"><polygon points="22,42 26,12 46,30" fill="#18181b"/><polygon points="78,42 74,12 54,30" fill="#18181b"/><path d="M18 76 C18 40 82 40 82 76 Z" fill="#18181b" stroke="#fff" stroke-width="3"/><circle cx="38" cy="54" r="5" fill="#fde047"/><circle cx="62" cy="54" r="5" fill="#fde047"/><polygon points="46,62 54,62 50,67" fill="#fb7185"/></svg>`
  }
];