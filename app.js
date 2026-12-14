'use strict';

/**
 * SnapStrip Photobooth — Vanilla JS Application
 * Kamera getUserMedia (4:3), Web Audio Shutter, Canvas Photostrip High-Res,
 * Boomerang GIF (gif.js), IndexedDB Galeri, PWA, & Print.
 */

// ============================================================================
// 1. KONFIGURASI TEMA, FILTER & KONSTANTA
// ============================================================================

const STRIP_CONFIG = {
  width: 720,
  paddingX: 48,
  topMargin: 52,
  photoGap: 26,
  footerHeight: 176,
  captureWidth: 960,
  captureHeight: 720,
};

const FILTERS = {
  normal: {
    label: 'Normal',
    css: 'none',
  },
  grayscale: {
    label: 'Grayscale (B&W)',
    css: 'grayscale(100%) contrast(1.08)',
  },
  sepia: {
    label: 'Sepia',
    css: 'sepia(90%) contrast(1.05) brightness(1.02)',
  },
  warm: {
    label: 'Warm Vintage',
    css: 'sepia(35%) saturate(1.25) contrast(1.06) brightness(1.03)',
  },
  bright: {
    label: 'Soft Bright',
    css: 'brightness(1.12) contrast(0.95) saturate(1.12)',
  },
  peach: {
    label: 'Peach Blush',
    css: 'brightness(1.07) contrast(0.95) saturate(1.22) hue-rotate(-7deg)',
    tint: 'rgba(255, 175, 158, 0.14)',
    vignette: 'rgba(255, 210, 196, 0.16)',
  },
  cottoncandy: {
    label: 'Cotton Candy',
    css: 'brightness(1.08) contrast(0.93) saturate(1.18) hue-rotate(-12deg)',
    tint: 'rgba(244, 182, 224, 0.16)',
    vignette: 'rgba(196, 219, 255, 0.2)',
  },
  berry: {
    label: 'Berry Pop',
    css: 'brightness(1.04) contrast(1.09) saturate(1.36) hue-rotate(-5deg)',
    tint: 'rgba(244, 63, 94, 0.08)',
  },
  mint: {
    label: 'Dreamy Mint',
    css: 'brightness(1.07) contrast(0.94) saturate(1.08) hue-rotate(8deg)',
    tint: 'rgba(167, 243, 208, 0.13)',
    vignette: 'rgba(236, 253, 245, 0.16)',
  },
  roseglow: {
    label: 'Rosé Glow',
    css: 'brightness(1.06) contrast(0.98) sepia(16%) saturate(1.2) hue-rotate(-9deg)',
    tint: 'rgba(251, 113, 133, 0.12)',
    vignette: 'rgba(88, 28, 56, 0.22)',
  },
  golden: {
    label: 'Golden Hour',
    css: 'sepia(28%) saturate(1.38) brightness(1.06) contrast(1.05)',
    tint: 'rgba(251, 191, 36, 0.13)',
    vignette: 'rgba(120, 53, 15, 0.22)',
  },
  champagne: {
    label: 'Champagne',
    css: 'brightness(1.08) contrast(0.96) sepia(22%) saturate(0.92)',
    tint: 'rgba(245, 232, 208, 0.14)',
    vignette: 'rgba(120, 113, 108, 0.18)',
  },
  moody: {
    label: 'Moody Film',
    css: 'contrast(1.18) brightness(0.94) saturate(0.82) sepia(14%)',
    tint: 'rgba(30, 41, 59, 0.1)',
    vignette: 'rgba(9, 9, 11, 0.42)',
  },
};

const TEMPLATES = {
  classic: {
    name: 'Klasik Putih',
    bg: '#ffffff',
    border: '#e4e4e7',
    photoBorder: '#f4f4f5',
    text: '#18181b',
    subtext: '#71717a',
    accent: '#f43f5e',
    slotBg: '#f4f4f5',
    fontHeader: '800 32px "Plus Jakarta Sans", sans-serif',
    fontDate: '600 20px "Space Mono", monospace',
    stickerColors: ['#f43f5e', '#fb7185', '#f59e0b'],
  },
  dark: {
    name: 'Hitam Elegan',
    bg: '#121216',
    border: '#27272a',
    photoBorder: '#27272a',
    text: '#fafafa',
    subtext: '#a1a1aa',
    accent: '#e4e4e7',
    slotBg: '#1e1e24',
    fontHeader: '800 32px "Plus Jakarta Sans", sans-serif',
    fontDate: '500 20px "Space Mono", monospace',
    stickerColors: ['#fafafa', '#f43f5e', '#fde047'],
  },
  pastel: {
    name: 'Pastel Pink',
    bg: '#fff0f5',
    bgGradientEnd: '#fce7f3',
    border: '#fbcfe8',
    photoBorder: '#f9a8d4',
    text: '#881337',
    subtext: '#be185d',
    accent: '#f43f5e',
    slotBg: '#ffe4e6',
    fontHeader: '800 32px "Plus Jakarta Sans", sans-serif',
    fontDate: '600 20px "Plus Jakarta Sans", sans-serif',
    stickerColors: ['#fb7185', '#f472b6', '#ffffff'],
  },
  y2k: {
    name: 'Retro Y2K',
    bg: '#eef2ff',
    border: '#4f46e5',
    photoBorder: '#ec4899',
    text: '#312e81',
    subtext: '#db2777',
    accent: '#4f46e5',
    slotBg: '#e0e7ff',
    fontHeader: '700 30px "Space Mono", monospace',
    fontDate: '700 19px "Space Mono", monospace',
    stickerColors: ['#4f46e5', '#ec4899', '#06b6d4'],
  },
  vintage: {
    name: 'Cream Vintage',
    bg: '#f5ebd6',
    border: '#d6c3a5',
    photoBorder: '#cbb492',
    text: '#3e2c1c',
    subtext: '#7c5d41',
    accent: '#9a3412',
    slotBg: '#ebe0c9',
    fontHeader: '700 34px "Playfair Display", Georgia, serif',
    fontDate: '400 20px "Space Mono", monospace',
    stickerColors: ['#9a3412', '#b45309', '#78350f'],
  },
  space: {
    name: 'Luar Angkasa',
    bg: '#070b24',
    bgGradientEnd: '#2e1065',
    border: '#38bdf8',
    photoBorder: '#818cf8',
    text: '#f0f9ff',
    subtext: '#7dd3fc',
    accent: '#c084fc',
    slotBg: '#13183b',
    fontHeader: '700 30px "Space Mono", monospace',
    fontDate: '700 19px "Space Mono", monospace',
    stickerColors: ['#fde047', '#38bdf8', '#c084fc'],
  },
  cowboy: {
    name: 'Koboy West',
    bg: '#efe0c1',
    bgGradientEnd: '#d9bc8c',
    border: '#7c2d12',
    photoBorder: '#92400e',
    text: '#451a03',
    subtext: '#78350f',
    accent: '#b45309',
    slotBg: '#e2cea7',
    fontHeader: '700 34px "Playfair Display", Georgia, serif',
    fontDate: '700 19px "Space Mono", monospace',
    stickerColors: ['#92400e', '#b45309', '#7c2d12'],
  },
  tropical: {
    name: 'Pantai Tropis',
    bg: '#e0f2fe',
    bgGradientEnd: '#fde68a',
    border: '#0284c7',
    photoBorder: '#fb7185',
    text: '#0c4a6e',
    subtext: '#0369a1',
    accent: '#f97316',
    slotBg: '#cffafe',
    fontHeader: '800 32px "Plus Jakarta Sans", sans-serif',
    fontDate: '600 20px "Plus Jakarta Sans", sans-serif',
    stickerColors: ['#f97316', '#06b6d4', '#fb7185'],
  },
  coquette: {
    name: 'Coquette Lace',
    bg: '#fff9fb',
    bgGradientEnd: '#ffe4ee',
    border: '#f472b6',
    photoBorder: '#fbcfe8',
    text: '#831843',
    subtext: '#be185d',
    accent: '#f43f5e',
    slotBg: '#fce7f3',
    fontHeader: 'italic 700 35px "Playfair Display", Georgia, serif',
    fontDate: '600 19px "Plus Jakarta Sans", sans-serif',
    stickerColors: ['#f472b6', '#fb7185', '#f9a8d4'],
  },
  comic: {
    name: 'Komik Pop',
    bg: '#fef08a',
    border: '#18181b',
    photoBorder: '#18181b',
    text: '#18181b',
    subtext: '#dc2626',
    accent: '#2563eb',
    slotBg: '#fef9c3',
    fontHeader: '800 32px "Plus Jakarta Sans", sans-serif',
    fontDate: '700 19px "Space Mono", monospace',
    stickerColors: ['#ef4444', '#2563eb', '#18181b'],
  },
  sakura: {
    name: 'Sakura Dream',
    bg: '#fff5f7',
    bgGradientEnd: '#fbcfe8',
    border: '#f9a8d4',
    photoBorder: '#f472b6',
    text: '#701a3c',
    subtext: '#9d174d',
    accent: '#ec4899',
    slotBg: '#ffe4ec',
    fontHeader: '700 33px "Playfair Display", Georgia, serif',
    fontDate: '600 19px "Plus Jakarta Sans", sans-serif',
    stickerColors: ['#f472b6', '#fb7185', '#ffffff'],
  },
  denimstars: {
    name: 'Denim Bintang',
    bg: '#86a2c2',
    bgGradientEnd: '#6d8bad',
    border: '#334155',
    photoBorder: '#1e293b',
    text: '#1e3a5f',
    subtext: '#f8fafc',
    accent: '#e2e8f0',
    slotBg: '#718fb0',
    fontHeader: '700 32px "Space Mono", monospace',
    fontDate: '700 19px "Space Mono", monospace',
    stickerColors: ['#ffffff', '#cbd5e1', '#1e3a8a'],
    archWindow: true,
  },
  birthday: {
    name: 'Pesta Ultah',
    bg: '#fffbeb',
    bgGradientEnd: '#ffe4e6',
    border: '#fb7185',
    photoBorder: '#f43f5e',
    text: '#9f1239',
    subtext: '#0284c7',
    accent: '#f59e0b',
    slotBg: '#fef3c7',
    fontHeader: '800 33px "Plus Jakarta Sans", sans-serif',
    fontDate: '700 19px "Space Mono", monospace',
    stickerColors: ['#f43f5e', '#f59e0b', '#38bdf8'],
    archWindow: true,
  },
  checker: {
    name: 'Checker Pastel',
    bg: '#ecfdf5',
    border: '#059669',
    photoBorder: '#065f46',
    text: '#064e3b',
    subtext: '#047857',
    accent: '#10b981',
    slotBg: '#d1fae5',
    fontHeader: '800 31px "Plus Jakarta Sans", sans-serif',
    fontDate: '700 19px "Space Mono", monospace',
    stickerColors: ['#10b981', '#fde047', '#ffffff'],
    archWindow: true,
  },
  chrome: {
    name: 'Chrome Y2K',
    bg: '#dbeafe',
    bgGradientEnd: '#cbd5e1',
    border: '#3b82f6',
    photoBorder: '#1d4ed8',
    text: '#1e3a8a',
    subtext: '#334155',
    accent: '#60a5fa',
    slotBg: '#eff6ff',
    fontHeader: '700 31px "Space Mono", monospace',
    fontDate: '700 19px "Space Mono", monospace',
    stickerColors: ['#ffffff', '#3b82f6', '#94a3b8'],
    archWindow: true,
  },
};

const GIF_WORKER_CDN = 'https://cdn.jsdelivr.net/npm/gif.js@0.2.0/dist/gif.worker.js';
const DB_NAME = 'snapstrip_photobooth_db';
const DB_VERSION = 1;
const STORE_NAME = 'strips';

// ============================================================================
// 2. STATE APLIKASI
// ============================================================================

const state = {
  stream: null,
  facingMode: 'user',
  isMirrored: true,
  soundEnabled: true,
  shotCount: 4,
  filter: 'normal',
  template: 'classic',
  sticker: 'none',
  caption: 'SNAPSTRIP STUDIO',
  shots: [], // Array of HTMLCanvasElement (raw unmirrored 4:3)
  isSessionRunning: false,
  sessionToken: 0,
  audioCtx: null,
  gifWorkerBlobUrl: null,
  deferredInstallPrompt: null,
  galleryObjectUrls: [],
};

// ============================================================================
// 3. REFERENSI ELEMEN DOM
// ============================================================================

const els = {
  cameraVideo: document.getElementById('camera-video'),
  videoTintOverlay: document.getElementById('video-tint-overlay'),
  statusDot: document.getElementById('status-dot'),
  sessionStatusBadge: document.getElementById('session-status-badge'),
  shotProgressPill: document.getElementById('shot-progress-pill'),
  shotProgressText: document.getElementById('shot-progress-text'),
  activeFilterPill: document.getElementById('active-filter-pill'),
  countdownOverlay: document.getElementById('countdown-overlay'),
  countdownNumber: document.getElementById('countdown-number'),
  flashOverlay: document.getElementById('flash-overlay'),
  cameraFallback: document.getElementById('camera-fallback'),
  cameraErrorTitle: document.getElementById('camera-error-title'),
  cameraErrorDesc: document.getElementById('camera-error-desc'),
  retryCameraBtn: document.getElementById('retry-camera-btn'),
  shotThumbnails: document.getElementById('shot-thumbnails'),
  capturedCounterText: document.getElementById('captured-counter-text'),
  shotCountBtns: document.querySelectorAll('.shot-count-btn'),
  mirrorToggleBtn: document.getElementById('mirror-toggle-btn'),
  switchCameraBtn: document.getElementById('switch-camera-btn'),
  cameraFacingLabel: document.getElementById('camera-facing-label'),
  soundToggleBtn: document.getElementById('sound-toggle-btn'),
  soundWavePath: document.getElementById('sound-wave-path'),
  soundLabel: document.getElementById('sound-label'),
  startSessionBtn: document.getElementById('start-session-btn'),
  startBtnLabel: document.getElementById('start-btn-label'),
  retakeSessionBtn: document.getElementById('retake-session-btn'),
  filterOptions: document.getElementById('filter-options'),
  templateOptions: document.getElementById('template-options'),
  stickerOptions: document.getElementById('sticker-options'),
  stripCaptionInput: document.getElementById('strip-caption-input'),
  autoDatePreview: document.getElementById('auto-date-preview'),
  photostripCanvas: document.getElementById('photostrip-canvas'),
  previewSubtitle: document.getElementById('preview-subtitle'),
  gifProgressBox: document.getElementById('gif-progress-box'),
  gifProgressPercent: document.getElementById('gif-progress-percent'),
  gifProgressBar: document.getElementById('gif-progress-bar'),
  saveGalleryBtn: document.getElementById('save-gallery-btn'),
  downloadPngBtn: document.getElementById('download-png-btn'),
  downloadGifBtn: document.getElementById('download-gif-btn'),
  printStripBtn: document.getElementById('print-strip-btn'),
  printStripImg: document.getElementById('print-strip-img'),
  toastRegion: document.getElementById('toast-region'),
  installPwaBtn: document.getElementById('install-pwa-btn'),
  openGalleryBtn: document.getElementById('open-gallery-btn'),
  galleryCountBadge: document.getElementById('gallery-count-badge'),
  galleryDialog: document.getElementById('gallery-dialog'),
  closeGalleryBtn: document.getElementById('close-gallery-btn'),
  galleryEmptyState: document.getElementById('gallery-empty-state'),
  galleryGrid: document.getElementById('gallery-grid'),
};

// ============================================================================
// 4. UTILITAS UMUM & TANGGAL
// ============================================================================

function formatDisplayDate(date = new Date()) {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function formatDateTimeStamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  const y = date.getFullYear();
  const m = pad(date.getMonth() + 1);
  const d = pad(date.getDate());
  const hh = pad(date.getHours());
  const mm = pad(date.getMinutes());
  const ss = pad(date.getSeconds());
  return `${y}-${m}-${d}-${hh}${mm}${ss}`;
}

function formatGalleryTimestamp(timestamp) {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp));
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

let toastTimer = null;
function showToast(message) {
  const pill = document.createElement('div');
  pill.className = 'toast-pill';
  pill.textContent = message;
  els.toastRegion.replaceChildren(pill);

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toastRegion.replaceChildren();
  }, 3000);
}

// ============================================================================
// 5. WEB AUDIO API — EFEK SUARA SHUTTER & COUNTDOWN SINTETIS
// ============================================================================

function getAudioContext() {
  if (!state.soundEnabled) return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!state.audioCtx) {
    state.audioCtx = new AudioCtx();
  }
  if (state.audioCtx.state === 'suspended') {
    state.audioCtx.resume().catch(() => {});
  }
  return state.audioCtx;
}

function playCountdownBeep(isFinal = false) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(isFinal ? 980 : 740, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.08, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

function playShutterSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = 0.095;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const channel = noiseBuffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i += 1) {
    channel[i] = Math.random() * 2 - 1;
  }

  // Transient 1: Tirai shutter membuka
  const noise1 = ctx.createBufferSource();
  noise1.buffer = noiseBuffer;
  const filter1 = ctx.createBiquadFilter();
  filter1.type = 'bandpass';
  filter1.frequency.setValueAtTime(1900, now);
  filter1.Q.setValueAtTime(1.3, now);
  const gain1 = ctx.createGain();
  gain1.gain.setValueAtTime(0.45, now);
  gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

  noise1.connect(filter1);
  filter1.connect(gain1);
  gain1.connect(ctx.destination);
  noise1.start(now);
  noise1.stop(now + 0.05);

  // Transient 2: Tirai shutter menutup
  const noise2 = ctx.createBufferSource();
  noise2.buffer = noiseBuffer;
  const filter2 = ctx.createBiquadFilter();
  filter2.type = 'bandpass';
  filter2.frequency.setValueAtTime(2600, now + 0.045);
  filter2.Q.setValueAtTime(1.6, now + 0.045);
  const gain2 = ctx.createGain();
  gain2.gain.setValueAtTime(0.001, now + 0.04);
  gain2.gain.linearRampToValueAtTime(0.32, now + 0.048);
  gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.092);

  noise2.connect(filter2);
  filter2.connect(gain2);
  gain2.connect(ctx.destination);
  noise2.start(now + 0.04);
  noise2.stop(now + 0.095);

  // Body thump mekanis lembut
  const thump = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  thump.type = 'triangle';
  thump.frequency.setValueAtTime(150, now);
  thump.frequency.exponentialRampToValueAtTime(52, now + 0.045);
  thumpGain.gain.setValueAtTime(0.22, now);
  thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

  thump.connect(thumpGain);
  thumpGain.connect(ctx.destination);
  thump.start(now);
  thump.stop(now + 0.055);
}

// ============================================================================
// 6. KAMERA (getUserMedia 4:3, MIRROR, DEPAN/BELAKANG)
// ============================================================================

function stopCurrentStream() {
  if (!state.stream) return;
  for (const track of state.stream.getTracks()) {
    track.stop();
  }
  state.stream = null;
}

function setCameraStatus(ready, statusText) {
  els.sessionStatusBadge.textContent = statusText;
  els.statusDot.classList.remove('bg-amber-400', 'bg-emerald-500', 'bg-rose-500');
  if (ready) {
    els.statusDot.classList.add('bg-emerald-500');
    els.sessionStatusBadge.className =
      'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700';
  } else {
    els.statusDot.classList.add('bg-rose-500');
    els.sessionStatusBadge.className =
      'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700';
  }
}

async function startCamera() {
  stopCurrentStream();
  els.cameraFallback.hidden = true;
  els.sessionStatusBadge.textContent = 'Menghubungkan kamera…';
  els.statusDot.classList.remove('bg-emerald-500', 'bg-rose-500');
  els.statusDot.classList.add('bg-amber-400');

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showCameraError(
      'Browser Tidak Mendukung Kamera',
      'Gunakan browser modern (Chrome, Safari, Edge, atau Firefox) melalui koneksi HTTPS.'
    );
    return;
  }

  const preferredConstraints = {
    video: {
      facingMode: { ideal: state.facingMode },
      width: { ideal: 1280 },
      height: { ideal: 960 },
      aspectRatio: { ideal: 4 / 3 },
    },
    audio: false,
  };

  try {
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia(preferredConstraints);
    } catch (err) {
      if (err.name === 'OverconstrainedError' || err.name === 'NotFoundError') {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      } else {
        throw err;
      }
    }

    state.stream = stream;
    els.cameraVideo.srcObject = stream;
    await els.cameraVideo.play().catch(() => {});

    setCameraStatus(true, 'Kamera Aktif');
    els.startSessionBtn.disabled = state.isSessionRunning;
    updateCameraFacingUI();
  } catch (err) {
    const isPermissionError =
      err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError';
    const title = isPermissionError
      ? 'Izin Kamera Ditolak'
      : 'Kamera Tidak Tersedia';
    const desc = isPermissionError
      ? 'Mohon izinkan akses kamera pada pengaturan browser Anda, lalu tekan tombol di bawah.'
      : 'Pastikan webcam terhubung dan tidak sedang digunakan aplikasi lain.';
    showCameraError(title, desc);
  }
}

function showCameraError(title, desc) {
  els.cameraErrorTitle.textContent = title;
  els.cameraErrorDesc.textContent = desc;
  els.cameraFallback.hidden = false;
  els.startSessionBtn.disabled = true;
  setCameraStatus(false, 'Kamera Nonaktif');
}

function updateCameraFacingUI() {
  els.cameraFacingLabel.textContent = state.facingMode === 'user' ? 'Depan' : 'Belakang';
}

function applyMirrorState() {
  els.cameraVideo.classList.toggle('is-mirrored', state.isMirrored);
  els.mirrorToggleBtn.setAttribute('aria-pressed', String(state.isMirrored));

  const labelSpan = els.mirrorToggleBtn.querySelector('span');
  if (labelSpan) {
    labelSpan.textContent = state.isMirrored ? 'Mirror: ON' : 'Mirror: OFF';
  }

  if (state.isMirrored) {
    els.mirrorToggleBtn.classList.remove('bg-white', 'text-zinc-700');
    els.mirrorToggleBtn.classList.add('bg-zinc-900', 'text-white');
  } else {
    els.mirrorToggleBtn.classList.remove('bg-zinc-900', 'text-white');
    els.mirrorToggleBtn.classList.add('bg-white', 'text-zinc-700');
  }

  renderShotThumbnails();
  renderPhotostrip();
}

function applyLiveVideoFilter() {
  const filterDef = FILTERS[state.filter] || FILTERS.normal;
  els.cameraVideo.style.filter = filterDef.css;
  els.activeFilterPill.textContent = `Filter: ${filterDef.label}`;

  if (els.videoTintOverlay) {
    els.videoTintOverlay.style.backgroundColor = filterDef.tint || 'transparent';
    els.videoTintOverlay.style.backgroundImage = filterDef.vignette
      ? `radial-gradient(circle at center, transparent 48%, ${filterDef.vignette} 100%)`
      : 'none';
  }
}

// ============================================================================
// 7. HELPER GAMBAR CANVAS (OBJECT-FIT: COVER & FALLBACK FILTER)
// ============================================================================

/**
 * Menggambar sumber gambar/video ke area target dengan proporsi object-fit: cover
 * sehingga tidak pernah gepeng atau terdistorsi.
 */
function drawImageCover(ctx, source, dx, dy, dWidth, dHeight, options = {}) {
  const { mirrored = false, filterCss = 'none', filterKey = 'normal' } = options;

  const sWidthRaw = source.videoWidth || source.naturalWidth || source.width;
  const sHeightRaw = source.videoHeight || source.naturalHeight || source.height;
  if (!sWidthRaw || !sHeightRaw) return;

  const sourceRatio = sWidthRaw / sHeightRaw;
  const destRatio = dWidth / dHeight;

  let sx = 0;
  let sy = 0;
  let sWidth = sWidthRaw;
  let sHeight = sHeightRaw;

  if (sourceRatio > destRatio) {
    sWidth = sHeightRaw * destRatio;
    sx = (sWidthRaw - sWidth) / 2;
  } else if (sourceRatio < destRatio) {
    sHeight = sWidthRaw / destRatio;
    sy = (sHeightRaw - sHeight) / 2;
  }

  const supportsCanvasFilter = typeof ctx.filter === 'string';

  ctx.save();
  if (supportsCanvasFilter) {
    ctx.filter = filterCss;
  }

  if (mirrored) {
    ctx.translate(dx + dWidth, dy);
    ctx.scale(-1, 1);
    ctx.drawImage(source, sx, sy, sWidth, sHeight, 0, 0, dWidth, dHeight);
  } else {
    ctx.drawImage(source, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight);
  }
  ctx.restore();

  // Fallback jika browser tidak mendukung CanvasRenderingContext2D.filter
  if (!supportsCanvasFilter && filterKey !== 'normal') {
    applyPixelFilterFallback(ctx, dx, dy, dWidth, dHeight, filterKey);
  }

  // Terapkan lapisan tint & vignette lembut untuk filter lucu / elegan
  const filterDef = FILTERS[filterKey];
  if (filterDef && (filterDef.tint || filterDef.vignette)) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(dx, dy, dWidth, dHeight);
    ctx.clip();

    if (filterDef.tint) {
      ctx.fillStyle = filterDef.tint;
      ctx.fillRect(dx, dy, dWidth, dHeight);
    }

    if (filterDef.vignette) {
      const cx = dx + dWidth / 2;
      const cy = dy + dHeight / 2;
      const innerR = Math.min(dWidth, dHeight) * 0.34;
      const outerR = Math.hypot(dWidth / 2, dHeight / 2);
      const radGrad = ctx.createRadialGradient(cx, cy, innerR, cx, cy, outerR);
      radGrad.addColorStop(0, 'rgba(0,0,0,0)');
      radGrad.addColorStop(1, filterDef.vignette);
      ctx.fillStyle = radGrad;
      ctx.fillRect(dx, dy, dWidth, dHeight);
    }
    ctx.restore();
  }
}

function applyPixelFilterFallback(ctx, x, y, width, height, filterKey) {
  const imgData = ctx.getImageData(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    if (filterKey === 'grayscale') {
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const contrasted = (lum - 128) * 1.08 + 128;
      r = g = b = contrasted;
    } else if (filterKey === 'sepia') {
      const sr = r * 0.393 + g * 0.769 + b * 0.189;
      const sg = r * 0.349 + g * 0.686 + b * 0.168;
      const sb = r * 0.272 + g * 0.534 + b * 0.131;
      r = sr * 1.02;
      g = sg * 1.02;
      b = sb * 1.02;
    } else if (filterKey === 'warm' || filterKey === 'golden') {
      r = r * 1.1 + 10;
      g = g * 1.04 + 4;
      b = b * 0.87;
    } else if (filterKey === 'bright' || filterKey === 'champagne') {
      r = r * 1.1 + 12;
      g = g * 1.09 + 10;
      b = b * 1.07 + 8;
    } else if (filterKey === 'peach' || filterKey === 'cottoncandy' || filterKey === 'roseglow' || filterKey === 'berry') {
      r = r * 1.09 + 12;
      g = g * 1.02 + 5;
      b = b * 1.06 + 10;
    } else if (filterKey === 'mint') {
      r = r * 1.01 + 6;
      g = g * 1.08 + 10;
      b = b * 1.05 + 8;
    } else if (filterKey === 'moody') {
      r = (r - 128) * 1.15 + 122;
      g = (g - 128) * 1.15 + 120;
      b = (b - 128) * 1.15 + 124;
    }

    data[i] = Math.max(0, Math.min(255, r));
    data[i + 1] = Math.max(0, Math.min(255, g));
    data[i + 2] = Math.max(0, Math.min(255, b));
  }

  ctx.putImageData(imgData, Math.round(x), Math.round(y));
}

function captureVideoFrame() {
  const offscreen = document.createElement('canvas');
  offscreen.width = STRIP_CONFIG.captureWidth;
  offscreen.height = STRIP_CONFIG.captureHeight;
  const ctx = offscreen.getContext('2d');

  // Simpan frame mentah (tanpa mirror/filter) agar kustomisasi real-time tetap fleksibel
  drawImageCover(ctx, els.cameraVideo, 0, 0, offscreen.width, offscreen.height, {
    mirrored: false,
    filterCss: 'none',
    filterKey: 'normal',
  });

  return offscreen;
}

// ============================================================================
// 8. SESI PENGAMBILAN FOTO (COUNTDOWN, FLASH, SHUTTER, RETAKE)
// ============================================================================

function triggerFlash() {
  els.flashOverlay.classList.remove('is-flashing');
  // Paksa reflow agar animasi flash bisa terpicu ulang pada tiap jepretan
  void els.flashOverlay.offsetWidth;
  els.flashOverlay.classList.add('is-flashing');
}

function renderShotThumbnails() {
  const slots = [];
  const filterDef = FILTERS[state.filter] || FILTERS.normal;

  for (let i = 0; i < state.shotCount; i += 1) {
    const li = document.createElement('li');
    li.className = 'shot-thumb-slot';

    const shotCanvas = state.shots[i];
    if (shotCanvas) {
      li.classList.add('has-photo');
      const thumbCanvas = document.createElement('canvas');
      thumbCanvas.width = 240;
      thumbCanvas.height = 180;
      thumbCanvas.className = 'w-full h-full object-cover';
      const tCtx = thumbCanvas.getContext('2d');
      drawImageCover(tCtx, shotCanvas, 0, 0, 240, 180, {
        mirrored: state.isMirrored,
        filterCss: filterDef.css,
        filterKey: state.filter,
      });
      li.appendChild(thumbCanvas);

      const badge = document.createElement('span');
      badge.className = 'shot-thumb-badge';
      badge.textContent = `#${i + 1}`;
      li.appendChild(badge);
    } else {
      li.textContent = String(i + 1);
    }

    slots.push(li);
  }

  els.shotThumbnails.replaceChildren(...slots);
  els.capturedCounterText.textContent = `${state.shots.length} / ${state.shotCount} foto`;
}

function updateActionButtonsState() {
  const hasAllShots = state.shots.length === state.shotCount && !state.isSessionRunning;
  const hasAnyShots = state.shots.length > 0;

  els.saveGalleryBtn.disabled = !hasAllShots;
  els.downloadPngBtn.disabled = !hasAllShots;
  els.downloadGifBtn.disabled = !hasAllShots;
  els.printStripBtn.disabled = !hasAllShots;

  els.retakeSessionBtn.disabled = !hasAnyShots && !state.isSessionRunning;
  els.startSessionBtn.disabled = state.isSessionRunning || !state.stream;

  for (const btn of els.shotCountBtns) {
    btn.disabled = state.isSessionRunning;
  }

  if (state.isSessionRunning) {
    els.previewSubtitle.textContent = 'Sedang mengambil foto…';
  } else if (hasAllShots) {
    els.previewSubtitle.textContent = 'Photostrip siap dikustomisasi, disimpan, atau dicetak!';
  } else {
    els.previewSubtitle.textContent = 'Mulai sesi foto untuk mengisi strip Anda';
  }
}

async function runCountdown(seconds, token) {
  els.countdownOverlay.hidden = false;

  for (let n = seconds; n >= 1; n -= 1) {
    if (token !== state.sessionToken) {
      els.countdownOverlay.hidden = true;
      return false;
    }

    els.countdownNumber.textContent = String(n);
    els.countdownNumber.classList.remove('is-popping');
    void els.countdownNumber.offsetWidth;
    els.countdownNumber.classList.add('is-popping');

    playCountdownBeep(n === 1);
    await delay(850);
  }

  els.countdownOverlay.hidden = true;
  return token === state.sessionToken;
}

async function startPhotoSession() {
  if (state.isSessionRunning || !state.stream) return;

  // Pastikan AudioContext aktif dari klik pengguna
  getAudioContext();

  state.sessionToken += 1;
  const activeToken = state.sessionToken;

  state.isSessionRunning = true;
  state.shots = [];
  els.shotProgressPill.hidden = false;
  setCameraStatus(true, 'Sesi Berjalan');
  renderShotThumbnails();
  renderPhotostrip();
  updateActionButtonsState();

  for (let i = 0; i < state.shotCount; i += 1) {
    if (activeToken !== state.sessionToken) return;

    els.shotProgressText.textContent = `Foto ${i + 1} dari ${state.shotCount}`;
    const completed = await runCountdown(3, activeToken);
    if (!completed || activeToken !== state.sessionToken) return;

    triggerFlash();
    playShutterSound();

    const frame = captureVideoFrame();
    state.shots.push(frame);
    renderShotThumbnails();
    renderPhotostrip();

    if (i < state.shotCount - 1) {
      await delay(650);
    }
  }

  if (activeToken !== state.sessionToken) return;

  state.isSessionRunning = false;
  els.shotProgressPill.hidden = true;
  setCameraStatus(true, 'Sesi Selesai');
  updateActionButtonsState();
  showToast('Sesi foto selesai! Kustomisasi & simpan photostrip Anda.');
}

function resetSession() {
  state.sessionToken += 1;
  state.isSessionRunning = false;
  state.shots = [];
  els.countdownOverlay.hidden = true;
  els.shotProgressPill.hidden = true;

  if (state.stream) {
    setCameraStatus(true, 'Kamera Aktif');
  }

  renderShotThumbnails();
  renderPhotostrip();
  updateActionButtonsState();
}

// ============================================================================
// 9. RENDERING PHOTOSTRIP HIGH-RES (CANVAS 720PX, 5 TEMA, 4 STIKER)
// ============================================================================

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.closePath();
}

function drawSlotShapePath(ctx, x, y, w, h, slotIndex, totalSlots, templateKey) {
  const theme = TEMPLATES[templateKey];
  if (theme && theme.archWindow) {
    const archR = Math.round(w * 0.38);
    if (slotIndex === 0) {
      drawRoundedRectPath(ctx, x, y, w, h, [archR, archR, 10, 10]);
      return;
    }
    if (slotIndex === totalSlots - 1) {
      drawRoundedRectPath(ctx, x, y, w, h, [10, 10, archR, archR]);
      return;
    }
    drawRoundedRectPath(ctx, x, y, w, h, 8);
    return;
  }

  const radius =
    templateKey === 'y2k' || templateKey === 'comic' || templateKey === 'cowboy' ? 6 : 12;
  drawRoundedRectPath(ctx, x, y, w, h, radius);
}

function drawStar(ctx, cx, cy, outerR, innerR, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const angle = (Math.PI / points) * i - Math.PI / 2;
    const radius = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(angle) * radius;
    const py = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawHeart(ctx, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(0, topCurveHeight);
  ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
  ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 1.35, 0, size);
  ctx.bezierCurveTo(0, (size + topCurveHeight) / 1.35, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
  ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFourPointSparkle(ctx, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.18, -size * 0.18, size, 0);
  ctx.quadraticCurveTo(size * 0.18, size * 0.18, 0, size);
  ctx.quadraticCurveTo(-size * 0.18, size * 0.18, -size, 0);
  ctx.quadraticCurveTo(-size * 0.18, -size * 0.18, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFlower(ctx, cx, cy, size, centerColor) {
  ctx.save();
  ctx.translate(cx, cy);
  const petals = 5;
  for (let i = 0; i < petals; i += 1) {
    const angle = (Math.PI * 2 * i) / petals;
    ctx.beginPath();
    ctx.ellipse(
      Math.cos(angle) * size * 0.48,
      Math.sin(angle) * size * 0.48,
      size * 0.42,
      size * 0.3,
      angle,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
  ctx.fillStyle = centerColor;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.24, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCoquetteRibbon(ctx, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  // Sayap kiri
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-size * 0.9, -size * 0.75, -size * 1.1, size * 0.55, 0, size * 0.12);
  ctx.closePath();
  ctx.fill();
  // Sayap kanan
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(size * 0.9, -size * 0.75, size * 1.1, size * 0.55, 0, size * 0.12);
  ctx.closePath();
  ctx.fill();
  // Tali pita menjuntai
  ctx.lineWidth = Math.max(2, size * 0.18);
  ctx.lineCap = 'round';
  ctx.strokeStyle = ctx.fillStyle;
  ctx.beginPath();
  ctx.moveTo(-size * 0.1, size * 0.12);
  ctx.quadraticCurveTo(-size * 0.38, size * 0.55, -size * 0.48, size * 0.92);
  ctx.moveTo(size * 0.1, size * 0.12);
  ctx.quadraticCurveTo(size * 0.38, size * 0.55, size * 0.48, size * 0.92);
  ctx.stroke();
  // Simpul tengah
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTemplateDecorations(ctx, width, height, templateKey, theme) {
  if (templateKey === 'y2k') {
    // Grid latar ala Retro Y2K
    ctx.save();
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.16)';
    ctx.lineWidth = 1.5;
    const step = 36;
    for (let x = 0; x <= width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Bingkai ganda neon
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 8;
    ctx.strokeRect(12, 12, width - 24, height - 24);
    ctx.strokeStyle = theme.photoBorder;
    ctx.lineWidth = 3;
    ctx.strokeRect(22, 22, width - 44, height - 44);

    // Header badge Y2K
    ctx.fillStyle = '#312e81';
    ctx.font = '700 16px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('★ DIGITAL PHOTO BOOTH // Y2K ★', width / 2, 36);
    ctx.restore();
    return;
  }

  if (templateKey === 'vintage') {
    // Efek lubang roll film 35mm di sisi kiri & kanan
    ctx.save();
    ctx.fillStyle = '#d9cab0';
    for (let y = 28; y < height - 28; y += 54) {
      drawRoundedRectPath(ctx, 13, y, 16, 26, 4);
      ctx.fill();
      drawRoundedRectPath(ctx, width - 29, y, 16, 26, 4);
      ctx.fill();
    }
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, width - 12, height - 12);
    ctx.restore();
    return;
  }

  if (templateKey === 'pastel') {
    ctx.save();
    ctx.strokeStyle = '#f9a8d4';
    ctx.lineWidth = 4;
    ctx.setLineDash([12, 10]);
    drawRoundedRectPath(ctx, 16, 16, width - 32, height - 32, 22);
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (templateKey === 'dark') {
    ctx.save();
    ctx.strokeStyle = '#3f3f46';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 16, width - 32, height - 32);
    ctx.fillStyle = '#a1a1aa';
    ctx.font = '600 13px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('EDITION NO. 01  •  STUDIO CAPTURE', width / 2, 34);
    ctx.restore();
    return;
  }

  if (templateKey === 'space') {
    ctx.save();
    // Bintang-bintang kecil deterministik di latar kosmik
    for (let i = 0; i < 95; i += 1) {
      const sx = ((i * 197 + 43) % (width - 24)) + 12;
      const sy = ((i * 313 + 71) % (height - 24)) + 12;
      const r = i % 5 === 0 ? 2.4 : i % 2 === 0 ? 1.5 : 1.0;
      ctx.globalAlpha = i % 3 === 0 ? 0.88 : 0.52;
      ctx.fillStyle = i % 4 === 0 ? '#7dd3fc' : i % 7 === 0 ? '#fde047' : '#ffffff';
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Planet bercincin di pojok atas kiri & kanan bawah
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(38, 34, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(38, 34, 24, 6, -0.35, 0, Math.PI * 2);
    ctx.stroke();

    // Bulan sabit di pojok kanan atas
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(width - 36, 34, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#090e2c';
    ctx.beginPath();
    ctx.arc(width - 31, 31, 9.5, 0, Math.PI * 2);
    ctx.fill();

    // Bingkai luar neon kosmik
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.lineWidth = 3;
    drawRoundedRectPath(ctx, 14, 14, width - 28, height - 28, 18);
    ctx.stroke();

    ctx.fillStyle = '#bae6fd';
    ctx.font = '700 14px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('★ MISSION LOG // COSMOS ★', width / 2, 34);
    ctx.restore();
    return;
  }

  if (templateKey === 'cowboy') {
    ctx.save();
    // Garis bingkai kayu luar & jahitan kulit pelana (dashed)
    ctx.strokeStyle = '#7c2d12';
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    ctx.strokeStyle = '#9a3412';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([14, 8]);
    ctx.strokeRect(22, 22, width - 44, height - 44);
    ctx.setLineDash([]);

    // Lencana bintang sheriff di 4 sudut
    const corners = [
      [32, 34],
      [width - 32, 34],
      [32, height - 34],
      [width - 32, height - 34],
    ];
    for (const [cx, cy] of corners) {
      ctx.fillStyle = '#7c2d12';
      drawStar(ctx, cx, cy, 13, 6, 5);
      ctx.fillStyle = '#f59e0b';
      drawStar(ctx, cx, cy, 8, 3.8, 5);
    }

    ctx.fillStyle = '#451a03';
    ctx.font = '700 15px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('★ WANTED • WILD WEST ★', width / 2, 37);
    ctx.restore();
    return;
  }

  if (templateKey === 'tropical') {
    ctx.save();
    // Garis ombak halus di atas & bawah
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 4;
    drawRoundedRectPath(ctx, 14, 14, width - 28, height - 28, 20);
    ctx.stroke();

    // Matahari cerah di kiri atas
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(38, 34, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    for (let a = 0; a < 8; a += 1) {
      const ang = (Math.PI * 2 * a) / 8;
      ctx.beginPath();
      ctx.moveTo(38 + Math.cos(ang) * 15, 34 + Math.sin(ang) * 15);
      ctx.lineTo(38 + Math.cos(ang) * 20, 34 + Math.sin(ang) * 20);
      ctx.stroke();
    }

    // Ombak mini di footer bawah
    ctx.strokeStyle = '#0ea5e9';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 36; x <= width - 36; x += 24) {
      ctx.quadraticCurveTo(x + 6, height - 30, x + 12, height - 24);
      ctx.quadraticCurveTo(x + 18, height - 18, x + 24, height - 24);
    }
    ctx.stroke();

    ctx.fillStyle = '#0369a1';
    ctx.font = '800 14px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('☀ SUMMER VIBES • TROPICAL ☀', width / 2, 35);
    ctx.restore();
    return;
  }

  if (templateKey === 'coquette') {
    ctx.save();
    // Renda scallop di sepanjang tepi kiri & kanan
    ctx.fillStyle = '#fbcfe8';
    for (let y = 30; y < height - 20; y += 28) {
      ctx.beginPath();
      ctx.arc(14, y, 10, -Math.PI / 2, Math.PI / 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(width - 14, y, 10, Math.PI / 2, (Math.PI * 3) / 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = 2.5;
    drawRoundedRectPath(ctx, 20, 20, width - 40, height - 40, 24);
    ctx.stroke();

    // Pita cantik di sudut atas
    ctx.fillStyle = '#f43f5e';
    drawCoquetteRibbon(ctx, 40, 36, 13);
    drawCoquetteRibbon(ctx, width - 40, 36, 13);

    ctx.fillStyle = '#be185d';
    ctx.font = 'italic 700 16px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('xoxo, sweet memories', width / 2, 37);
    ctx.restore();
    return;
  }

  if (templateKey === 'comic') {
    ctx.save();
    // Pola halftone dots di pinggir luar komik
    ctx.fillStyle = 'rgba(220, 38, 38, 0.24)';
    for (let y = 20; y < height - 10; y += 20) {
      ctx.beginPath();
      ctx.arc(20, y, 4.5, 0, Math.PI * 2);
      ctx.arc(width - 20, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Garis komik hitam tegas
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, width - 16, height - 16);

    // Banner komik di atas
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(190, 14, width - 380, 28);
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 3;
    ctx.strokeRect(190, 14, width - 380, 28);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SNAP! ★ POW! ★ FLASH!', width / 2, 33);
    ctx.restore();
    return;
  }

  if (templateKey === 'sakura') {
    ctx.save();
    ctx.strokeStyle = '#f9a8d4';
    ctx.lineWidth = 3;
    drawRoundedRectPath(ctx, 16, 16, width - 32, height - 32, 22);
    ctx.stroke();

    // Bunga sakura di sudut atas & bawah, plus kelopak jatuh di margin
    ctx.fillStyle = '#fb7185';
    drawFlower(ctx, 36, 36, 13, '#fde047');
    ctx.fillStyle = '#f472b6';
    drawFlower(ctx, width - 36, 36, 13, '#fde047');
    ctx.fillStyle = '#fb7185';
    drawFlower(ctx, 36, height - 36, 12, '#fde047');
    ctx.fillStyle = '#f472b6';
    drawFlower(ctx, width - 36, height - 36, 12, '#fde047');

    // Kelopak sakura melayang di margin samping
    for (let i = 0; i < 14; i += 1) {
      const px = i % 2 === 0 ? 28 : width - 28;
      const py = 130 + i * Math.floor((height - 260) / 14);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(i * 0.6);
      ctx.fillStyle = i % 3 === 0 ? '#f472b6' : '#fda4af';
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.ellipse(0, 0, 8, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = '#9d174d';
    ctx.font = '700 14px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('✿ SAKURA SEASON ✿', width / 2, 35);
    ctx.restore();
    return;
  }

  if (templateKey === 'denimstars') {
    ctx.save();
    // Tekstur serat denim halus diagonal/garis
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let y = 0; y < height; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.08)';
    for (let x = 0; x < width; x += 8) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    // Taburan bintang putih lembut di latar denim
    for (let i = 0; i < 42; i += 1) {
      const sx = ((i * 157 + 28) % (width - 40)) + 20;
      const sy = ((i * 251 + 36) % (height - 40)) + 20;
      const sr = i % 3 === 0 ? 15 : 10;
      ctx.globalAlpha = i % 2 === 0 ? 0.34 : 0.2;
      ctx.fillStyle = '#f8fafc';
      drawStar(ctx, sx, sy, sr, sr * 0.44, 5);
    }

    ctx.globalAlpha = 0.85;
    ctx.fillStyle = '#1e293b';
    ctx.font = 'italic 700 19px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Photomory', width / 2, 34);
    ctx.restore();
    return;
  }

  if (templateKey === 'birthday') {
    ctx.save();
    // Konfeti pesta warna-warni di latar belakang
    const confettiColors = ['#fb7185', '#fbbf24', '#38bdf8', '#a78bfa', '#34d399'];
    for (let i = 0; i < 65; i += 1) {
      const cx = ((i * 139 + 19) % (width - 24)) + 12;
      const cy = ((i * 223 + 29) % (height - 24)) + 12;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((i * 0.7) % Math.PI);
      ctx.fillStyle = confettiColors[i % confettiColors.length];
      ctx.globalAlpha = 0.45;
      if (i % 3 === 0) {
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-7, -3, 14, 6);
      }
      ctx.restore();
    }

    // Bendera pesta (bunting flags) di bagian atas
    const flagColors = ['#fb7185', '#fbbf24', '#38bdf8', '#f472b6', '#34d399'];
    for (let i = 0; i < 12; i += 1) {
      const fx = 24 + i * ((width - 48) / 12);
      const fw = (width - 48) / 12;
      ctx.fillStyle = flagColors[i % flagColors.length];
      ctx.beginPath();
      ctx.moveTo(fx, 0);
      ctx.lineTo(fx + fw, 0);
      ctx.lineTo(fx + fw / 2, 26);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = '#be123c';
    ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★ HAPPY BIRTHDAY CELEBRATION ★', width / 2, 42);
    ctx.restore();
    return;
  }

  if (templateKey === 'checker') {
    ctx.save();
    // Papan catur pastel lembut
    const cell = 36;
    ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
    for (let row = 0; row * cell < height; row += 1) {
      for (let col = 0; col * cell < width; col += 1) {
        if ((row + col) % 2 === 0) {
          ctx.fillRect(col * cell, row * cell, cell, cell);
        }
      }
    }
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 4;
    drawRoundedRectPath(ctx, 12, 12, width - 24, height - 24, 18);
    ctx.stroke();

    ctx.fillStyle = '#065f46';
    ctx.font = '800 14px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('✦ LUCKY DAY • PASTEL CHECK ✦', width / 2, 34);
    ctx.restore();
    return;
  }

  if (templateKey === 'chrome') {
    ctx.save();
    // Grid cyber biru lembut
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.18)';
    ctx.lineWidth = 1.5;
    for (let x = 0; x <= width; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 5;
    drawRoundedRectPath(ctx, 12, 12, width - 24, height - 24, 18);
    ctx.stroke();

    ctx.fillStyle = '#1e3a8a';
    ctx.font = '700 14px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('✦ CHROME.CAM // EDITION 2000 ✦', width / 2, 34);
    ctx.restore();
    return;
  }

  // Klasik Putih Minimalis
  ctx.save();
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 2;
  ctx.strokeRect(2, 2, width - 4, height - 4);
  ctx.restore();
}

function drawChromeStarSticker(ctx, cx, cy, outerR) {
  ctx.save();
  ctx.translate(cx, cy);
  const grad = ctx.createLinearGradient(-outerR, -outerR, outerR, outerR);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.45, '#cbd5e1');
  grad.addColorStop(0.7, '#475569');
  grad.addColorStop(1, '#f8fafc');
  ctx.fillStyle = grad;
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : outerR * 0.45;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawSaturnSticker(ctx, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  const planetGrad = ctx.createRadialGradient(-size * 0.25, -size * 0.25, size * 0.1, 0, 0, size);
  planetGrad.addColorStop(0, '#ffffff');
  planetGrad.addColorStop(0.6, '#94a3b8');
  planetGrad.addColorStop(1, '#334155');
  ctx.fillStyle = planetGrad;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.58, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 1.12, size * 0.3, -0.25, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

function drawMiniCameraSticker(ctx, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.18);
  ctx.fillStyle = '#1e293b';
  drawRoundedRectPath(ctx, -size, -size * 0.68, size * 2, size * 1.36, 8);
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Lensa silver
  const lensGrad = ctx.createLinearGradient(-size * 0.4, -size * 0.4, size * 0.4, size * 0.4);
  lensGrad.addColorStop(0, '#f8fafc');
  lensGrad.addColorStop(1, '#64748b');
  ctx.fillStyle = lensGrad;
  ctx.beginPath();
  ctx.arc(size * 0.15, 0, size * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(size * 0.15, 0, size * 0.2, 0, Math.PI * 2);
  ctx.fill();
  // Flash
  ctx.fillStyle = '#fde047';
  ctx.fillRect(-size * 0.72, -size * 0.42, size * 0.34, size * 0.22);
  ctx.restore();
}

function drawHeadphonesSticker(ctx, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.22);
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = Math.max(4, size * 0.22);
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.78, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#e2e8f0';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  drawRoundedRectPath(ctx, -size * 0.96, -size * 0.12, size * 0.38, size * 0.72, 8);
  ctx.fill();
  ctx.stroke();
  drawRoundedRectPath(ctx, size * 0.58, -size * 0.12, size * 0.38, size * 0.72, 8);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawPawSticker(ctx, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(0.2);
  ctx.fillStyle = '#1e3a5f';
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, size * 0.22, size * 0.46, size * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  const toes = [
    [-size * 0.44, -size * 0.18],
    [-size * 0.16, -size * 0.42],
    [size * 0.16, -size * 0.42],
    [size * 0.44, -size * 0.18],
  ];
  for (const [tx, ty] of toes) {
    ctx.beginPath();
    ctx.arc(tx, ty, size * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawOvalQuoteBadge(ctx, cx, cy, text) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 74, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1e293b';
  ctx.font = 'italic 600 12px "Playfair Display", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

function drawBalloonSticker(ctx, cx, cy, size, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.85);
  ctx.quadraticCurveTo(size * 0.2, size * 1.4, -size * 0.1, size * 1.9);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.68, size * 0.85, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath();
  ctx.ellipse(-size * 0.22, -size * 0.28, size * 0.14, size * 0.26, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTemplateForegroundStickers(ctx, width, height, templateKey, photoRects) {
  if (!photoRects.length) return;

  if (templateKey === 'denimstars') {
    const r0 = photoRects[0];
    const r1 = photoRects[1] || r0;
    const rLast = photoRects[photoRects.length - 1];

    // Bintang denim & silver chrome di sudut atas
    ctx.save();
    ctx.fillStyle = '#1e3a8a';
    drawStar(ctx, r0.x + 12, r0.y + 44, 24, 11, 5);
    ctx.fillStyle = '#3b82f6';
    drawStar(ctx, r0.x + 36, r0.y + 72, 16, 7, 5);
    ctx.restore();

    drawChromeStarSticker(ctx, r0.x + r0.w - 18, r0.y + 38, 22);
    drawChromeStarSticker(ctx, r0.x + r0.w - 42, r0.y + 76, 17);

    // Headphone di kiri foto kedua, Paw print di kanan foto kedua
    drawHeadphonesSticker(ctx, r1.x + 18, r1.y + r1.h * 0.45, 26);
    drawPawSticker(ctx, r1.x + r1.w - 18, r1.y + 24, 22);

    // Oval quote badge di sela foto & mini kamera retro
    if (photoRects[2]) {
      drawOvalQuoteBadge(ctx, r1.x + r1.w - 92, r1.y + r1.h + 10, 'today is beautiful');
      drawMiniCameraSticker(ctx, photoRects[2].x + 28, photoRects[2].y + photoRects[2].h * 0.55, 26);
    }

    // Planet Saturnus silver & bintang di foto terakhir
    drawSaturnSticker(ctx, rLast.x + 36, rLast.y + rLast.h - 24, 30);
    drawChromeStarSticker(ctx, rLast.x + rLast.w - 28, rLast.y + rLast.h - 26, 20);
    return;
  }

  if (templateKey === 'birthday') {
    const r0 = photoRects[0];
    const rLast = photoRects[photoRects.length - 1];
    drawBalloonSticker(ctx, r0.x + 14, r0.y + 52, 22, '#fb7185');
    drawBalloonSticker(ctx, r0.x + r0.w - 14, r0.y + 58, 20, '#38bdf8');
    drawChromeStarSticker(ctx, rLast.x + 22, rLast.y + rLast.h - 24, 20);
    drawChromeStarSticker(ctx, rLast.x + rLast.w - 22, rLast.y + rLast.h - 24, 20);
    return;
  }

  if (templateKey === 'checker') {
    const r0 = photoRects[0];
    const rLast = photoRects[photoRects.length - 1];
    drawOvalQuoteBadge(ctx, r0.x + r0.w - 84, r0.y + 34, 'good vibes only');
    ctx.save();
    ctx.fillStyle = '#fde047';
    drawStar(ctx, rLast.x + 20, rLast.y + rLast.h - 24, 20, 9, 5);
    ctx.fillStyle = '#10b981';
    drawHeart(ctx, rLast.x + rLast.w - 22, rLast.y + rLast.h - 36, 26);
    ctx.restore();
    return;
  }

  if (templateKey === 'chrome') {
    const r0 = photoRects[0];
    const rLast = photoRects[photoRects.length - 1];
    drawChromeStarSticker(ctx, r0.x + 22, r0.y + 44, 22);
    drawChromeStarSticker(ctx, r0.x + r0.w - 22, r0.y + 44, 22);
    drawMiniCameraSticker(ctx, rLast.x + 26, rLast.y + rLast.h - 26, 24);
    drawSaturnSticker(ctx, rLast.x + rLast.w - 30, rLast.y + rLast.h - 24, 26);
  }
}

function drawStickerDecorations(ctx, width, height, stickerKey, theme, photoRects) {
  if (stickerKey === 'none') return;

  const colors = theme.stickerColors;
  ctx.save();

  if (stickerKey === 'polkadot') {
    // Polkadot di margin kiri, kanan, atas, dan area footer (tidak menutupi foto)
    const spacing = 46;
    let idx = 0;
    for (let y = 26; y < height - 20; y += spacing) {
      for (let x = 22; x < width - 16; x += spacing) {
        const insidePhoto = photoRects.some(
          (r) => x > r.x - 14 && x < r.x + r.w + 14 && y > r.y - 14 && y < r.y + r.h + 14
        );
        const insideFooterText = y > height - 125 && x > 140 && x < width - 140;
        if (!insidePhoto && !insideFooterText) {
          ctx.globalAlpha = 0.48;
          ctx.fillStyle = colors[idx % colors.length];
          ctx.beginPath();
          ctx.arc(x, y, idx % 2 === 0 ? 7 : 5, 0, Math.PI * 2);
          ctx.fill();
        }
        idx += 1;
      }
    }
    ctx.restore();
    return;
  }

  // Titik penempatan stiker Bintang / Hati di sudut frame & sela antar foto
  const spots = [
    { x: 32, y: 40, s: 18 },
    { x: width - 32, y: 40, s: 18 },
    { x: 26, y: height - 52, s: 20 },
    { x: width - 26, y: height - 52, s: 20 },
  ];

  photoRects.forEach((rect, i) => {
    // Sudut luar foto
    spots.push({ x: rect.x - 6, y: rect.y + 18, s: 15 });
    spots.push({ x: rect.x + rect.w + 6, y: rect.y + rect.h - 18, s: 15 });
    if (i < photoRects.length - 1) {
      const gapY = rect.y + rect.h + STRIP_CONFIG.photoGap / 2;
      spots.push({ x: i % 2 === 0 ? 94 : width - 94, y: gapY, s: 14 });
    }
  });

  spots.forEach((pt, idx) => {
    ctx.globalAlpha = 0.88;
    ctx.fillStyle = colors[idx % colors.length];
    if (stickerKey === 'stars') {
      drawStar(ctx, pt.x, pt.y, pt.s, pt.s * 0.45, 5);
    } else if (stickerKey === 'hearts') {
      drawHeart(ctx, pt.x, pt.y - pt.s * 0.45, pt.s * 1.25);
    } else if (stickerKey === 'sparkles') {
      drawFourPointSparkle(ctx, pt.x, pt.y, pt.s * 1.05);
      ctx.beginPath();
      ctx.arc(pt.x + pt.s * 0.8, pt.y - pt.s * 0.7, pt.s * 0.18, 0, Math.PI * 2);
      ctx.fill();
    } else if (stickerKey === 'flowers') {
      drawFlower(ctx, pt.x, pt.y, pt.s * 0.95, '#fde047');
    } else if (stickerKey === 'ribbons') {
      drawCoquetteRibbon(ctx, pt.x, pt.y, pt.s * 0.95);
    }
  });

  ctx.restore();
}

function renderPhotostrip() {
  const canvas = els.photostripCanvas;
  const ctx = canvas.getContext('2d');
  const theme = TEMPLATES[state.template] || TEMPLATES.classic;
  const filterDef = FILTERS[state.filter] || FILTERS.normal;

  const { width, paddingX, topMargin, photoGap, footerHeight } = STRIP_CONFIG;
  const photoW = width - paddingX * 2;
  const photoH = Math.round((photoW * 3) / 4);
  const totalHeight =
    topMargin + photoH * state.shotCount + photoGap * (state.shotCount - 1) + footerHeight;

  if (canvas.width !== width || canvas.height !== totalHeight) {
    canvas.width = width;
    canvas.height = totalHeight;
  }

  // 1. Latar Belakang Frame
  if (theme.bgGradientEnd) {
    const grad = ctx.createLinearGradient(0, 0, 0, totalHeight);
    grad.addColorStop(0, theme.bg);
    grad.addColorStop(1, theme.bgGradientEnd);
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = theme.bg;
  }
  ctx.fillRect(0, 0, width, totalHeight);

  // 2. Ornamen Bawaan Tema
  drawTemplateDecorations(ctx, width, totalHeight, state.template, theme);

  // 3. Gambar Slot Foto
  const photoRects = [];
  for (let i = 0; i < state.shotCount; i += 1) {
    const x = paddingX;
    const y = topMargin + i * (photoH + photoGap);
    photoRects.push({ x, y, w: photoW, h: photoH });

    const radius = state.template === 'y2k' || state.template === 'comic' || state.template === 'cowboy' ? 6 : 12;

    // Bayangan hard-offset khusus tema Komik Pop
    if (state.template === 'comic') {
      ctx.save();
      drawRoundedRectPath(ctx, x + 7, y + 7, photoW + 4, photoH + 4, radius + 2);
      ctx.fillStyle = '#18181b';
      ctx.fill();
      ctx.restore();
    }

    // Bingkai luar foto
    ctx.save();
    drawSlotShapePath(ctx, x - 4, y - 4, photoW + 8, photoH + 8, i, state.shotCount, state.template);
    ctx.fillStyle = theme.photoBorder;
    ctx.fill();
    ctx.restore();

    // Clip area foto
    ctx.save();
    drawSlotShapePath(ctx, x, y, photoW, photoH, i, state.shotCount, state.template);
    ctx.clip();

    const shotCanvas = state.shots[i];
    if (shotCanvas) {
      drawImageCover(ctx, shotCanvas, x, y, photoW, photoH, {
        mirrored: state.isMirrored,
        filterCss: filterDef.css,
        filterKey: state.filter,
      });
    } else {
      // Placeholder estetik sebelum foto diambil
      ctx.fillStyle = theme.slotBg;
      ctx.fillRect(x, y, photoW, photoH);
      ctx.fillStyle = theme.subtext;
      ctx.globalAlpha = 0.45;
      ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`FRAME ${i + 1}`, x + photoW / 2, y + photoH / 2);
    }
    ctx.restore();
  }

  // 4. Stiker Kolase Bawaan Tema (overlap sudut foto seperti scrapbook) & Stiker Pilihan Pengguna
  drawTemplateForegroundStickers(ctx, width, totalHeight, state.template, photoRects);
  drawStickerDecorations(ctx, width, totalHeight, state.sticker, theme, photoRects);

  // 5. Teks Kustom & Tanggal Otomatis di Bagian Bawah Strip
  const footerStartY = topMargin + state.shotCount * photoH + (state.shotCount - 1) * photoGap;
  const captionText = (state.caption || '').trim() || 'SNAPSTRIP STUDIO';
  const dateText = formatDisplayDate(new Date());

  ctx.save();
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(paddingX + 40, footerStartY + 32);
  ctx.lineTo(width - paddingX - 40, footerStartY + 32);
  ctx.stroke();

  ctx.fillStyle = theme.text;
  ctx.font = theme.fontHeader;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(captionText.toUpperCase(), width / 2, footerStartY + 82, width - paddingX * 2);

  ctx.fillStyle = theme.subtext;
  ctx.font = theme.fontDate;
  ctx.fillText(dateText, width / 2, footerStartY + 128);
  ctx.restore();
}

// ============================================================================
// 10. UNDUH PNG, UNDUH BOOMERANG GIF, & CETAK PRINTER
// ============================================================================

function triggerFileDownload(blobOrUrl, filename) {
  const isBlob = blobOrUrl instanceof Blob;
  const url = isBlob ? URL.createObjectURL(blobOrUrl) : blobOrUrl;
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (isBlob) {
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }
}

function downloadPhotostripPng() {
  if (state.shots.length < state.shotCount) return;

  els.photostripCanvas.toBlob((blob) => {
    if (!blob) {
      showToast('Gagal mengekspor gambar PNG.');
      return;
    }
    const filename = `photobooth-${formatDateTimeStamp()}.png`;
    triggerFileDownload(blob, filename);
    showToast(`Mengunduh ${filename}`);
  }, 'image/png');
}

async function getGifWorkerUrl() {
  if (state.gifWorkerBlobUrl) return state.gifWorkerBlobUrl;
  const response = await fetch(GIF_WORKER_CDN);
  if (!response.ok) {
    throw new Error(`Gagal memuat worker gif.js (${response.status})`);
  }
  const workerCode = await response.text();
  const blob = new Blob([workerCode], { type: 'application/javascript' });
  state.gifWorkerBlobUrl = URL.createObjectURL(blob);
  return state.gifWorkerBlobUrl;
}

async function downloadBoomerangGif() {
  if (state.shots.length < state.shotCount) return;

  if (typeof window.GIF !== 'function') {
    showToast('Library gif.js belum termuat. Periksa koneksi internet Anda.');
    return;
  }

  els.downloadGifBtn.disabled = true;
  els.gifProgressBox.hidden = false;
  els.gifProgressBar.value = 0;
  els.gifProgressPercent.textContent = '0%';

  try {
    const workerScript = await getGifWorkerUrl();
    const gifWidth = 480;
    const gifHeight = 360;
    const filterDef = FILTERS[state.filter] || FILTERS.normal;
    const theme = TEMPLATES[state.template] || TEMPLATES.classic;

    const gif = new window.GIF({
      workers: 2,
      quality: 10,
      width: gifWidth,
      height: gifHeight,
      workerScript,
      repeat: 0,
    });

    // Susun urutan Boomerang: maju lalu mundur (contoh 4 foto -> 0,1,2,3,2,1)
    const indices = [];
    for (let i = 0; i < state.shots.length; i += 1) indices.push(i);
    for (let i = state.shots.length - 2; i >= 1; i -= 1) indices.push(i);

    const frameCanvas = document.createElement('canvas');
    frameCanvas.width = gifWidth;
    frameCanvas.height = gifHeight;
    const fCtx = frameCanvas.getContext('2d');

    const captionText = (state.caption || '').trim() || 'SNAPSTRIP';

    for (const idx of indices) {
      fCtx.fillStyle = theme.bg;
      fCtx.fillRect(0, 0, gifWidth, gifHeight);

      drawImageCover(fCtx, state.shots[idx], 12, 12, gifWidth - 24, gifHeight - 24, {
        mirrored: state.isMirrored,
        filterCss: filterDef.css,
        filterKey: state.filter,
      });

      // Badge kecil tema & teks di pojok bawah
      fCtx.save();
      fCtx.fillStyle = 'rgba(24, 24, 27, 0.72)';
      drawRoundedRectPath(fCtx, 22, gifHeight - 44, 210, 24, 8);
      fCtx.fill();
      fCtx.fillStyle = '#ffffff';
      fCtx.font = '700 11px "Space Mono", monospace';
      fCtx.textAlign = 'left';
      fCtx.textBaseline = 'middle';
      fCtx.fillText(captionText.slice(0, 22).toUpperCase(), 32, gifHeight - 32);
      fCtx.restore();

      gif.addFrame(fCtx, { copy: true, delay: 230 });
    }

    gif.on('progress', (p) => {
      const pct = Math.round(p * 100);
      els.gifProgressBar.value = pct;
      els.gifProgressPercent.textContent = `${pct}%`;
    });

    gif.on('finished', (blob) => {
      const filename = `photobooth-boomerang-${formatDateTimeStamp()}.gif`;
      triggerFileDownload(blob, filename);
      els.gifProgressBox.hidden = true;
      updateActionButtonsState();
      showToast('Boomerang GIF berhasil dibuat!');
    });

    gif.render();
  } catch (err) {
    console.error(err);
    els.gifProgressBox.hidden = true;
    updateActionButtonsState();
    showToast('Gagal membuat GIF Boomerang. Coba lagi saat online.');
  }
}

async function printImageSrc(srcUrl) {
  els.printStripImg.src = srcUrl;
  try {
    if (typeof els.printStripImg.decode === 'function') {
      await els.printStripImg.decode();
    }
  } catch (_) {
    // Abaikan jika decode melempar error, lanjutkan print
  }
  window.print();
}

function printCurrentPhotostrip() {
  if (state.shots.length < state.shotCount) return;
  const dataUrl = els.photostripCanvas.toDataURL('image/png');
  printImageSrc(dataUrl);
}

// ============================================================================
// 11. PENYIMPANAN GALERI INDEXEDDB & MODAL GALERI SAYA
// ============================================================================

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function dbGetAllStrips() {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).getAll();
    req.onsuccess = () => {
      const items = (req.result || []).toSorted((a, b) => b.createdAt - a.createdAt);
      resolve(items);
    };
    req.onerror = () => reject(req.error);
  });
}

async function dbAddStrip(record) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).add(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function dbDeleteStrip(id) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function updateGalleryBadgeCount() {
  try {
    const items = await dbGetAllStrips();
    els.galleryCountBadge.textContent = String(items.length);
  } catch (_) {
    els.galleryCountBadge.textContent = '0';
  }
}

async function saveCurrentStripToGallery() {
  if (state.shots.length < state.shotCount) return;

  els.saveGalleryBtn.disabled = true;
  try {
    const blob = await new Promise((resolve) =>
      els.photostripCanvas.toBlob(resolve, 'image/png')
    );
    if (!blob) throw new Error('Canvas blob kosong');

    const record = {
      id: `strip-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: Date.now(),
      caption: (state.caption || '').trim() || 'SNAPSTRIP STUDIO',
      dateText: formatDisplayDate(new Date()),
      shotCount: state.shotCount,
      templateName: (TEMPLATES[state.template] || TEMPLATES.classic).name,
      filterName: (FILTERS[state.filter] || FILTERS.normal).label,
      blob,
    };

    await dbAddStrip(record);
    await updateGalleryBadgeCount();
    showToast('Photostrip tersimpan ke Galeri Saya!');
  } catch (err) {
    console.error(err);
    showToast('Gagal menyimpan ke Galeri Saya.');
  } finally {
    updateActionButtonsState();
  }
}

function revokeGalleryUrls() {
  for (const url of state.galleryObjectUrls) {
    URL.revokeObjectURL(url);
  }
  state.galleryObjectUrls = [];
}

async function renderGalleryModal() {
  revokeGalleryUrls();

  let items = [];
  try {
    items = await dbGetAllStrips();
  } catch (err) {
    console.error(err);
  }

  els.galleryCountBadge.textContent = String(items.length);

  if (items.length === 0) {
    els.galleryEmptyState.hidden = false;
    els.galleryGrid.replaceChildren();
    return;
  }

  els.galleryEmptyState.hidden = true;

  const cards = items.map((item) => {
    const imgUrl = URL.createObjectURL(item.blob);
    state.galleryObjectUrls.push(imgUrl);

    const li = document.createElement('li');
    li.className =
      'flex flex-col rounded-2xl border border-zinc-200 bg-zinc-50/70 overflow-hidden shadow-sm';

    const previewWrap = document.createElement('div');
    previewWrap.className = 'bg-zinc-100 p-3 flex items-center justify-center h-64';

    const img = document.createElement('img');
    img.src = imgUrl;
    img.alt = `Photostrip ${item.caption} (${item.dateText})`;
    img.loading = 'lazy';
    img.className = 'max-h-full w-auto rounded shadow-md object-contain';
    previewWrap.appendChild(img);

    const body = document.createElement('div');
    body.className = 'p-3.5 flex-1 flex flex-col justify-between gap-3 bg-white';

    const meta = document.createElement('div');
    const titleEl = document.createElement('p');
    titleEl.className = 'text-sm font-bold text-zinc-900 truncate';
    titleEl.textContent = item.caption;

    const timeEl = document.createElement('p');
    timeEl.className = 'text-xs text-zinc-500 mt-0.5';
    timeEl.textContent = formatGalleryTimestamp(item.createdAt);

    const tagEl = document.createElement('p');
    tagEl.className = 'text-[11px] font-medium text-zinc-500 mt-1';
    tagEl.textContent = `${item.shotCount} Foto • ${item.templateName}`;

    meta.append(titleEl, timeEl, tagEl);

    const btnRow = document.createElement('div');
    btnRow.className = 'grid grid-cols-3 gap-1.5';

    const dlBtn = document.createElement('button');
    dlBtn.type = 'button';
    dlBtn.dataset.action = 'download';
    dlBtn.dataset.id = item.id;
    dlBtn.className =
      'px-2 py-1.5 rounded-lg text-xs font-semibold bg-rose-500 hover:bg-rose-600 text-white transition-colors';
    dlBtn.textContent = 'Unduh';

    const printBtn = document.createElement('button');
    printBtn.type = 'button';
    printBtn.dataset.action = 'print';
    printBtn.dataset.id = item.id;
    printBtn.className =
      'px-2 py-1.5 rounded-lg text-xs font-semibold border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-800 transition-colors';
    printBtn.textContent = 'Cetak';

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.dataset.action = 'delete';
    delBtn.dataset.id = item.id;
    delBtn.className =
      'px-2 py-1.5 rounded-lg text-xs font-semibold border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors';
    delBtn.textContent = 'Hapus';

    btnRow.append(dlBtn, printBtn, delBtn);
    body.append(meta, btnRow);
    li.append(previewWrap, body);
    return li;
  });

  els.galleryGrid.replaceChildren(...cards);
}

async function handleGalleryAction(event) {
  const btn = event.target.closest('button[data-action]');
  if (!btn) return;

  const { action, id } = btn.dataset;
  const items = await dbGetAllStrips();
  const target = items.find((item) => item.id === id);

  if (action === 'delete') {
    await dbDeleteStrip(id);
    await renderGalleryModal();
    showToast('Photostrip dihapus dari Galeri.');
    return;
  }

  if (!target) return;

  if (action === 'download') {
    const stamp = formatDateTimeStamp(new Date(target.createdAt));
    triggerFileDownload(target.blob, `photobooth-${stamp}.png`);
    showToast('Mengunduh foto dari Galeri…');
  } else if (action === 'print') {
    const url = URL.createObjectURL(target.blob);
    els.galleryDialog.close();
    await printImageSrc(url);
    setTimeout(() => URL.revokeObjectURL(url), 15000);
  }
}

// ============================================================================
// 12. EVENT LISTENERS & INISIALISASI
// ============================================================================

function selectSegmentedChip(container, attrName, activeValue) {
  const buttons = container.querySelectorAll('button');
  for (const btn of buttons) {
    const isSelected = btn.dataset[attrName] === activeValue;
    btn.classList.toggle('is-selected', isSelected);
    btn.setAttribute('aria-pressed', String(isSelected));
  }
}

function bindEvents() {
  // Retry camera
  els.retryCameraBtn.addEventListener('click', startCamera);

  // Switch camera depan / belakang
  els.switchCameraBtn.addEventListener('click', () => {
    state.facingMode = state.facingMode === 'user' ? 'environment' : 'user';
    // Otomatis sesuaikan mirror: depan = mirror ON, belakang = mirror OFF
    state.isMirrored = state.facingMode === 'user';
    applyMirrorState();
    startCamera();
  });

  // Toggle Mirror
  els.mirrorToggleBtn.addEventListener('click', () => {
    state.isMirrored = !state.isMirrored;
    applyMirrorState();
  });

  // Toggle Suara Shutter
  els.soundToggleBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    els.soundToggleBtn.setAttribute('aria-pressed', String(state.soundEnabled));
    els.soundToggleBtn.setAttribute(
      'aria-label',
      state.soundEnabled ? 'Efek suara shutter aktif' : 'Efek suara shutter nonaktif'
    );
    els.soundLabel.textContent = state.soundEnabled ? 'Suara' : 'Senyap';
    els.soundWavePath.style.opacity = state.soundEnabled ? '1' : '0.2';
  });

  // Pilih 3 atau 4 Foto
  for (const btn of els.shotCountBtns) {
    btn.addEventListener('click', () => {
      if (state.isSessionRunning) return;
      const count = Number(btn.dataset.shotCount);
      if (count === state.shotCount) return;

      state.shotCount = count;
      state.shots = [];

      for (const item of els.shotCountBtns) {
        const active = Number(item.dataset.shotCount) === count;
        item.setAttribute('aria-pressed', String(active));
        item.classList.toggle('bg-white', active);
        item.classList.toggle('text-zinc-900', active);
        item.classList.toggle('shadow-sm', active);
        item.classList.toggle('text-zinc-600', !active);
      }

      els.startBtnLabel.textContent = `Mulai Sesi Foto (${count}x)`;
      renderShotThumbnails();
      renderPhotostrip();
      updateActionButtonsState();
    });
  }

  // Mulai & Ulangi Sesi
  els.startSessionBtn.addEventListener('click', startPhotoSession);
  els.retakeSessionBtn.addEventListener('click', () => {
    resetSession();
    showToast('Sesi direset. Siap memotret ulang!');
  });

  // Pilih Filter Warna
  els.filterOptions.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-filter]');
    if (!btn) return;
    state.filter = btn.dataset.filter;
    selectSegmentedChip(els.filterOptions, 'filter', state.filter);
    applyLiveVideoFilter();
    renderShotThumbnails();
    renderPhotostrip();
  });

  // Pilih Tema Frame
  els.templateOptions.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-template]');
    if (!btn) return;
    state.template = btn.dataset.template;
    selectSegmentedChip(els.templateOptions, 'template', state.template);
    renderPhotostrip();
  });

  // Pilih Dekorasi / Stiker
  els.stickerOptions.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-sticker]');
    if (!btn) return;
    state.sticker = btn.dataset.sticker;
    selectSegmentedChip(els.stickerOptions, 'sticker', state.sticker);
    renderPhotostrip();
  });

  // Input Teks Kustom
  els.stripCaptionInput.addEventListener('input', (event) => {
    state.caption = event.target.value;
    renderPhotostrip();
  });

  // Aksi Simpan, Unduh PNG, Unduh GIF, Cetak
  els.saveGalleryBtn.addEventListener('click', saveCurrentStripToGallery);
  els.downloadPngBtn.addEventListener('click', downloadPhotostripPng);
  els.downloadGifBtn.addEventListener('click', downloadBoomerangGif);
  els.printStripBtn.addEventListener('click', printCurrentPhotostrip);

  // Modal Galeri Saya (<dialog>)
  els.openGalleryBtn.addEventListener('click', async () => {
    await renderGalleryModal();
    els.galleryDialog.showModal();
  });

  els.closeGalleryBtn.addEventListener('click', () => {
    els.galleryDialog.close();
  });

  els.galleryDialog.addEventListener('close', () => {
    revokeGalleryUrls();
  });

  els.galleryGrid.addEventListener('click', handleGalleryAction);

  // Fallback light-dismiss dialog untuk browser tanpa closedby="any" (contoh: Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const isOutsideDialog = (e) => {
      const r = els.galleryDialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    els.galleryDialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutsideDialog(e);
    });
    els.galleryDialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutsideDialog(e)) {
        els.galleryDialog.close();
      }
    });
  }

  // PWA Install Prompt
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    state.deferredInstallPrompt = event;
    els.installPwaBtn.hidden = false;
  });

  els.installPwaBtn.addEventListener('click', async () => {
    if (!state.deferredInstallPrompt) return;
    state.deferredInstallPrompt.prompt();
    const { outcome } = await state.deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') {
      els.installPwaBtn.hidden = true;
    }
    state.deferredInstallPrompt = null;
  });

  window.addEventListener('appinstalled', () => {
    els.installPwaBtn.hidden = true;
    showToast('SnapStrip berhasil di-install ke perangkat Anda!');
  });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js').catch((err) => {
        console.warn('Registrasi Service Worker gagal:', err);
      });
    });
  }
}

function init() {
  els.autoDatePreview.textContent = formatDisplayDate(new Date());
  applyMirrorState();
  applyLiveVideoFilter();
  renderShotThumbnails();
  renderPhotostrip();
  updateActionButtonsState();
  updateGalleryBadgeCount();
  bindEvents();
  registerServiceWorker();
  startCamera();
}

init();
