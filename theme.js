// Better UI (better-ui-lw) — v1.0.1
// Runs as `new Function('LastWave', 'pluginId', code)`; returns a cleanup function.

const ID = typeof pluginId === 'string' && pluginId ? pluginId : 'better-ui-lw';

const SKINS = [
  { id: 'noir', label: 'Noir', dot: '#ffffff' },
  { id: 'liquid', label: 'Liquid Glass', dot: '#a8b4c8' },
  { id: 'spotify', label: 'Spotify Studio', dot: '#1ED760' },
  { id: 'obsidian', label: 'OLED Pure', dot: '#3a3a40' },
];

const DEFAULT_STATE = {
  skin: 'noir',
  coverGlow: true,
  liquidGlass: true,
  floatingPanes: true,
  spectrumRibbon: true,
};

function sanitizeState(raw) {
  const out = { ...DEFAULT_STATE };
  if (!raw || typeof raw !== 'object') return out;
  if (SKINS.some((s) => s.id === raw.skin)) out.skin = raw.skin;
  if (typeof raw.coverGlow === 'boolean') out.coverGlow = raw.coverGlow;
  if (typeof raw.liquidGlass === 'boolean') out.liquidGlass = raw.liquidGlass;
  if (typeof raw.floatingPanes === 'boolean') out.floatingPanes = raw.floatingPanes;
  if (typeof raw.spectrumRibbon === 'boolean') out.spectrumRibbon = raw.spectrumRibbon;
  return out;
}

const store = LastWave?.storage ? LastWave.storage(ID) : null;

function readSavedState() {
  try {
    return store ? store.get('bui_state_v1', null) : null;
  } catch (_) {
    return null;
  }
}

const savedRaw = readSavedState();
const state = sanitizeState(savedRaw);
const hadSavedSkin = Boolean(savedRaw && SKINS.some((s) => s.id === savedRaw.skin));
const initialVariant = LastWave?.theme?.getVariant?.();
if (!hadSavedSkin && initialVariant && SKINS.some((s) => s.id === initialVariant)) {
  state.skin = initialVariant;
}

function persistState() {
  try {
    store?.set('bui_state_v1', state);
  } catch (_) {}
}

// ---------- Vector Icon Pack (Clean Spotify geometry) ----------
// Note: Do NOT override `heart`, `pin`, or `star` so LastWave keeps outline vs filled states.
const VECTOR_ICONS = {
  play: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288z"/></svg>',
  pause: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7z"/></svg>',
  prev: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M3.3 1a.7.7 0 0 1 .7.7v5.15l9.95-5.744a.7.7 0 0 1 1.05.606v12.575a.7.7 0 0 1-1.05.607L4 9.149V14.3a.7.7 0 0 1-.7.7H1.7a.7.7 0 0 1-.7-.7V1.7a.7.7 0 0 1 .7-.7z"/></svg>',
  next: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M12.7 1a.7.7 0 0 0-.7.7v5.15L2.05 1.107A.7.7 0 0 0 1 1.712v12.575a.7.7 0 0 0 1.05.607L12 9.149V14.3a.7.7 0 0 0 .7.7h1.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7z"/></svg>',
  shuffle: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M13.151.922a.75.75 0 1 0-1.06 1.06L13.109 3H11.16a3.75 3.75 0 0 0-2.873 1.34l-6.173 7.356A2.25 2.25 0 0 1 .39 12.5H0V14h.391a3.75 3.75 0 0 0 2.873-1.34l6.173-7.356a2.25 2.25 0 0 1 1.724-.804h1.947l-1.017 1.018a.75.75 0 0 0 1.06 1.06L15.98 3.75zM.391 3.5H0V2h.391c1.109 0 2.16.49 2.873 1.34L4.89 5.277l-.979 1.167-1.796-2.14A2.25 2.25 0 0 0 .39 3.5z"/><path d="m7.5 10.723.98-1.167.957 1.14a2.25 2.25 0 0 0 1.724.804h1.947l-1.017-1.018a.75.75 0 1 1 1.06-1.06l2.829 2.828-2.829 2.828a.75.75 0 1 1-1.06-1.06L13.109 13H11.16a3.75 3.75 0 0 1-2.873-1.34l-.787-.938z"/></svg>',
  repeat: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M0 4.75A3.75 3.75 0 0 1 3.75 1h8.5A3.75 3.75 0 0 1 16 4.75v5a3.75 3.75 0 0 1-3.75 3.75H9.81l1.018 1.018a.75.75 0 1 1-1.06 1.06L6.939 12.75l2.829-2.828a.75.75 0 1 1 1.06 1.06L9.811 12h2.439a2.25 2.25 0 0 0 2.25-2.25v-5a2.25 2.25 0 0 0-2.25-2.25h-8.5A2.25 2.25 0 0 0 1.5 4.75v5A2.25 2.25 0 0 0 3.75 12H5v1.5H3.75A3.75 3.75 0 0 1 0 9.75z"/></svg>',
  repeatOne: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M0 4.75A3.75 3.75 0 0 1 3.75 1h.75v1.5h-.75A2.25 2.25 0 0 0 1.5 4.75v5A2.25 2.25 0 0 0 3.75 12H5v1.5H3.75A3.75 3.75 0 0 1 0 9.75zM12.25 2.5a2.25 2.25 0 0 1 2.25 2.25v5A2.25 2.25 0 0 1 12.25 12H9.81l1.018-1.018a.75.75 0 0 0-1.06-1.06L6.939 12.75l2.829 2.828a.75.75 0 1 0 1.06-1.06L9.811 13.5h2.439A3.75 3.75 0 0 0 16 9.75v-5A3.75 3.75 0 0 0 12.25 1h-.75v1.5z"/><path d="m8 1.85.77.694H6.095V1.488q1.046-.077 1.507-.385.474-.308.583-.913h1.32V8H8z"/><path d="M8.77 2.544 8 1.85v.693z"/></svg>',
  lyrics: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M13.426 2.574a2.831 2.831 0 0 0-4.797 1.55l3.247 3.247a2.831 2.831 0 0 0 1.55-4.797M10.5 8.118l-2.619-2.62L4.74 9.075 2.065 12.12a1.287 1.287 0 0 0 1.816 1.816l3.06-2.688 3.56-3.129zM7.12 4.094a4.331 4.331 0 1 1 4.786 4.786l-3.974 3.493-3.06 2.689a2.787 2.787 0 0 1-3.933-3.933l2.676-3.045z"/></svg>',
  queue: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M15 15H1v-1.5h14zm0-4.5H1V9h14zm-14-7A2.5 2.5 0 0 1 3.5 1h9a2.5 2.5 0 0 1 0 5h-9A2.5 2.5 0 0 1 1 3.5m2.5-1a1 1 0 0 0 0 2h9a1 1 0 1 0 0-2z"/></svg>',
  volume: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.64 3.64 0 0 1-1.33-4.967 3.64 3.64 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3a2.14 2.14 0 0 0 0 3.7l5.8 3.35V2.8zm8.683 4.29V5.56a2.75 2.75 0 0 1 0 4.88"/><path d="M11.5 13.614a5.752 5.752 0 0 0 0-11.228v1.55a4.252 4.252 0 0 1 0 8.127z"/></svg>',
  volumeHigh: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.64 3.64 0 0 1-1.33-4.967 3.64 3.64 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3a2.14 2.14 0 0 0 0 3.7l5.8 3.35V2.8zm8.683 4.29V5.56a2.75 2.75 0 0 1 0 4.88"/><path d="M11.5 13.614a5.752 5.752 0 0 0 0-11.228v1.55a4.252 4.252 0 0 1 0 8.127z"/></svg>',
  volumeLow: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.64 3.64 0 0 1-1.33-4.967 3.64 3.64 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3a2.14 2.14 0 0 0 0 3.7l5.8 3.35V2.8zm8.683 4.29V5.56a2.75 2.75 0 0 1 0 4.88"/></svg>',
  volumeMute: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M13.86 5.47a.75.75 0 0 0-1.061 0l-1.47 1.47-1.47-1.47A.75.75 0 0 0 8.8 6.53L10.269 8l-1.47 1.47a.75.75 0 1 0 1.06 1.06l1.47-1.47 1.47 1.47a.75.75 0 0 0 1.06-1.06L12.39 8l1.47-1.47a.75.75 0 0 0 0-1.06"/><path d="M10.116 1.5A.75.75 0 0 0 8.991.85l-6.925 4a3.64 3.64 0 0 0-1.33 4.967 3.64 3.64 0 0 0 1.33 1.332l6.925 4a.75.75 0 0 0 1.125-.649v-1.906a4.7 4.7 0 0 1-1.5-.694v1.3L2.817 9.852a2.14 2.14 0 0 1-.781-2.92c.187-.324.456-.594.78-.782l5.8-3.35v1.3c.45-.313.956-.55 1.5-.694z"/></svg>',
  miniPlayer: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M16 2.45c0-.8-.65-1.45-1.45-1.45H1.45C.65 1 0 1.65 0 2.45v11.1C0 14.35.65 15 1.45 15h5.557v-1.5H1.5v-11h13V7H16z"/><path d="M15.25 9.007a.75.75 0 0 1 .75.75v4.493a.75.75 0 0 1-.75.75H9.325a.75.75 0 0 1-.75-.75V9.757a.75.75 0 0 1 .75-.75z"/></svg>',
  expand: '<svg viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.25 3C0.25 2.0335 1.0335 1.25 2 1.25H5.375V2.75H2C1.86193 2.75 1.75 2.86193 1.75 3V5.42857H0.25V3ZM14 2.75H10.625V1.25H14C14.9665 1.25 15.75 2.0335 15.75 3V5.42857H14.25V3C14.25 2.86193 14.1381 2.75 14 2.75ZM1.75 10.5714V13C1.75 13.1381 1.86193 13.25 2 13.25H5.375V14.75H2C1.0335 14.75 0.25 13.9665 0.25 13V10.5714H1.75ZM14.25 13V10.5714H15.75V13C15.75 13.9665 14.9665 14.75 14 14.75H10.625V13.25H14C14.1381 13.25 14.25 13.1381 14.25 13Z"/></svg>',
  exitFullscreen: '<svg viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.12 1.25V3.67857C12.12 3.81664 12.2319 3.92857 12.37 3.92857H15.75V5.42857H12.37C11.4035 5.42857 10.62 4.64507 10.62 3.67857V1.25H12.12ZM3.87998 3.67895V1.279H5.37998V3.67895C5.37998 4.64545 4.59648 5.42895 3.62998 5.42895H0.26998V3.92895H3.62998C3.76805 3.92895 3.87998 3.81702 3.87998 3.67895ZM10.62 12.2785C10.62 11.3116 11.4039 10.529 12.37 10.529H15.75V12.029H12.37C12.2315 12.029 12.12 12.1409 12.12 12.2785V14.739H10.62V12.2785ZM3.63091 12.0603H0.25V10.5603H3.63091C4.5983 10.5603 5.38 11.3447 5.38 12.3103V14.7389H3.88V12.3103C3.88 12.1714 3.76809 12.0603 3.63091 12.0603Z"/></svg>',
};

// ---------- Color & Artwork Helpers ----------

function hexToTriplet(hex) {
  if (typeof hex !== 'string') return null;
  const clean = hex.trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return `${r} ${g} ${b}`;
  }
  if (/^[0-9a-f]{6}$/i.test(clean)) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `${r} ${g} ${b}`;
  }
  return null;
}

let lastSampledUrl = '';
function updateArtworkPalette(track) {
  const root = document.documentElement;
  const fallbackTriplet = hexToTriplet(track?.accentColor) || '90 90 96';
  root.style.setProperty('--bui-art-rgb', fallbackTriplet);
  root.style.setProperty('--bui-art-rgb-2', '48 48 54');

  const url = track?.artworkUrl || '';
  if (!url || url === lastSampledUrl) return;
  lastSampledUrl = url;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    if (disposed || lastSampledUrl !== url) return;
    try {
      const c = document.createElement('canvas');
      c.width = 16;
      c.height = 16;
      const ctx = c.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, 16, 16);
      const { data } = ctx.getImageData(0, 0, 16, 16);

      let r1 = 90, g1 = 90, b1 = 96;
      let r2 = 48, g2 = 48, b2 = 54;
      let bestScore1 = -1;
      let bestScore2 = -1;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const lum = (max + min) / 2;
        if (lum < 28 || lum > 236) continue;
        const sat = max === 0 ? 0 : (max - min) / max;
        const score = sat * 0.75 + (1 - Math.abs(lum - 130) / 130) * 0.25;
        if (score > bestScore1) {
          bestScore2 = bestScore1;
          r2 = r1; g2 = g1; b2 = b1;
          bestScore1 = score;
          r1 = r; g1 = g; b1 = b;
        } else if (score > bestScore2 && Math.abs(r - r1) + Math.abs(g - g1) + Math.abs(b - b1) > 70) {
          bestScore2 = score;
          r2 = r; g2 = g; b2 = b;
        }
      }

      if (bestScore1 >= 0) {
        root.style.setProperty('--bui-art-rgb', `${r1} ${g1} ${b1}`);
        root.style.setProperty('--bui-art-rgb-2', `${r2} ${g2} ${b2}`);
      }
    } catch (_) {
      // Hosts without CORS headers fall back cleanly to track.accentColor.
    }
  };
  img.src = url;
}

// ---------- DOM References & State ----------

let disposed = false;
let glowHostEl = null;
let glowArtEl = null;
let ambientHostEl = null;
let ambientImgEl = null;
let lastGlowUrl = '';

let ccEl = null;
let ccOpen = false;

let vizCanvasEl = null;
let vizCtx = null;
let vizRafId = null;
let vizUnsubSpectrum = null;
const VIZ_BARS = 32;
const vizLevels = new Float32Array(VIZ_BARS);
let liveBins = null;

function isMiniPlayerActive() {
  return Boolean(document.querySelector('[data-lw="mini-player"]'));
}

function isPerfMode() {
  return document.documentElement.dataset.performance === 'true';
}

function isReducedMotion() {
  return (
    document.documentElement.hasAttribute('data-reduced-motion') ||
    (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  );
}

function applyRootAttributes() {
  const root = document.documentElement;
  root.dataset.buiSkin = state.skin;
  root.dataset.lwThemeVariant = state.skin;
  root.dataset.buiGlass = state.liquidGlass ? 'on' : 'off';
  root.dataset.buiPanes = state.floatingPanes ? 'floating' : 'flush';
  root.dataset.buiGlow = state.coverGlow ? 'on' : 'off';
}

function setSkin(id, shouldPersist = true) {
  if (!SKINS.some((s) => s.id === id)) return;
  state.skin = id;
  applyRootAttributes();
  syncControlCenterUI();
  if (shouldPersist) persistState();
}

// ---------- Artwork CoverGlow & Full-Shell Ambient Backdrop ----------

function shouldHideCoverGlow() {
  if (!state.coverGlow || isPerfMode() || isMiniPlayerActive()) return true;
  const path = LastWave?.nav?.getPath?.() || '';
  if (path.startsWith('/now-playing') || path.startsWith('/settings') || path.startsWith('/artist')) {
    return true;
  }
  return false;
}

function ensureAmbientLayers() {
  if (isMiniPlayerActive()) {
    destroyAmbientLayers();
    return;
  }

  const shell = document.querySelector('[data-lw="app-shell"]');
  if (shell && (!ambientHostEl || !shell.contains(ambientHostEl))) {
    ambientHostEl?.remove();
    const amb = document.createElement('div');
    amb.className = 'bui-ambient-backdrop';
    amb.setAttribute('aria-hidden', 'true');
    const img = document.createElement('div');
    img.className = 'bui-ambient-img';
    const tint = document.createElement('div');
    tint.className = 'bui-ambient-tint';
    amb.append(img, tint);
    shell.prepend(amb);
    ambientHostEl = amb;
    ambientImgEl = img;
    lastGlowUrl = '';
  }

  const stage = document.querySelector('[data-lw="main-stage"]');
  if (stage && (!glowHostEl || !stage.contains(glowHostEl))) {
    glowHostEl?.remove();
    const glow = document.createElement('div');
    glow.className = 'bui-cover-glow';
    glow.setAttribute('aria-hidden', 'true');
    const art = document.createElement('div');
    art.className = 'bui-cover-glow-art';
    const tint = document.createElement('div');
    tint.className = 'bui-cover-glow-tint';
    const grain = document.createElement('div');
    grain.className = 'bui-cover-glow-grain';
    glow.append(art, tint, grain);
    stage.prepend(glow);
    glowHostEl = glow;
    glowArtEl = art;
    lastGlowUrl = '';
  }
}

function destroyAmbientLayers() {
  glowHostEl?.remove();
  ambientHostEl?.remove();
  glowHostEl = null;
  glowArtEl = null;
  ambientHostEl = null;
  ambientImgEl = null;
  lastGlowUrl = '';
}

function syncArtworkAmbience() {
  if (isMiniPlayerActive()) {
    destroyAmbientLayers();
    return;
  }
  ensureAmbientLayers();

  const track = LastWave?.player?.getCurrentTrack?.() || null;
  updateArtworkPalette(track);

  const url = track?.artworkUrl || '';
  if (url !== lastGlowUrl) {
    lastGlowUrl = url;
    const bgVal = url ? `url(${JSON.stringify(url)})` : 'none';
    if (glowArtEl) {
      glowArtEl.style.backgroundImage = bgVal;
      glowArtEl.classList.toggle('is-visible', Boolean(url));
    }
    if (ambientImgEl) {
      ambientImgEl.style.backgroundImage = bgVal;
      ambientImgEl.classList.toggle('is-ready', Boolean(url));
    }
  }

  if (glowHostEl) {
    glowHostEl.classList.toggle('is-hidden', shouldHideCoverGlow());
  }
}

// ---------- Now Playing Minimal Symmetric Spectrum Ribbon ----------

function stopSpectrumViz() {
  if (vizRafId !== null) {
    cancelAnimationFrame(vizRafId);
    vizRafId = null;
  }
  if (typeof vizUnsubSpectrum === 'function') {
    try {
      vizUnsubSpectrum();
    } catch (_) {}
    vizUnsubSpectrum = null;
  }
  liveBins = null;
}

function destroySpectrumViz() {
  stopSpectrumViz();
  vizCanvasEl?.remove();
  vizCanvasEl = null;
  vizCtx = null;
}

function findNowPlayingAnchor() {
  const np = document.querySelector('[data-lw="now-playing"]');
  if (!np) return null;
  // Standard NowPlaying view puts metadata inside `.now-meta`
  const standardMeta = np.querySelector('.now-meta');
  if (standardMeta && standardMeta.parentElement) {
    return { parent: standardMeta.parentElement, after: standardMeta, align: 'left' };
  }
  // Minimal NowPlaying view centers cover + h1 + p inside its flex column
  const minimalArt = np.querySelector('.now-empty') ? null : np.querySelector('h1');
  if (minimalArt && minimalArt.parentElement && !np.querySelector('.now-lyrics')) {
    const artistP = minimalArt.nextElementSibling;
    return { parent: minimalArt.parentElement, after: artistP || minimalArt, align: 'center' };
  }
  return null;
}

function drawVizFrame() {
  if (disposed || !vizCanvasEl || !vizCtx) {
    stopSpectrumViz();
    return;
  }
  if (!state.spectrumRibbon || isPerfMode() || isMiniPlayerActive() || !document.body.contains(vizCanvasEl)) {
    destroySpectrumViz();
    return;
  }

  const playing = Boolean(LastWave?.player?.isPlaying?.());
  const dpr = window.devicePixelRatio || 1;
  const rect = vizCanvasEl.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0) {
    const w = Math.floor(rect.width * dpr);
    const h = Math.floor(rect.height * dpr);
    if (vizCanvasEl.width !== w || vizCanvasEl.height !== h) {
      vizCanvasEl.width = w;
      vizCanvasEl.height = h;
    }

    if (playing && liveBins && liveBins.length > 0 && !isReducedMotion()) {
      const binCount = liveBins.length;
      for (let i = 0; i < VIZ_BARS; i++) {
        // Mirror around center so lowest/strongest energy anchors the middle
        const distFromCenter = Math.abs(i - (VIZ_BARS - 1) / 2) / ((VIZ_BARS - 1) / 2);
        const binIdx = Math.min(binCount - 1, Math.floor(distFromCenter * binCount * 0.85));
        const val = Math.max(0.12, Math.min(1, liveBins[binIdx] || 0));
        vizLevels[i] = vizLevels[i] * 0.42 + val * 0.58;
      }
    } else {
      for (let i = 0; i < VIZ_BARS; i++) {
        const rest = 0.14 + ((i * 37) % 11) * 0.012;
        vizLevels[i] = vizLevels[i] * 0.84 + rest * 0.16;
      }
    }

    vizCtx.save();
    vizCtx.scale(dpr, dpr);
    vizCtx.clearRect(0, 0, rect.width, rect.height);
    vizCtx.fillStyle = playing ? 'rgba(255, 255, 255, 0.34)' : 'rgba(255, 255, 255, 0.18)';

    const gap = 4;
    const barW = Math.max(2, (rect.width - gap * (VIZ_BARS - 1)) / VIZ_BARS);
    const midY = rect.height / 2;
    for (let i = 0; i < VIZ_BARS; i++) {
      const barH = Math.max(3, vizLevels[i] * (rect.height - 4));
      const x = i * (barW + gap);
      const y = midY - barH / 2;
      vizCtx.beginPath();
      if (vizCtx.roundRect) {
        vizCtx.roundRect(x, y, barW, barH, 999);
      } else {
        vizCtx.rect(x, y, barW, barH);
      }
      vizCtx.fill();
    }
    vizCtx.restore();
  }

  vizRafId = requestAnimationFrame(drawVizFrame);
}

function syncSpectrumViz() {
  const path = LastWave?.nav?.getPath?.() || '';
  const want =
    state.spectrumRibbon &&
    !isPerfMode() &&
    !isMiniPlayerActive() &&
    (path === '/now-playing' || Boolean(document.querySelector('[data-lw="now-playing"]')));

  if (!want) {
    destroySpectrumViz();
    return;
  }

  const anchor = findNowPlayingAnchor();
  if (!anchor) {
    destroySpectrumViz();
    return;
  }

  if (!vizCanvasEl || !anchor.parent.contains(vizCanvasEl)) {
    destroySpectrumViz();
    const canvas = document.createElement('canvas');
    canvas.className = 'bui-np-viz';
    canvas.setAttribute('aria-hidden', 'true');
    if (anchor.align === 'center') {
      canvas.style.marginInline = 'auto';
    }
    anchor.after.insertAdjacentElement('afterend', canvas);
    vizCanvasEl = canvas;
    vizCtx = canvas.getContext('2d');
  }

  if (!vizUnsubSpectrum && LastWave?.player?.onSpectrum) {
    vizUnsubSpectrum = LastWave.player.onSpectrum((frame) => {
      liveBins = frame?.bins || null;
    });
  }
  if (vizRafId === null) {
    vizRafId = requestAnimationFrame(drawVizFrame);
  }
}

// ---------- Apple Liquid Glass Control Center Popover ----------

function makeSwitchRow(key, title, desc) {
  const row = document.createElement('div');
  row.className = 'bui-cc-row';

  const copy = document.createElement('div');
  const t = document.createElement('div');
  t.className = 'bui-cc-row-title';
  t.textContent = title;
  const d = document.createElement('div');
  d.className = 'bui-cc-row-desc';
  d.textContent = desc;
  copy.append(t, d);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'bui-switch';
  btn.setAttribute('role', 'switch');
  btn.setAttribute('aria-label', title);
  btn.dataset.buiToggle = key;
  const knob = document.createElement('span');
  knob.className = 'bui-switch-knob';
  btn.appendChild(knob);

  btn.addEventListener('click', () => {
    state[key] = !state[key];
    applyRootAttributes();
    syncArtworkAmbience();
    syncSpectrumViz();
    syncControlCenterUI();
    persistState();
  });

  row.append(copy, btn);
  return row;
}

function ensureControlCenter() {
  if (isMiniPlayerActive()) {
    destroyControlCenter();
    return;
  }
  if (ccEl && document.body.contains(ccEl)) return;

  destroyControlCenter();
  const el = document.createElement('aside');
  el.id = 'bui-cc-popover';
  el.className = 'bui-cc-popover';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'Better UI Appearance');

  const head = document.createElement('div');
  head.className = 'bui-cc-head';
  const titleWrap = document.createElement('div');
  const title = document.createElement('div');
  title.className = 'bui-cc-title';
  title.textContent = 'Better UI';
  const sub = document.createElement('div');
  sub.className = 'bui-cc-sub';
  sub.textContent = 'Noir × Apple Liquid Glass';
  titleWrap.append(title, sub);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'bui-cc-close';
  closeBtn.setAttribute('aria-label', 'Close');
  closeBtn.textContent = '✕';
  closeBtn.addEventListener('click', () => setControlCenterOpen(false));
  head.append(titleWrap, closeBtn);

  const skinLabel = document.createElement('div');
  skinLabel.className = 'bui-cc-label';
  skinLabel.textContent = 'Surface Style';

  const skinsGrid = document.createElement('div');
  skinsGrid.className = 'bui-cc-skins';
  for (const s of SKINS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bui-cc-skin-btn';
    btn.dataset.skin = s.id;
    const dot = document.createElement('span');
    dot.className = 'bui-cc-dot';
    dot.style.background = s.dot;
    const lbl = document.createElement('span');
    lbl.textContent = s.label;
    btn.append(dot, lbl);
    btn.addEventListener('click', () => setSkin(s.id, true));
    skinsGrid.appendChild(btn);
  }

  const optsLabel = document.createElement('div');
  optsLabel.className = 'bui-cc-label';
  optsLabel.textContent = 'Atmosphere & Layout';

  const rows = document.createElement('div');
  rows.className = 'bui-cc-rows';
  rows.append(
    makeSwitchRow('coverGlow', 'Cover Glow', 'Artwork wash across main stage'),
    makeSwitchRow('liquidGlass', 'Liquid Glass', 'Frosted blur & specular edges'),
    makeSwitchRow('floatingPanes', 'Floating Panes', 'Spotify rounded 3-pane cards'),
    makeSwitchRow('spectrumRibbon', 'Now Playing Wave', 'Minimal live audio bars')
  );

  const foot = document.createElement('div');
  foot.className = 'bui-cc-foot';
  const hint = document.createElement('span');
  hint.textContent = 'Toggle menu: Alt+B';
  const ver = document.createElement('span');
  ver.textContent = 'v1.0.1';
  foot.append(hint, ver);

  el.append(head, skinLabel, skinsGrid, optsLabel, rows, foot);
  document.body.appendChild(el);
  ccEl = el;
  syncControlCenterUI();
}

function destroyControlCenter() {
  ccEl?.remove();
  ccEl = null;
  ccOpen = false;
}

function syncControlCenterUI() {
  if (!ccEl) return;
  ccEl.classList.toggle('is-open', ccOpen);
  ccEl.setAttribute('aria-hidden', String(!ccOpen));
  ccEl.querySelectorAll('.bui-cc-skin-btn').forEach((btn) => {
    const active = btn.dataset.skin === state.skin;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  ccEl.querySelectorAll('.bui-switch').forEach((sw) => {
    const key = sw.dataset.buiToggle;
    if (key && key in state) {
      sw.setAttribute('aria-checked', String(Boolean(state[key])));
    }
  });
}

function setControlCenterOpen(open) {
  if (isMiniPlayerActive()) {
    ccOpen = false;
    destroyControlCenter();
    return;
  }
  ensureControlCenter();
  ccOpen = Boolean(open);
  syncControlCenterUI();
}

function toggleControlCenter() {
  setControlCenterOpen(!ccOpen);
}

// ---------- Lifecycle, Events & Cleanup ----------

applyRootAttributes();
syncArtworkAmbience();
syncSpectrumViz();

const cleanups = [];

if (LastWave?.ui?.registerIconPack) {
  cleanups.push(LastWave.ui.registerIconPack(VECTOR_ICONS, ID));
}

if (LastWave?.ui?.registerPlayerBarControl) {
  cleanups.push(
    LastWave.ui.registerPlayerBarControl(
      {
        id: 'bui-appearance-toggle',
        label: 'Better UI Appearance (Alt+B)',
        icon: 'sparkles',
        onClick: () => toggleControlCenter(),
      },
      ID
    )
  );
}

if (LastWave?.events?.on) {
  cleanups.push(LastWave.events.on('trackChange', () => syncArtworkAmbience()));
  cleanups.push(LastWave.events.on('playState', () => syncSpectrumViz()));
}

if (LastWave?.theme?.onVariantChange) {
  cleanups.push(
    LastWave.theme.onVariantChange((variant) => {
      if (variant && SKINS.some((s) => s.id === variant) && state.skin !== variant) {
        setSkin(variant, true);
      }
    })
  );
}

let domSyncRafId = null;
const scheduleDomSync = () => {
  if (domSyncRafId !== null || disposed) return;
  domSyncRafId = requestAnimationFrame(() => {
    domSyncRafId = null;
    if (disposed) return;
    if (isMiniPlayerActive()) {
      destroyAmbientLayers();
      destroyControlCenter();
      destroySpectrumViz();
      return;
    }
    syncArtworkAmbience();
    syncSpectrumViz();
  });
};

const observer = new MutationObserver(scheduleDomSync);
if (document.body) {
  observer.observe(document.body, { childList: true, subtree: true });
  cleanups.push(() => observer.disconnect());
}

const onPointerDown = (e) => {
  if (!ccOpen || !ccEl) return;
  const target = e.target;
  if (!(target instanceof Node)) return;
  if (ccEl.contains(target)) return;
  if (target instanceof Element && target.closest('[aria-label="Better UI Appearance (Alt+B)"]')) return;
  setControlCenterOpen(false);
};
window.addEventListener('pointerdown', onPointerDown, true);
cleanups.push(() => window.removeEventListener('pointerdown', onPointerDown, true));

const isTypingTarget = (t) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

const onKeyDown = (e) => {
  if (e.key === 'Escape' && ccOpen) {
    setControlCenterOpen(false);
    return;
  }
  if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.repeat || isTypingTarget(e.target)) return;
  if (e.code === 'KeyB') {
    e.preventDefault();
    toggleControlCenter();
  }
};
window.addEventListener('keydown', onKeyDown);
cleanups.push(() => window.removeEventListener('keydown', onKeyDown));

return () => {
  disposed = true;
  if (domSyncRafId !== null) {
    cancelAnimationFrame(domSyncRafId);
    domSyncRafId = null;
  }
  for (const fn of cleanups) {
    try {
      fn();
    } catch (_) {}
  }
  destroyAmbientLayers();
  destroyControlCenter();
  destroySpectrumViz();

  const root = document.documentElement;
  for (const attr of ['buiSkin', 'buiGlass', 'buiPanes', 'buiGlow']) {
    delete root.dataset[attr];
  }
  for (const prop of ['--bui-art-rgb', '--bui-art-rgb-2']) {
    root.style.removeProperty(prop);
  }
};
