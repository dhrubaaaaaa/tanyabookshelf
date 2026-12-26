(() => {
  'use strict';

  const SHELF_KEY = 'tanya_meghna_shelf_edits_v1';
  const LEGACY_SHELF_KEY = 'tanya_meghna_shelf_v10';
  const PROGRESS_KEY = 'tanya_meghna_progress_v1';
  const NOTES_KEY = 'tanya_meghna_annotations_v1';
  const THEME_KEY = 'tanya_meghna_theme_v1';
  const VOICE_PREF_KEY = 'tanya_meghna_voice_v1';
  const ORDER_KEY = 'tanya_meghna_orders_v2';
  const PUSH_CONFIG_KEY = 'tanya_meghna_push_v1';

  try {
    ['tanya_meghna_shelf_v9', 'tanya_meghna_shelf_v8', 'tanya_meghna_shelf_v7', 'tanya_meghna_shelf_v6', 'tanya_meghna_shelf_v5', 'tanya_meghna_shelf_v4', 'tanya_meghna_shelf_v3', 'tanya_meghna_shelf_v2', 'tanya_meghna_orders_v1', 'tanya_meghna_wa_v1'].forEach((k) => localStorage.removeItem(k));
  } catch (_) { /* ignore */ }

  const P = 1400;
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_FINE_POINTER = window.matchMedia('(pointer: fine)').matches;
  const IS_SAFARI = /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
  if (IS_SAFARI) document.documentElement.classList.add('is-safari');
  const $ = (id) => document.getElementById(id);

  const els = {
    introVeil: $('introVeil'),
    stage: $('stage'),
    shelfWrap: $('shelfWrap'),
    openRing: $('openRing'),
    soundscapeBadge: $('soundscapeBadge'),
    capTitleWrap: $('capTitleWrap'),
    capSubWrap: $('capSubWrap'),
    capMetaWrap: $('capMetaWrap'),
    btnPrev: $('btnPrev'),
    btnNext: $('btnNext'),
    btnHome: $('btnHome'),
    navIndex: $('navIndex'),
    navAdd: $('navAdd'),
    navTheme: $('navTheme'),
    navFullscreen: $('navFullscreen'),
    navMenu: $('navMenu'),
    cursor: $('cursor'),
    // View page
    viewPage: $('viewPage'),
    btnCloseView: $('btnCloseView'),
    btnViewFullscreen: $('btnViewFullscreen'),
    btnOpenBookFromView: $('btnOpenBookFromView'),
    btnFlipViewCover: $('btnFlipViewCover'),
    viewBookCard: $('viewBookCard'),
    vFrontImg: $('vFrontImg'),
    vBackImg: $('vBackImg'),
    vSpineFace: $('vSpineFace'),
    vSpineImg: $('vSpineImg'),
    vViewFore: $('vViewFore'),
    vAuthor: $('vAuthor'),
    vTitle: $('vTitle'),
    vMeta: $('vMeta'),
    vSynopsis: $('vSynopsis'),
    vProgressBox: $('vProgressBox'),
    vProgressLabel: $('vProgressLabel'),
    vProgressSub: $('vProgressSub'),
    vProgressFill: $('vProgressFill'),
    btnStartRead: $('btnStartRead'),
    btnStartSoundscape: $('btnStartSoundscape'),
    btnRestartRead: $('btnRestartRead'),
    // Burn portal
    burnPortal: $('burnPortal'),
    burnCutCircle: $('burnCutCircle'),
    burnRimCircle: $('burnRimCircle'),
    // Reader
    reader: $('reader'),
    readerTop: $('readerTop'),
    readerStage: $('readerStage'),
    bookBoard: $('bookBoard'),
    stackLeft: $('stackLeft'),
    stackRight: $('stackRight'),
    bookSpread: $('bookSpread'),
    pageLeft: $('pageLeft'),
    pageRight: $('pageRight'),
    leftBody: $('leftBody'),
    rightBody: $('rightBody'),
    leftAuthorHdr: $('leftAuthorHdr'),
    leftNumHdr: $('leftNumHdr'),
    rightChapHdr: $('rightChapHdr'),
    rightNumHdr: $('rightNumHdr'),
    flipPair: $('flipPair'),
    rBack: $('rBack'),
    rChapters: $('rChapters'),
    rNotes: $('rNotes'),
    rBookLbl: $('rBookLbl'),
    rChapLbl: $('rChapLbl'),
    rMagToggle: $('rMagToggle'),
    rVoiceToggle: $('rVoiceToggle'),
    rSoundToggle: $('rSoundToggle'),
    rThemeToggle: $('rThemeToggle'),
    rFontDec: $('rFontDec'),
    rFontInc: $('rFontInc'),
    rBookmark: $('rBookmark'),
    rShortcuts: $('rShortcuts'),
    rFullscreen: $('rFullscreen'),
    shortcutModal: $('shortcutModal'),
    scClose: $('scClose'),
    rPrevPage: $('rPrevPage'),
    rNextPage: $('rNextPage'),
    rRange: $('rRange'),
    rPageCounter: $('rPageCounter'),
    // Magnifier & annotations
    magLoupe: $('magLoupe'),
    magViewport: $('magViewport'),
    magZoomTag: $('magZoomTag'),
    selBar: $('selBar'),
    actUnderline: $('actUnderline'),
    actHighlight: $('actHighlight'),
    actAddNote: $('actAddNote'),
    actSpeakFrom: $('actSpeakFrom'),
    hlSwatches: $('hlSwatches'),
    ulSwatches: $('ulSwatches'),
    noteModal: $('noteModal'),
    noteExcerpt: $('noteExcerpt'),
    noteInput: $('noteInput'),
    noteCancel: $('noteCancel'),
    noteSave: $('noteSave'),
    // Voice popover
    voicePop: $('voicePop'),
    vClosePop: $('vClosePop'),
    vPlayBtn: $('vPlayBtn'),
    vStopBtn: $('vStopBtn'),
    vVoiceProfile: $('vVoiceProfile'),
    vSpeed: $('vSpeed'),
    vSpeedVal: $('vSpeedVal'),
    vElevenKey: $('vElevenKey'),
    // Drawers
    drawerBackdrop: $('drawerBackdrop'),
    drawerChapters: $('drawerChapters'),
    drawerAnnotations: $('drawerAnnotations'),
    drawerIndex: $('drawerIndex'),
    drawerOrder: $('drawerOrder'),
    drawerMenu: $('drawerMenu'),
    chaptersList: $('chaptersList'),
    annotationsList: $('annotationsList'),
    indexSearch: $('indexSearch'),
    indexList: $('indexList'),
    pushStatusTag: $('pushStatusTag'),
    btnEditPushConfig: $('btnEditPushConfig'),
    pushSetupForm: $('pushSetupForm'),
    pushTopicInput: $('pushTopicInput'),
    pushServerInput: $('pushServerInput'),
    btnTestPushConfig: $('btnTestPushConfig'),
    orderForm: $('orderForm'),
    ordersList: $('ordersList'),
    menuOrderBook: $('menuOrderBook'),
    btnExport: $('btnExport'),
    btnImportTrigger: $('btnImportTrigger'),
    importInput: $('importInput'),
    menuExport: $('menuExport'),
    menuImport: $('menuImport'),
    menuReset: $('menuReset'),
    soundscapeLoader: $('soundscapeLoader'),
    ssLoaderTitle: $('ssLoaderTitle'),
    ssLoaderSub: $('ssLoaderSub'),
    ssLoaderFill: $('ssLoaderFill'),
    statusToast: $('statusToast')
  };

  /* ---------------- Core State ---------------- */
  const HL_COLORS = {
    orange: 'rgba(255, 118, 0, 0.44)',
    green: 'rgba(57, 255, 20, 0.36)',
    pink: 'rgba(255, 46, 147, 0.38)',
    blue: 'rgba(0, 194, 255, 0.38)',
    red: 'rgba(238, 27, 62, 0.34)'
  };
  const UL_COLORS = {
    black: 'var(--ul-black, #141414)',
    orange: '#FF7600',
    green: '#22E012',
    pink: '#FF2E93',
    blue: '#00B4FF',
    red: '#EE1B3E'
  };

  let defaultBooks = [];
  let books = [];
  let progressMap = loadJSON(PROGRESS_KEY, {});
  let annotations = loadJSON(NOTES_KEY, {});
  let orders = loadJSON(ORDER_KEY, []);
  let pushConfig = loadJSON(PUSH_CONFIG_KEY, { configured: true, topic: 'tanya-meghna-dhru-8419', serverUrl: 'https://ntfy.sh' });
  let voicePrefs = loadJSON(VOICE_PREF_KEY, { profile: 'female-young', speed: 1.0, elevenKey: '', hlColor: 'orange', ulColor: 'black' });
  let speechRunId = 0;

  let bookNodes = [];
  let s = (books.length - 1) / 2;
  let T = s;
  let hoveredIdx = null;
  let lastHoverSoundIdx = -1;
  let pinnedIdx = null;
  let openVals = books.map(() => 0);
  let liftVals = books.map(() => 0);
  let activeCaptionIdx = -1;

  let viewOpen = false;
  let viewBookIdx = -1;
  let readerOpen = false;
  let readerBookIdx = -1;
  let bookData = null;
  const bookDataCache = new Map();
  let currentPage = 0;
  let flipping = false;
  let readerFontSize = 17;
  let soundEnabled = true;
  let soundscapeIndex = { books: {} };
  let soundScapeExp = null;
  let soundscapeLoading = false;
  let magEnabled = false;
  let selectingText = false;

  // Cursor & tilt
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let cx = mx;
  let cyPos = my;
  let cursorVisible = false;
  let tiltX = 0;
  let tiltY = 0;

  // Drag / wheel
  let dragging = false;
  let dragStartX = 0;
  let dragStartT = 0;
  let dragMoved = false;
  let wheelSnapTimer = null;

  let geom = { W: 1440, H: 400, cyPx: 360, wsBase: 68, d: 210, gap: 14, U: 520, XS: [] };
  let activeDrawer = null;
  let toastTimer = null;
  let pendingSelection = null;

  /* ---------------- Realistic Foley Book Audio Engine ---------------- */
  let audioCtx = null;
  let masterOut = null;
  let lastHoverSfxAt = 0;

  function ensureAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && !masterOut) {
      const comp = audioCtx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 4;
      comp.attack.value = 0.004;
      comp.release.value = 0.14;
      const gain = audioCtx.createGain();
      gain.gain.value = 0.92;
      comp.connect(gain).connect(audioCtx.destination);
      masterOut = comp;
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => { });
    }
    return audioCtx;
  }

  function hasSoundscape(bookId) {
    return Boolean(bookId && soundscapeIndex?.books && soundscapeIndex.books[bookId]);
  }

  function getSoundscapeManifestUrl(bookId) {
    return hasSoundscape(bookId) ? soundscapeIndex.books[bookId] : '';
  }

  async function loadSoundscapeIndex() {
    try {
      const res = await fetch('./soundscapes/index.json');
      if (!res.ok) return;
      const data = await res.json();
      if (data && typeof data.books === 'object') soundscapeIndex = data;
    } catch (_) {
      soundscapeIndex = { books: {} };
    }
  }

  function setSoundscapeLoader(visible, { title, sub, progress } = {}) {
    if (!els.soundscapeLoader) return;
    if (typeof title === 'string' && els.ssLoaderTitle) els.ssLoaderTitle.textContent = title;
    if (typeof sub === 'string' && els.ssLoaderSub) els.ssLoaderSub.textContent = sub;
    if (typeof progress === 'number' && els.ssLoaderFill) {
      els.ssLoaderFill.style.width = `${Math.max(4, Math.min(100, Math.round(progress * 100)))}%`;
    }
    els.soundscapeLoader.classList.toggle('is-open', Boolean(visible));
    els.soundscapeLoader.setAttribute('aria-hidden', visible ? 'false' : 'true');
  }

  function syncReaderSoundscapeButton(bookId = books[readerBookIdx]?.id) {
    if (!els.rSoundToggle) return;
    const available = hasSoundscape(bookId);
    els.rSoundToggle.hidden = !available;
    const active = Boolean(soundScapeExp && !soundScapeExp.destroyed);
    els.rSoundToggle.classList.toggle('active', active);
    els.rSoundToggle.classList.toggle('is-loading', soundscapeLoading);
    els.rSoundToggle.setAttribute('aria-pressed', active ? 'true' : 'false');
    els.rSoundToggle.title = soundscapeLoading
      ? 'Loading soundscape…'
      : (active ? 'Turn off Background Soundscape (M)' : 'Enable Background Soundscape (M)');
  }

  function destroySoundscape(fadeMs = 320) {
    const inst = soundScapeExp;
    soundScapeExp = null;
    soundscapeLoading = false;
    if (inst) inst.destroy(fadeMs);
    syncReaderSoundscapeButton();
  }

  async function initSoundscapeSingleton(book, leftIdx, rightIdx, leftPage, rightPage) {
    const manifestUrl = getSoundscapeManifestUrl(book?.id);
    if (!manifestUrl || typeof window.SoundScapeExp !== 'function') {
      throw new Error('Soundscape is unavailable for this book.');
    }
    destroySoundscape(0);
    soundscapeLoading = true;
    syncReaderSoundscapeButton(book.id);

    setSoundscapeLoader(true, {
      title: book.title || 'Soundscape',
      sub: 'Loading soundscape…',
      progress: 0.06
    });

    const exp = new window.SoundScapeExp({
      manifestUrl,
      getAudioContext: ensureAudio,
      ducked: speaking && !speechPaused,
      onStateChange: (ev) => {
        if (exp !== soundScapeExp) return;
        if (ev.status === 'playing' && readerOpen && !soundscapeLoading) {
          showToast(ev.label ? `Soundscape · ${ev.label}` : 'Soundscape playing');
        } else if (ev.status === 'error') {
          showToast(ev.message || 'Could not load scene audio');
        }
      }
    });
    soundScapeExp = exp;

    try {
      const started = await exp.init({
        leftIdx,
        rightIdx,
        leftPage,
        rightPage,
        onProgress: ({ progress, label, stage }) => {
          if (exp !== soundScapeExp) return;
          setSoundscapeLoader(true, {
            title: book.title || 'Soundscape',
            sub: stage === 'manifest' ? 'Loading soundscape…' : `Preparing ${label}…`,
            progress
          });
        }
      });
      if (exp !== soundScapeExp) return null;
      soundscapeLoading = false;
      setSoundscapeLoader(false);
      syncReaderSoundscapeButton(book.id);
      return started;
    } catch (err) {
      if (exp === soundScapeExp) destroySoundscape(0);
      setSoundscapeLoader(false);
      throw err;
    }
  }

  function withAudio(fn) {
    const ctx = ensureAudio();
    if (!ctx) return;
    if (ctx.state === 'running') {
      fn(ctx, masterOut);
    } else {
      ctx.resume().then(() => {
        if (soundEnabled && ctx.state === 'running') fn(ctx, masterOut);
      }).catch(() => { });
    }
  }

  function createPinkNoiseBuffer(ctx, durationSec) {
    const len = Math.max(128, Math.floor(ctx.sampleRate * durationSec));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const out = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    let peak = 0.001;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.96900 * b2 + w * 0.1538520;
      b3 = 0.86650 * b3 + w * 0.3104856;
      b4 = 0.55000 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.0168980;
      const sample = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362;
      b6 = w * 0.115926;
      out[i] = sample;
      const abs = Math.abs(sample);
      if (abs > peak) peak = abs;
    }
    const norm = 0.9 / peak;
    for (let i = 0; i < len; i++) out[i] *= norm;
    return buf;
  }

  function playHardcoverHoverSound() {
    const tMs = performance.now();
    if (tMs - lastHoverSfxAt < 75) return;
    lastHoverSfxAt = tMs;
    withAudio((ctx, dest) => {
      const now = ctx.currentTime;

      // Short subtle matte cardboard brush (~55ms)
      const src = ctx.createBufferSource();
      src.buffer = createPinkNoiseBuffer(ctx, 0.065);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(760, now);
      bp.frequency.exponentialRampToValueAtTime(480, now + 0.055);
      bp.Q.value = 1.4;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.001, now);
      ng.gain.linearRampToValueAtTime(0.28, now + 0.008);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      src.connect(bp).connect(ng).connect(dest);
      src.start(now);
    });
  }

  function playBookSelectSound() {
    withAudio((ctx, dest) => {
      const now = ctx.currentTime;

      // Simple short matte book cover knock (~65ms)
      const tap = ctx.createOscillator();
      tap.type = 'sine';
      tap.frequency.setValueAtTime(118, now);
      tap.frequency.exponentialRampToValueAtTime(48, now + 0.06);
      const tg = ctx.createGain();
      tg.gain.setValueAtTime(0.32, now);
      tg.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      tap.connect(tg).connect(dest);
      tap.start(now);
      tap.stop(now + 0.07);

      const board = ctx.createBufferSource();
      board.buffer = createPinkNoiseBuffer(ctx, 0.07);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(860, now);
      bp.Q.value = 1.3;
      const bg = ctx.createGain();
      bg.gain.setValueAtTime(0.001, now);
      bg.gain.linearRampToValueAtTime(0.3, now + 0.008);
      bg.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      board.connect(bp).connect(bg).connect(dest);
      board.start(now);
    });
  }

  function playBookEdgeRiffleSound() {
    withAudio((ctx, dest) => {
      const now = ctx.currentTime;
      const ticks = 9;
      for (let i = 0; i < ticks; i++) {
        const t = now + i * 0.028;
        const src = ctx.createBufferSource();
        src.buffer = createPinkNoiseBuffer(ctx, 0.05);
        const hp = ctx.createBiquadFilter();
        hp.type = 'bandpass';
        hp.frequency.setValueAtTime(1450 + i * 115, t);
        hp.Q.value = 1.8;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.26 * (1 - i / (ticks + 3)), t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.042);
        src.connect(hp).connect(g).connect(dest);
        src.start(t);
      }
    });
  }

  function playSlowPageFlipSound(durationSec = 0.38, skipPeel = false) {
    withAudio((ctx, dest) => {
      const now = ctx.currentTime;
      const dur = Math.max(0.28, Math.min(0.46, durationSec * 0.44));

      // Quiet, cozy whispered finger lift (~75ms)
      if (!skipPeel) {
        const peel = ctx.createBufferSource();
        peel.buffer = createPinkNoiseBuffer(ctx, 0.085);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(760, now);
        bp.Q.value = 0.65;
        const pg = ctx.createGain();
        pg.gain.setValueAtTime(0.001, now);
        pg.gain.linearRampToValueAtTime(0.055, now + 0.02);
        pg.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        peel.connect(bp).connect(pg).connect(dest);
        peel.start(now);
      }

      // Soft, short hushed paper-whisper glide (~280ms)
      const sweepStart = skipPeel ? now : now + 0.03;
      const sweepLen = Math.max(0.18, dur - 0.09);
      const sweep = ctx.createBufferSource();
      sweep.buffer = createPinkNoiseBuffer(ctx, sweepLen + 0.04);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(290, sweepStart);
      bp.frequency.exponentialRampToValueAtTime(640, sweepStart + sweepLen * 0.42);
      bp.frequency.exponentialRampToValueAtTime(240, sweepStart + sweepLen);
      bp.Q.value = 0.6;
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.001, sweepStart);
      sg.gain.linearRampToValueAtTime(0.16, sweepStart + sweepLen * 0.35);
      sg.gain.exponentialRampToValueAtTime(0.001, sweepStart + sweepLen);
      sweep.connect(bp).connect(sg).connect(dest);
      sweep.start(sweepStart);

      // Whispered warm air breath
      const silk = ctx.createBufferSource();
      silk.buffer = createPinkNoiseBuffer(ctx, sweepLen + 0.04);
      const lpAir = ctx.createBiquadFilter();
      lpAir.type = 'lowpass';
      lpAir.frequency.setValueAtTime(520, sweepStart);
      lpAir.frequency.exponentialRampToValueAtTime(320, sweepStart + sweepLen);
      const shg = ctx.createGain();
      shg.gain.setValueAtTime(0.001, sweepStart);
      shg.gain.linearRampToValueAtTime(0.075, sweepStart + sweepLen * 0.4);
      shg.gain.exponentialRampToValueAtTime(0.001, sweepStart + sweepLen);
      silk.connect(lpAir).connect(shg).connect(dest);
      silk.start(sweepStart);

      // Delicate feather settle
      const settleAt = now + dur - 0.085;
      const settle = ctx.createBufferSource();
      settle.buffer = createPinkNoiseBuffer(ctx, 0.09);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(240, settleAt);
      const stg = ctx.createGain();
      stg.gain.setValueAtTime(0.001, settleAt);
      stg.gain.linearRampToValueAtTime(0.085, settleAt + 0.02);
      stg.gain.exponentialRampToValueAtTime(0.001, settleAt + 0.085);
      settle.connect(lp).connect(stg).connect(dest);
      settle.start(settleAt);
    });
  }

  let introMelodyPlayed = false;

  function triggerFeltPianoNote(ctx, dest, freq, when, dur, vel) {
    // True piano acoustic envelope: brisk hammer onset -> singing harmonic sustain -> warm felt tail
    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, when);
    noteGain.gain.linearRampToValueAtTime(vel * 0.42, when + 0.011);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.21, when + Math.min(0.42, dur * 0.24));
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.08, when + Math.min(1.6, dur * 0.65));
    noteGain.gain.exponentialRampToValueAtTime(0.0001, when + dur);

    // Cascaded 24dB felt-hammer lowpass sweep (crisp attack blooms quickly into velvety warmth)
    const lp1 = ctx.createBiquadFilter();
    lp1.type = 'lowpass';
    const peakCut = Math.min(4400, freq * (4.8 + vel * 3.4));
    const tailCut = Math.max(320, freq * 1.45);
    lp1.frequency.setValueAtTime(peakCut, when);
    lp1.frequency.exponentialRampToValueAtTime(tailCut, when + Math.min(0.95, dur * 0.48));
    lp1.Q.value = 0.8;

    const lp2 = ctx.createBiquadFilter();
    lp2.type = 'lowpass';
    lp2.frequency.setValueAtTime(peakCut * 1.15, when);
    lp2.frequency.exponentialRampToValueAtTime(tailCut * 1.25, when + Math.min(1.2, dur * 0.58));
    lp2.Q.value = 0.65;

    // 3 unison chorus strings (slight micro-detune creates authentic grand-piano shimmer)
    const oscA = ctx.createOscillator();
    oscA.type = 'sine';
    oscA.frequency.setValueAtTime(freq, when);

    const oscB = ctx.createOscillator();
    oscB.type = 'triangle';
    oscB.frequency.setValueAtTime(freq * 0.9985, when);
    const gB = ctx.createGain();
    gB.gain.value = 0.28;

    const oscC = ctx.createOscillator();
    oscC.type = 'sine';
    oscC.frequency.setValueAtTime(freq * 1.0016, when);
    const gC = ctx.createGain();
    gC.gain.value = 0.34;

    // Piano overtones (2nd + 3rd harmonic decaying faster than fundamental)
    const oscH2 = ctx.createOscillator();
    oscH2.type = 'sine';
    oscH2.frequency.setValueAtTime(freq * 2.001, when);
    const gH2 = ctx.createGain();
    gH2.gain.setValueAtTime(0.32 * vel, when);
    gH2.gain.exponentialRampToValueAtTime(0.015, when + Math.min(0.65, dur * 0.42));

    const oscH3 = ctx.createOscillator();
    oscH3.type = 'sine';
    oscH3.frequency.setValueAtTime(freq * 3.003, when);
    const gH3 = ctx.createGain();
    gH3.gain.setValueAtTime(0.14 * vel, when);
    gH3.gain.exponentialRampToValueAtTime(0.001, when + 0.26);

    oscA.connect(lp1);
    oscB.connect(gB).connect(lp1);
    oscC.connect(gC).connect(lp1);
    oscH2.connect(gH2).connect(lp1);
    oscH3.connect(gH3).connect(lp1);
    lp1.connect(lp2).connect(noteGain).connect(dest);

    // Real soft felt-hammer & wooden keybed knock
    const hammer = ctx.createBufferSource();
    hammer.buffer = createPinkNoiseBuffer(ctx, 0.025);
    const hBp = ctx.createBiquadFilter();
    hBp.type = 'bandpass';
    hBp.frequency.setValueAtTime(Math.min(1800, 420 + freq * 1.2), when);
    hBp.Q.value = 1.1;
    const hG = ctx.createGain();
    hG.gain.setValueAtTime(vel * 0.09, when);
    hG.gain.exponentialRampToValueAtTime(0.0001, when + 0.022);
    hammer.connect(hBp).connect(hG).connect(dest);

    [oscA, oscB, oscC, oscH2, oscH3].forEach((o) => {
      o.start(when);
      o.stop(when + dur + 0.06);
    });
    hammer.start(when);
  }

  function playIntroPianoMelody() {
    if (introMelodyPlayed || !soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;

    const scheduleNotes = () => {
      if (introMelodyPlayed || !soundEnabled || ctx.state !== 'running') return;
      introMelodyPlayed = true;
      const now = ctx.currentTime + 0.04;

      // Sustain-pedal dark cathedral hall echo
      const dry = ctx.createGain();
      dry.gain.value = 0.94;
      dry.connect(masterOut);

      const dly1 = ctx.createDelay(1.0);
      dly1.delayTime.value = 0.25;
      const dly2 = ctx.createDelay(1.0);
      dly2.delayTime.value = 0.41;
      const dly3 = ctx.createDelay(1.0);
      dly3.delayTime.value = 0.63;
      const fb = ctx.createGain();
      fb.gain.value = 0.36;
      const roomLp = ctx.createBiquadFilter();
      roomLp.type = 'lowpass';
      roomLp.frequency.value = 1180;
      const wet = ctx.createGain();
      wet.gain.value = 0.36;

      dry.connect(dly1);
      dly1.connect(roomLp);
      roomLp.connect(dly2);
      dly2.connect(dly3);
      dly3.connect(fb);
      fb.connect(dly1);
      roomLp.connect(wet);
      wet.connect(masterOut);

      // Tender romantic Bb-minor -> GbMaj7 -> F7 -> Bbm Chopin-esque piano nocturne (~5.5s rubato)
      const notes = [
        // Measure 1 (Bb minor warmth)
        [116.54, 0.00, 3.1, 0.66], // Bb2 deep bass
        [174.61, 0.20, 2.5, 0.44], // F3
        [277.18, 0.40, 2.3, 0.48], // Db4
        [349.23, 0.62, 1.9, 0.54], // F4 singing pickup
        [369.99, 1.02, 1.5, 0.50], // Gb4 tender sigh
        [466.16, 1.38, 1.9, 0.58], // Bb4
        // Measure 2 (GbMaj7 longing apex)
        [92.50, 1.82, 3.3, 0.64], // Gb2 rich bass
        [138.59, 2.00, 2.6, 0.42], // Db3
        [233.08, 2.20, 2.3, 0.46], // Bb3
        [698.46, 2.32, 2.2, 0.62], // F5 aching high melody
        [622.25, 2.86, 1.6, 0.54], // Eb5
        [554.37, 3.32, 1.5, 0.52], // Db5
        // Measure 3 (Eb minor 7 -> F7 longing resolve)
        [155.56, 3.74, 2.6, 0.56], // Eb3
        [233.08, 3.92, 2.2, 0.42], // Bb3
        [523.25, 4.08, 1.7, 0.50], // C5
        [466.16, 4.54, 1.5, 0.46], // Bb4
        // Closing Bb minor tender sigh
        [116.54, 4.96, 3.4, 0.58], // Bb2
        [174.61, 5.14, 3.0, 0.38], // F3
        [277.18, 5.32, 2.8, 0.42], // Db4
        [415.30, 5.48, 2.4, 0.42], // Ab4 -> natural lingering warmth
        [349.23, 5.88, 2.8, 0.44], // F4 resting resolution
      ];

      notes.forEach(([f, t, d, v]) => triggerFeltPianoNote(ctx, dry, f, now + t, d, v));
    };

    if (ctx.state === 'running') {
      scheduleNotes();
    } else {
      const playOnIntroGesture = () => {
        if (introMelodyPlayed || !document.getElementById('introVeil')) return;
        const c = ensureAudio();
        if (!c) return;
        c.resume().then(scheduleNotes).catch(() => { });
      };
      window.addEventListener('pointerdown', playOnIntroGesture, { once: true, capture: true, passive: true });
      window.addEventListener('touchstart', playOnIntroGesture, { once: true, capture: true, passive: true });
      window.addEventListener('keydown', playOnIntroGesture, { once: true, capture: true, passive: true });
    }
  }

  /* ---------------- Utilities & Persistence ---------------- */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (_) { /* ignore */ }
    return structuredClone(fallback);
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) { /* ignore */ }
  }

  /* ---------------- Shelf: books.json + this browser's edits ---------------- */
  // Only books added or edited here are stored; everything else always comes from books.json.
  function bookForStorage(b) {
    const out = {};
    for (const [k, v] of Object.entries(b)) if (!k.startsWith('_')) out[k] = v;
    if (b._coverKey) out.coverUrl = b._coverKey;
    return out;
  }

  function saveShelf() {
    const base = new Map(defaultBooks.map((b) => [b.id, JSON.stringify(b)]));
    saveJSON(SHELF_KEY, books.map(bookForStorage).filter((b) => base.get(b.id) !== JSON.stringify(b)));
  }

  function mergeShelf(edits) {
    const byId = new Map(edits.map((b) => [b.id, b]));
    const ids = new Set(defaultBooks.map((b) => b.id));
    return defaultBooks.map((b) => byId.get(b.id) || structuredClone(b)).concat(edits.filter((b) => !ids.has(b.id)));
  }

  async function loadShelf() {
    try {
      defaultBooks = await (await fetch('./books.json')).json();
    } catch (_) { defaultBooks = []; }
    const legacy = loadJSON(LEGACY_SHELF_KEY, null);
    books = mergeShelf(loadJSON(SHELF_KEY, legacy || []));
    await hydrateCovers(books);
    if (legacy) {
      saveShelf();
      localStorage.removeItem(LEGACY_SHELF_KEY);
    }
    s = (books.length - 1) / 2;
    T = s;
  }

  // Uploaded covers live in IndexedDB (localStorage caps out near 5 MB); records keep an 'idb:<id>' key.
  function coverDb(mode, op) {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open('tanya_meghna_covers', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('covers');
      req.onerror = () => reject(req.error);
      req.onsuccess = () => {
        const tx = req.result.transaction('covers', mode);
        const r = op(tx.objectStore('covers'));
        tx.oncomplete = () => { req.result.close(); resolve(r.result); };
        tx.onerror = () => reject(tx.error);
      };
    });
  }

  function storeCover(book, blob) {
    book._coverKey = `idb:${book.id}`;
    book.coverUrl = URL.createObjectURL(blob);
    return coverDb('readwrite', (st) => st.put(blob, book._coverKey));
  }

  // idb: keys -> blob URLs; inline data: covers (older saves, imports) -> IndexedDB.
  async function hydrateCovers(list) {
    for (const b of list) {
      try {
        if (b.coverUrl?.startsWith('idb:')) {
          const blob = await coverDb('readonly', (st) => st.get(b.coverUrl));
          b._coverKey = b.coverUrl;
          b.coverUrl = blob ? URL.createObjectURL(blob) : './covers/that-sik-luv.jpg';
        } else if (b.coverUrl?.startsWith('data:')) {
          await storeCover(b, await (await fetch(b.coverUrl)).blob());
        }
        if (b.backUrl?.startsWith('data:')) b.backUrl = '';
      } catch (_) { /* keep the URL we have */ }
    }
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve) => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result);
      fr.readAsDataURL(blob);
    });
  }

  function showToast(msg) {
    els.statusToast.textContent = msg;
    els.statusToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.statusToast.classList.remove('show'), 2500);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    saveJSON(THEME_KEY, theme);
    if (els.rThemeToggle) els.rThemeToggle.classList.toggle('active', theme === 'dark');
    magMirrorLeafId = '';
  }

  function initPaperNoiseTexture() {
    try {
      const size = 128;
      const cv = document.createElement('canvas');
      cv.width = size;
      cv.height = size;
      const ctx = cv.getContext('2d');
      if (!ctx) return;
      const img = ctx.createImageData(size, size);
      const d = img.data;
      let seed = 1337;
      for (let i = 0; i < d.length; i += 4) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const v = (seed >>> 24) & 255;
        d[i] = 140;
        d[i + 1] = 128;
        d[i + 2] = 108;
        d[i + 3] = Math.round((v / 255) * 44);
      }
      ctx.putImageData(img, 0, 0);
      document.documentElement.style.setProperty('--paper-noise-url', `url("${cv.toDataURL('image/png')}")`);
    } catch (_) { /* ignore */ }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => { });
    } else {
      document.exitFullscreen?.().catch(() => { });
    }
  }

  /* ---------------- Intro Rose Dissolve & Full Website Restart ---------------- */
  let introTimers = [];

  function clearIntroTimers() {
    introTimers.forEach((id) => clearTimeout(id));
    introTimers = [];
  }

  function runIntro() {
    clearIntroTimers();
    if (!els.introVeil) return;
    if (REDUCED_MOTION) {
      els.introVeil.remove();
      els.introVeil = null;
      return;
    }
    playIntroPianoMelody();
    const veil = els.introVeil;
    introTimers.push(setTimeout(() => veil.classList.add('is-retracting'), 1450));
    introTimers.push(setTimeout(() => veil.classList.add('is-dissolving'), 2200));
    introTimers.push(setTimeout(() => {
      veil.remove();
      if (els.introVeil === veil) els.introVeil = null;
    }, 3200));
  }

  function restartWebsite() {
    ensureAudio();
    clearIntroTimers();
    clearTimeout(toastTimer);
    els.statusToast.classList.remove('show');
    if (readerOpen) closeReaderToView();
    if (viewOpen) closeViewPage();
    closeDrawer();

    pinnedIdx = null;
    hoveredIdx = null;
    lastHoverSoundIdx = -1;
    s = clampTarget((books.length - 1) / 2);
    T = s;
    activeCaptionIdx = -1;
    updateCaptionFor(-1, 1);

    if (els.introVeil) els.introVeil.remove();
    const veil = document.createElement('div');
    veil.className = 'intro-veil';
    veil.id = 'introVeil';
    veil.setAttribute('aria-hidden', 'true');
    veil.innerHTML = `
      <div class="intro-rose-wrap">
        <svg class="intro-rose-svg" viewBox="40 0 520 480">
          <use href="#tracedRoseSym"/>
        </svg>
      </div>
      <p class="intro-dedication">Made by Dhru with Love</p>
    `;
    document.body.appendChild(veil);
    els.introVeil = veil;
    introMelodyPlayed = false;
    runIntro();
  }

  /* ---------------- 3D Curved Shelf Geometry ---------------- */
  function smoothstep(t) {
    const x = Math.max(0, Math.min(1, t));
    return x * x * (3 - 2 * x);
  }

  function spineWidthForBook(book, H) {
    const naturalAspect = Number(book.spineAspect || book._naturalSpineAspect || 0);
    if (book.spineUrl && naturalAspect > 0) {
      return H * Math.max(0.068, Math.min(0.22, naturalAspect));
    }
    const pages = Number(book.pages) || 440;
    const ratio = Math.max(0.142, Math.min(0.195, 0.12 + (pages / 720) * 0.072));
    return H * ratio;
  }

  function measureGeometry() {
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;height:var(--H);top:var(--cy);visibility:hidden;pointer-events:none;';
    document.body.appendChild(probe);
    const rect = probe.getBoundingClientRect();
    probe.remove();

    const W = window.innerWidth;
    const H = rect.height || Math.min(window.innerHeight * 0.46, W * 0.32);
    const cyPx = rect.top || window.innerHeight * 0.43;
    const wsBase = H * (142 / 840);
    const d = H * (474 / 730);
    const gap = H * 0.036;
    const U = W < 768 ? H * 1.08 : H * 1.38;

    const maxU = Math.ceil(U * 3.2);
    const XS = new Float32Array(Math.floor(maxU / 2) + 2);
    let acc = 0;
    for (let u = 0, idx = 0; u <= maxU; u += 2, idx++) {
      XS[idx] = acc;
      acc += 2 / (1 + Math.pow(u / U, 1.6));
    }

    geom = { W, H, cyPx, wsBase, d, gap, U, XS };
    shelfRendered = false;
  }

  function scl(u) {
    return 1 / (1 + Math.pow(Math.abs(u) / geom.U, 1.6));
  }

  function xsc(u) {
    const absU = Math.abs(u);
    const idx = Math.min(geom.XS.length - 1, Math.floor(absU / 2));
    return (u < 0 ? -1 : 1) * geom.XS[idx];
  }

  function clampTarget(val) {
    if (books.length <= 1) return 0;
    return Math.max(0, Math.min(books.length - 1, val));
  }

  function getEffectiveOpenIdx() {
    if (hoveredIdx !== null && hoveredIdx >= 0 && hoveredIdx < books.length) return hoveredIdx;
    if (pinnedIdx !== null && pinnedIdx >= 0 && pinnedIdx < books.length) return pinnedIdx;
    return -1;
  }

  /* ---------------- Build 6-Sided 3D Shelf Books ---------------- */
  function buildShelf() {
    els.stage.innerHTML = '';
    bookNodes = [];

    books.forEach((book, idx) => {
      const el = document.createElement('div');
      el.className = 'book';
      el.dataset.idx = String(idx);

      const sp = document.createElement('div');
      sp.className = 'face sp';
      sp.style.backgroundColor = book.spineBg || '#111113';
      sp.style.color = book.spineText || '#ebe8e0';
      const lazy = [];

      if (book.spineUrl) {
        sp.classList.add('has-img');
        const spImg = document.createElement('img');
        spImg.className = 'sp-img';
        lazy.push([spImg, book.spineUrl, FACES_SPINE]);
        spImg.alt = `${book.title} spine`;
        spImg.addEventListener('load', () => {
          if (spImg.naturalWidth > 0 && spImg.naturalHeight > 0 && !book._naturalSpineAspect) {
            book._naturalSpineAspect = spImg.naturalWidth / spImg.naturalHeight;
            shelfRendered = false;
          }
        });
        const spCard = document.createElement('div');
        spCard.className = 'cv-cardboard';
        sp.append(spImg, spCard);
      } else {
        const topMark = document.createElement('span');
        topMark.className = 'sp-top-mark';
        topMark.style.backgroundColor = book.spineAccent || '#EE1B3E';

        const spTitle = document.createElement('span');
        spTitle.className = 'sp-title';
        spTitle.textContent = book.title;

        const spAuthor = document.createElement('span');
        spAuthor.className = 'sp-author';
        spAuthor.textContent = book.author;
        sp.append(topMark, spTitle, spAuthor);
      }

      const cv = document.createElement('div');
      cv.className = 'face cv';
      const cvGray = document.createElement('img');
      cvGray.className = 'cv-gray';
      lazy.push([cvGray, book.coverUrl, FACES_ALL]);
      cvGray.alt = '';
      const cvColor = document.createElement('img');
      cvColor.className = 'cv-color';
      lazy.push([cvColor, book.coverUrl, FACES_ALL]);
      cvColor.alt = `${book.title} by ${book.author}`;
      const cvEmber = document.createElement('div');
      cvEmber.className = 'cv-ember';
      const cvCardboard = document.createElement('div');
      cvCardboard.className = 'cv-cardboard';
      cv.append(cvGray, cvColor, cvEmber, cvCardboard);

      const bk = document.createElement('div');
      bk.className = 'face bk';
      const bkImg = document.createElement('img');
      lazy.push([bkImg, book.backUrl || book.coverUrl, FACES_ALL]);
      bkImg.alt = '';
      const bkCardboard = document.createElement('div');
      bkCardboard.className = 'cv-cardboard';
      bk.append(bkImg, bkCardboard);

      const edgeFore = document.createElement('div');
      edgeFore.className = 'face edge-fore';
      if (book.foreEdgeUrl || book.edgesUrl) {
        edgeFore.classList.add('is-sprayed');
      }

      const edgeTop = document.createElement('div');
      edgeTop.className = 'edge-top';
      if (book.foreEdgeUrl || book.edgesUrl) edgeTop.classList.add('is-sprayed');

      const edgeBottom = document.createElement('div');
      edgeBottom.className = 'edge-bottom';
      if (book.foreEdgeUrl || book.edgesUrl) edgeBottom.classList.add('is-sprayed');

      const bookShadow = document.createElement('div');
      bookShadow.className = 'book-shadow';

      el.append(bookShadow, sp, cv, bk, edgeFore, edgeTop, edgeBottom);
      els.stage.appendChild(el);

      el.addEventListener('pointerenter', () => {
        if (!IS_FINE_POINTER || viewOpen || readerOpen || activeDrawer) return;
        hoveredIdx = idx;
        pinnedIdx = idx;
        if (lastHoverSoundIdx !== idx) {
          lastHoverSoundIdx = idx;
          playHardcoverHoverSound();
        }
      });

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (dragMoved || viewOpen || readerOpen || activeDrawer) return;
        pinnedIdx = idx;
        hoveredIdx = idx;
        T = clampTarget(idx);
        updateCaptionFor(idx, 1);
        playBookSelectSound();
        openViewPage(idx);
      });

      bookNodes.push({
        el, bookShadow, sp, cv, bk, cvColor, cvEmber, edgeFore, edgeTop, edgeBottom, burnVal: 0,
        lazy, edgeUrl: book.foreEdgeUrl || book.edgesUrl || '', loaded: FACES_NONE, shown: true, burnStr: ''
      });
    });
    shelfRendered = false;

    openVals = books.map((_, i) => (openVals[i] ?? 0));
    liftVals = books.map((_, i) => (liftVals[i] ?? 0));
    s = clampTarget(s);
    T = clampTarget(T);
    if (activeCaptionIdx < 0 && els.capMetaWrap) {
      const span = els.capMetaWrap.querySelector('.cap-meta');
      if (span) span.textContent = `${books.length} ${books.length === 1 ? 'VOLUME' : 'VOLUMES'}`;
    }
  }

  // Faces stay full-resolution; they're only attached while the book is near the viewport
  // so the browser can drop the decoded bitmaps of books scrolled far away.
  const FACES_NONE = 0;
  const FACES_SPINE = 1; // light spine strip only, for books the shelf is gliding past
  const FACES_ALL = 2;

  function setFacesLoaded(node, level) {
    if (node.loaded === level) return;
    node.loaded = level;
    node.lazy.forEach(([img, url, minLevel]) => {
      if (level < minLevel) img.removeAttribute('src');
      else if (img.getAttribute('src') !== url) img.src = url;
    });
    node.edgeFore.style.backgroundImage = level >= FACES_ALL && node.edgeUrl ? `url("${node.edgeUrl}")` : '';
  }

  /* ---------------- Caption Swap ---------------- */
  function swapMaskLine(container, text, className, dir) {
    const oldNodes = Array.from(container.children);
    const next = document.createElement('span');
    next.className = `mask-item ${className}`;
    next.textContent = text;
    container.appendChild(next);

    if (REDUCED_MOTION) {
      oldNodes.forEach((n) => n.remove());
      return;
    }

    const d = dir >= 0 ? 1 : -1;
    next.animate(
      [{ transform: `translateY(${d * 105}%)` }, { transform: 'translateY(0)' }],
      { duration: 560, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'both' }
    );

    oldNodes.forEach((old) => {
      const anim = old.animate(
        [{ transform: 'translateY(0)' }, { transform: `translateY(${-d * 105}%)` }],
        { duration: 560, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'both' }
      );
      anim.onfinish = () => old.remove();
    });
  }

  function updateCaptionFor(idx, dir) {
    if (idx === activeCaptionIdx) return;
    const prevIdx = activeCaptionIdx;
    activeCaptionIdx = idx;
    const d = dir ?? (idx >= prevIdx ? 1 : -1);

    if (idx < 0 || !books[idx]) {
      swapMaskLine(els.capTitleWrap, 'Tanya · মেঘনা', 'cap-title', d);
      swapMaskLine(els.capSubWrap, 'HOVER A SPINE', 'lbl cap-sub', d);
      swapMaskLine(els.capMetaWrap, `${books.length} ${books.length === 1 ? 'VOLUME' : 'VOLUMES'}`, 'cap-meta', d);
      return;
    }

    const b = books[idx];
    const status = b.readable ? 'READABLE EDITION' : 'PREVIEW ONLY';
    swapMaskLine(els.capTitleWrap, b.title, 'cap-title', d);
    swapMaskLine(els.capSubWrap, `${b.author.toUpperCase()} · ${status}`, 'lbl cap-sub', d);
    swapMaskLine(els.capMetaWrap, `${b.year} — ${b.genre.toUpperCase()}`, 'cap-meta', d);
  }

  /* ---------------- Main rAF Loop ---------------- */
  let lastTime = performance.now();
  // Once everything has eased onto its target and been drawn, the shelf skips its per-book style writes.
  let shelfRendered = false;
  let lastDrawerOpen = false;

  function ease(val, target, rate, eps) {
    const next = val + (target - val) * rate;
    return Math.abs(target - next) < eps ? target : next;
  }

  function tick(now) {
    const dt = REDUCED_MOTION ? 0.05 : Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!readerOpen && !viewOpen) {
      let moving = false;
      const springK = REDUCED_MOTION ? 100 : (dragging ? 18 : 5.8);
      s = ease(s, T, 1 - Math.exp(-springK * dt), 1e-4);

      const targetOpenIdx = getEffectiveOpenIdx();
      const openSpeed = REDUCED_MOTION ? 100 : 10.5;
      const liftSpeed = REDUCED_MOTION ? 100 : 12;

      for (let i = 0; i < books.length; i++) {
        const targetO = i === targetOpenIdx ? 1 : 0;
        const targetL = i === hoveredIdx && i !== targetOpenIdx ? 1 : 0;
        openVals[i] = ease(openVals[i], targetO, 1 - Math.exp(-openSpeed * dt), 1e-3);
        liftVals[i] = ease(liftVals[i], targetL, 1 - Math.exp(-liftSpeed * dt), 1e-3);

        const targetBurn = i === targetOpenIdx && openVals[i] > 0.35 ? 145 : 0;
        const burnRate = REDUCED_MOTION ? 100 : (targetBurn > 0 ? 1.65 : 4.2);
        const node = bookNodes[i];
        node.burnVal = ease(node.burnVal, targetBurn, 1 - Math.exp(-burnRate * dt), 0.05);
        const pctStr = `${node.burnVal.toFixed(1)}%`;
        if (pctStr !== node.burnStr) {
          node.burnStr = pctStr;
          node.cvColor.style.setProperty('--burn-pct', pctStr);
          node.cvEmber.style.setProperty('--burn-pct', pctStr);
          node.el.classList.toggle('is-burning', node.burnVal > 4 && node.burnVal < 130);
        }
        if (openVals[i] !== targetO || liftVals[i] !== targetL || node.burnVal !== targetBurn) moving = true;
      }

      if (targetOpenIdx !== activeCaptionIdx) {
        updateCaptionFor(targetOpenIdx, targetOpenIdx > activeCaptionIdx ? 1 : -1);
      }

      const activeNode = targetOpenIdx >= 0 ? bookNodes[targetOpenIdx] : null;
      const coverRect = activeNode && openVals[targetOpenIdx] > 0.65 && !activeDrawer
        ? activeNode.cv.getBoundingClientRect()
        : null;

      const overOpenCover = Boolean(
        coverRect &&
        mx >= coverRect.left && mx <= coverRect.right &&
        my >= coverRect.top && my <= coverRect.bottom
      );

      let tYTarget = ((mx - geom.W / 2) / geom.W) * 4;
      let tXTarget = 0;
      if (overOpenCover && coverRect) {
        const cxCov = (coverRect.left + coverRect.right) / 2;
        const cyCov = (coverRect.top + coverRect.bottom) / 2;
        tYTarget = ((mx - cxCov) / (coverRect.width * 0.55)) * 8.5;
        tXTarget = -((my - cyCov) / (coverRect.height * 0.55)) * 5.5;
      }

      const tiltAlpha = 1 - Math.exp(-7 * dt);
      tiltY = ease(tiltY, tYTarget, tiltAlpha, 0.01);
      tiltX = ease(tiltX, tXTarget, tiltAlpha, 0.01);

      const drawerOpen = Boolean(activeDrawer);
      // Tilt only shows on an opened book, so it doesn't count as motion otherwise.
      const tiltMoving = targetOpenIdx >= 0 && (tiltY !== tYTarget || tiltX !== tXTarget);
      if (moving || tiltMoving || s !== T || dragging || drawerOpen !== lastDrawerOpen) shelfRendered = false;
      lastDrawerOpen = drawerOpen;
      if (!shelfRendered) {
        shelfRendered = true;
        layoutShelf(targetOpenIdx, coverRect);
      }
    } else {
      shelfRendered = false;
    }

    updateCursorAndLoupe(dt);
    requestAnimationFrame(tick);
  }

  function layoutShelf(targetOpenIdx, coverRect) {
    const wsArr = books.map((b) => spineWidthForBook(b, geom.H));
    const centers = new Float64Array(wsArr.length);
    for (let i = 1; i < wsArr.length; i++) {
      centers[i] = centers[i - 1] + (wsArr[i - 1] + wsArr[i]) * 0.5 + geom.gap;
    }
    let centerAtS = 0;
    if (wsArr.length > 0) {
      const clamped = Math.max(0, Math.min(wsArr.length - 1, s));
      const i0 = Math.floor(clamped);
      const i1 = Math.min(wsArr.length - 1, i0 + 1);
      centerAtS = centers[i0] + (centers[i1] - centers[i0]) * (clamped - i0);
      if (s < 0) centerAtS += s * (wsArr[0] + geom.gap);
      else if (s > wsArr.length - 1) centerAtS += (s - (wsArr.length - 1)) * (wsArr[wsArr.length - 1] + geom.gap);
    }

    // On long glides (index jumps, flicks) books in transit only get their spines.
    const gliding = Math.abs(T - s) > 3;

    // Only books that are (partly) open push their neighbours apart.
    const openShifts = [];
    for (let j = 0; j < books.length; j++) {
      const oj = smoothstep(openVals[j]);
      if (oj >= 0.001) openShifts.push([j, (geom.d - wsArr[j] + geom.gap * 1.45) * 0.5 * oj]);
    }

    for (let i = 0; i < books.length; i++) {
      const node = bookNodes[i];
      const ws = wsArr[i];
      const o = smoothstep(openVals[i]);
      const lift = liftVals[i];

      let neighborShift = 0;
      for (const [j, extra] of openShifts) {
        if (j !== i) neighborShift += i > j ? extra : -extra;
      }

      const u = (centers[i] - centerAtS) + neighborShift;
      const absU = Math.abs(u);
      if (absU < geom.U * 2.6) setFacesLoaded(node, gliding ? Math.max(node.loaded, FACES_SPINE) : FACES_ALL);
      else if (absU > geom.U * 3.4) setFacesLoaded(node, FACES_NONE);
      const shown = absU <= geom.U * 2.15;
      if (shown !== node.shown) {
        node.shown = shown;
        node.el.style.display = shown ? '' : 'none';
      }
      if (!shown) continue;

      const sc = scl(u);
      const k = 1 / sc;
      const z = P * (1 - k) + o * (geom.H * 0.13);
      const x = xsc(u) * k;
      const y = (geom.H * 0.5 * (1 - sc) * 0.42 + o * geom.H * 0.012 - lift * geom.H * 0.05) * k;

      const rotY = (u < 0 ? -1 : 1) * Math.min(1, Math.abs(u) / geom.U) * 24 * (1 - o) - 90 * o + tiltY * o;
      const rotX = tiltX * o;

      node.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      node.el.style.zIndex = String(Math.round(3000 + z));

      // 6-sided physical book geometry (recessed paper block inside matte cover boards)
      const blockInset = 2.5;
      const edgeWs = Math.max(8, ws - blockInset * 2);
      const edgeD = Math.max(20, geom.d - blockInset);

      node.sp.style.width = `${ws.toFixed(2)}px`;
      node.sp.style.left = `${(-ws / 2).toFixed(2)}px`;
      node.sp.style.transform = `translateZ(${(geom.d / 2).toFixed(2)}px)`;

      node.cv.style.width = `${geom.d.toFixed(2)}px`;
      node.cv.style.left = `${(-geom.d / 2).toFixed(2)}px`;
      node.cv.style.transform = `rotateY(90deg) translateZ(${(ws / 2).toFixed(2)}px)`;

      node.bk.style.width = `${geom.d.toFixed(2)}px`;
      node.bk.style.left = `${(-geom.d / 2).toFixed(2)}px`;
      node.bk.style.transform = `rotateY(-90deg) translateZ(${(ws / 2).toFixed(2)}px)`;

      node.edgeFore.style.width = `${edgeWs.toFixed(2)}px`;
      node.edgeFore.style.height = `${(geom.H - blockInset * 2).toFixed(2)}px`;
      node.edgeFore.style.top = `${(-geom.H / 2 + blockInset).toFixed(2)}px`;
      node.edgeFore.style.left = `${(-edgeWs / 2).toFixed(2)}px`;
      node.edgeFore.style.transform = `rotateY(180deg) translateZ(${(geom.d / 2 - blockInset).toFixed(2)}px)`;

      node.edgeTop.style.width = `${edgeWs.toFixed(2)}px`;
      node.edgeTop.style.height = `${edgeD.toFixed(2)}px`;
      node.edgeTop.style.left = `${(-edgeWs / 2).toFixed(2)}px`;
      node.edgeTop.style.top = `${(-edgeD / 2).toFixed(2)}px`;
      node.edgeTop.style.transform = `rotateX(90deg) translateZ(${(geom.H / 2 - blockInset).toFixed(2)}px)`;

      node.edgeBottom.style.width = `${edgeWs.toFixed(2)}px`;
      node.edgeBottom.style.height = `${edgeD.toFixed(2)}px`;
      node.edgeBottom.style.left = `${(-edgeWs / 2).toFixed(2)}px`;
      node.edgeBottom.style.top = `${(-edgeD / 2).toFixed(2)}px`;
      node.edgeBottom.style.transform = `rotateX(-90deg) translateZ(${(geom.H / 2 - blockInset).toFixed(2)}px)`;

      // Grounded 3D floor contact + soft ambient shadow directly underneath book base
      const shW = ws * 2.25 + 28 + o * 22;
      const shD = geom.d * 1.44;
      const groundY = geom.H * 0.5 + lift * geom.H * 0.05 + 1.5;
      node.bookShadow.style.width = `${shW.toFixed(1)}px`;
      node.bookShadow.style.height = `${shD.toFixed(1)}px`;
      node.bookShadow.style.left = `${(-shW / 2).toFixed(1)}px`;
      node.bookShadow.style.top = `${(-shD / 2).toFixed(1)}px`;
      node.bookShadow.style.opacity = Math.max(0.18, (0.92 - (1 - sc) * 0.36 - lift * 0.28)).toFixed(3);
      node.bookShadow.style.transform = `translateY(${groundY.toFixed(2)}px) rotateX(90deg)`;

      const spShade = Math.min(0.58, o * 0.52 + (1 - sc) * 0.32);
      const cvShade = (1 - o) * 0.82;
      node.sp.style.setProperty('--shade', spShade.toFixed(3));
      node.cv.style.setProperty('--shade', cvShade.toFixed(3));
      node.bk.style.setProperty('--shade', '0.78');
      node.edgeFore.style.setProperty('--shade', spShade.toFixed(3));
      node.edgeTop.style.setProperty('--shade', spShade.toFixed(3));
      node.edgeBottom.style.setProperty('--shade', spShade.toFixed(3));
    }

    if (coverRect && !activeDrawer && openVals[targetOpenIdx] > 0.5) {
      const ringScale = smoothstep((openVals[targetOpenIdx] - 0.5) * 2);
      els.openRing.style.left = `${(coverRect.left + 8).toFixed(1)}px`;
      els.openRing.style.top = `${(coverRect.bottom - 14).toFixed(1)}px`;
      els.openRing.style.transform = `translate(-50%, -50%) scale(${ringScale.toFixed(3)})`;
      els.openRing.style.pointerEvents = ringScale > 0.3 ? 'auto' : 'none';
      if (els.soundscapeBadge) {
        const showBadge = hasSoundscape(books[targetOpenIdx]?.id);
        els.soundscapeBadge.style.left = `${(coverRect.left + 52).toFixed(1)}px`;
        els.soundscapeBadge.style.top = `${(coverRect.bottom - 14).toFixed(1)}px`;
        els.soundscapeBadge.style.transform = `translate(-50%, -50%) scale(${showBadge ? ringScale.toFixed(3) : '0'})`;
      }
    } else {
      els.openRing.style.transform = 'translate(-50%, -50%) scale(0)';
      els.openRing.style.pointerEvents = 'none';
      if (els.soundscapeBadge) {
        els.soundscapeBadge.style.transform = 'translate(-50%, -50%) scale(0)';
      }
    }
  }

  let lastCursorTf = '';

  function updateCursorAndLoupe(dt) {
    if (!IS_FINE_POINTER || !cursorVisible) return;
    if (activeDrawer) {
      els.cursor.style.opacity = '0';
      els.magLoupe.classList.remove('is-active');
      return;
    }
    const cAlpha = REDUCED_MOTION ? 1 : (1 - Math.exp(-18 * dt));
    cx += (mx - cx) * cAlpha;
    cyPos += (my - cyPos) * cAlpha;
    const cursorTf = `translate3d(${cx.toFixed(1)}px, ${cyPos.toFixed(1)}px, 0)`;
    els.cursor.style.opacity = '1';
    if (cursorTf !== lastCursorTf) {
      lastCursorTf = cursorTf;
      els.cursor.style.transform = cursorTf;
    }

    const elUnder = document.elementFromPoint(mx, my);

    if (readerOpen) {
      const overSpread = Boolean(elUnder && elUnder.closest('.book-spread'));
      els.reader.classList.toggle('in-pages', overSpread && !activeDrawer);

      els.cursor.classList.remove('open', 'spine', 'btn');
      els.cursor.classList.toggle('r-page', overSpread);
      els.cursor.classList.toggle('r-outside', !overSpread);

      if (overSpread && magEnabled && !selectingText && !activeDrawer && !flipping && !flipState) {
        const leaf = elUnder.closest('.page-leaf');
        if (leaf) {
          updateMagnifierAt(mx, my, leaf);
          els.magLoupe.classList.add('is-active');
        } else {
          els.magLoupe.classList.remove('is-active');
        }
      } else {
        els.magLoupe.classList.remove('is-active');
      }
      return;
    }

    els.magLoupe.classList.remove('is-active');
    els.cursor.classList.remove('r-page', 'r-outside');

    const isBtn = Boolean(elUnder && elUnder.closest('button:not(.view-book-btn):not(.open-ring), a, input, select, textarea'));
    const activeBookIdx = getEffectiveOpenIdx();
    const hoveredBookEl = elUnder && elUnder.closest('.book');
    const overShelfOpenCover = Boolean(
      !viewOpen &&
      !activeDrawer &&
      (
        (elUnder && elUnder.closest('.cv, .open-ring')) ||
        (hoveredBookEl && Number(hoveredBookEl.dataset.idx) === activeBookIdx && openVals[activeBookIdx] > 0.35)
      )
    );
    const overViewCover = Boolean(
      viewOpen &&
      !activeDrawer &&
      elUnder &&
      elUnder.closest('.view-book-btn, .view-book-card')
    );
    const overOpenCover = overShelfOpenCover || overViewCover;
    els.cursor.classList.toggle('open', overOpenCover && !isBtn);
    els.cursor.classList.toggle('btn', isBtn && !overOpenCover);
    els.cursor.classList.toggle('spine', !overOpenCover && !isBtn && Boolean(hoveredBookEl));
  }

  /* ---------------- Optical Reading Magnifying Glass Loupe ---------------- */
  let magMirrorLeafId = '';
  let magZoom = 2.4;

  function adjustMagZoom(delta) {
    magZoom = Math.max(1.6, Math.min(4.0, Math.round((magZoom + delta) * 10) / 10));
    if (els.magZoomTag) els.magZoomTag.textContent = `${magZoom.toFixed(1)}×`;
    if (readerOpen && magEnabled && els.magLoupe.classList.contains('is-active')) {
      const elUnder = document.elementFromPoint(mx, my);
      const leaf = elUnder?.closest?.('.page-leaf');
      if (leaf) updateMagnifierAt(mx, my, leaf);
    }
    if (readerOpen) showToast(`Magnifier zoom ${magZoom.toFixed(1)}×`);
  }

  function refreshMagnifierMirror(leaf) {
    els.magViewport.innerHTML = '';
    const clone = leaf.cloneNode(true);
    clone.removeAttribute('id');
    clone.style.width = `${leaf.offsetWidth}px`;
    clone.style.height = `${leaf.offsetHeight}px`;
    clone.style.margin = '0';
    const origBody = leaf.querySelector('.page-body');
    const cloneBody = clone.querySelector('.page-body');
    if (origBody && cloneBody && origBody.scrollTop > 0) {
      cloneBody.style.overflow = 'visible';
      cloneBody.style.transform = `translateY(-${origBody.scrollTop}px)`;
    }
    els.magViewport.appendChild(clone);
  }

  function updateMagnifierAt(x, y, leaf) {
    const zoom = magZoom;
    const loupeR = 88;
    const origBody = leaf.querySelector('.page-body');
    const hdrText = leaf.querySelector('.page-header')?.textContent || '';
    const scrollKey = `${leaf.id}:${hdrText}:${origBody ? Math.round(origBody.scrollTop) : 0}`;
    if (magMirrorLeafId !== scrollKey || !els.magViewport.firstChild) {
      refreshMagnifierMirror(leaf);
      magMirrorLeafId = scrollKey;
    }
    const rect = leaf.getBoundingClientRect();
    const localX = x - rect.left;
    const localY = y - rect.top;

    if (els.magZoomTag) els.magZoomTag.textContent = `${zoom.toFixed(1)}×`;
    els.magLoupe.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    els.magViewport.style.transform = `translate3d(${(loupeR - localX * zoom).toFixed(1)}px, ${(loupeR - localY * zoom).toFixed(1)}px, 0) scale(${zoom})`;
  }

  /* ---------------- Step 1: 360° Rotatable + Hover-Reactive Book View ---------------- */
  let viewRotX = -3;
  let viewRotY = -12;
  let viewDragging = false;
  let viewDragMoved = false;
  let viewUserRotated = false;
  let viewSideFront = true;

  function baseViewYaw() {
    return viewSideFront ? -12 : 168;
  }

  function nearestYawFor(targetBase) {
    return Math.round((viewRotY - targetBase) / 360) * 360 + targetBase;
  }

  function applyViewRotation(rx = viewRotX, ry = viewRotY) {
    viewRotX = Math.max(-42, Math.min(42, rx));
    viewRotY = ry;
    if (!els.viewBookCard) return;
    els.viewBookCard.style.setProperty('--v-rx', `${viewRotX.toFixed(2)}deg`);
    els.viewBookCard.style.setProperty('--v-ry', `${viewRotY.toFixed(2)}deg`);
  }

  function openViewPage(idx) {
    const book = books[idx];
    if (!book) return;
    viewBookIdx = idx;
    viewOpen = true;
    viewUserRotated = false;
    viewSideFront = true;
    if (els.btnFlipViewCover) els.btnFlipViewCover.classList.remove('active');
    pinnedIdx = idx;
    hoveredIdx = idx;

    els.vFrontImg.src = book.coverUrl;
    els.vFrontImg.alt = book.title;
    els.vBackImg.src = book.backUrl || book.coverUrl;

    if (els.vSpineImg) {
      els.vSpineImg.onload = null;
      if (book.spineUrl) {
        if (!book.spineAspect && !book._naturalSpineAspect) {
          els.vSpineImg.onload = () => {
            if (viewBookIdx !== idx || !els.vSpineImg.naturalWidth || !els.vSpineImg.naturalHeight) return;
            book._naturalSpineAspect = els.vSpineImg.naturalWidth / els.vSpineImg.naturalHeight;
            const r = Math.max(0.068, Math.min(0.22, book._naturalSpineAspect));
            els.viewBookCard.style.setProperty('--v-sp-ratio', r.toFixed(4));
          };
        }
        els.vSpineImg.src = book.spineUrl;
        els.vSpineImg.style.display = 'block';
        els.vSpineFace.style.backgroundColor = book.spineBg || '#101012';
      } else {
        els.vSpineImg.removeAttribute('src');
        els.vSpineImg.style.display = 'none';
        els.vSpineFace.style.backgroundColor = book.spineBg || '#101012';
      }
    }

    if (els.vViewFore) {
      if (book.foreEdgeUrl || book.edgesUrl) {
        els.vViewFore.classList.add('is-sprayed');
        els.vViewFore.style.backgroundImage = `url("${book.foreEdgeUrl || book.edgesUrl}")`;
      } else {
        els.vViewFore.classList.remove('is-sprayed');
        els.vViewFore.style.backgroundImage = '';
      }
    }

    const spRatio = Math.max(0.068, Math.min(0.22, Number(book.spineAspect || book._naturalSpineAspect || 0.13)));
    els.viewBookCard.style.setProperty('--v-sp-ratio', spRatio.toFixed(4));
    applyViewRotation(-3, -12);

    els.vAuthor.textContent = `${book.author.toUpperCase()} · ${book.series || book.genre}`;
    els.vTitle.textContent = book.title;
    els.vMeta.textContent = `${book.year} · ${book.publisher || 'EDITION'} · ${book.pages || '—'} PAGES`;
    els.vSynopsis.textContent = book.synopsis || '';

    const savedPage = Number(progressMap[book.id] || 0);
    const total = Number(book.pages) || 531;
    const pct = book.readable && savedPage > 0 ? Math.min(100, Math.round(((savedPage + 1) / total) * 100)) : 0;

    if (book.readable) {
      els.vProgressBox.style.display = 'grid';
      els.vProgressLabel.textContent = pct > 0 ? `${pct}% READ` : 'UNOPENED';
      els.vProgressSub.textContent = pct > 0 ? `PAGE ${savedPage + 1} OF ${total}` : `PAGE 1 OF ${total}`;
      els.vProgressFill.style.width = `${pct}%`;
      els.btnStartRead.style.display = 'inline-flex';
      if (els.btnStartSoundscape) {
        els.btnStartSoundscape.hidden = !hasSoundscape(book.id);
      }
      els.btnRestartRead.style.display = pct > 0 ? 'inline-flex' : 'none';
      els.btnOpenBookFromView.title = 'Drag to rotate 360° · Click to open';
    } else {
      els.vProgressBox.style.display = 'grid';
      els.vProgressLabel.textContent = 'PREVIEW ONLY';
      els.vProgressSub.textContent = 'FULL READER ACTIVE ON READABLE VOLUMES';
      els.vProgressFill.style.width = '0%';
      els.btnStartRead.style.display = 'none';
      if (els.btnStartSoundscape) els.btnStartSoundscape.hidden = true;
      els.btnRestartRead.style.display = 'none';
      els.btnOpenBookFromView.title = 'Drag to rotate 360°';
    }

    els.viewPage.classList.add('is-open');
    els.viewPage.setAttribute('aria-hidden', 'false');
  }

  function closeViewPage() {
    viewOpen = false;
    viewDragging = false;
    els.btnOpenBookFromView?.classList.remove('is-dragging');
    els.viewPage.classList.remove('is-open');
    els.viewPage.setAttribute('aria-hidden', 'true');
  }

  /* ---------------- Slow Burn-Open Portal into Reader ---------------- */
  async function burnOpenBookToReader(idx, restart = false, withSoundscape = false) {
    const book = books[idx];
    if (!book) return;
    if (!book.readable) {
      showToast('This book is preview only');
      return;
    }

    // Never keep a stale singleton from a previous book
    destroySoundscape(0);

    // Keep the last two opened books parsed; older ones are refetched (from HTTP cache) if reopened.
    const cached = bookDataCache.get(book.id) || await (await fetch(book.bookDataUrl)).json();
    bookDataCache.delete(book.id);
    bookDataCache.set(book.id, cached);
    if (bookDataCache.size > 2) bookDataCache.delete(bookDataCache.keys().next().value);
    bookData = cached;

    const total = bookData.pages.length;
    const saved = restart ? 0 : Math.max(0, Math.min(total - 1, Number(progressMap[book.id] || 0)));
    const spread = isSpreadMode();
    const startLeft = spread && saved % 2 === 1 ? Math.max(0, saved - 1) : saved;
    const startRight = spread ? Math.min(total - 1, startLeft + 1) : startLeft;

    let startedCue = null;
    if (withSoundscape && hasSoundscape(book.id)) {
      try {
        startedCue = await initSoundscapeSingleton(
          book,
          startLeft,
          startRight,
          bookData.pages[startLeft],
          bookData.pages[startRight]
        );
      } catch (err) {
        showToast(err?.message || 'Soundscape audio unavailable');
      }
    }

    currentPage = saved;
    readerBookIdx = idx;

    const rect = els.viewBookCard.getBoundingClientRect();
    const cxNorm = ((rect.left + rect.width / 2) / window.innerWidth) * 1000;
    const cyNorm = ((rect.top + rect.height / 2) / window.innerHeight) * 1000;
    els.burnCutCircle.setAttribute('cx', cxNorm.toFixed(1));
    els.burnCutCircle.setAttribute('cy', cyNorm.toFixed(1));
    els.burnRimCircle.setAttribute('cx', cxNorm.toFixed(1));
    els.burnRimCircle.setAttribute('cy', cyNorm.toFixed(1));

    readerOpen = true;
    closeViewPage();
    els.reader.classList.add('is-open');
    els.reader.setAttribute('aria-hidden', 'false');
    els.rBookLbl.textContent = book.title.toUpperCase();
    els.rRange.max = String(total);
    syncReaderSoundscapeButton(book.id);
    playBookEdgeRiffleSound();
    renderReaderSpread();
    buildChaptersList();
    if (startedCue?.label) showToast(`Soundscape · ${startedCue.label}`);

    if (REDUCED_MOTION) return;

    els.burnPortal.classList.add('is-active');
    const cutAnim = els.burnCutCircle.animate(
      [{ r: 0 }, { r: 1250 }],
      { duration: 1180, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)', fill: 'forwards' }
    );
    els.burnRimCircle.animate(
      [
        { r: 0, opacity: 0.9, strokeWidth: '24px' },
        { r: 650, opacity: 0.55, strokeWidth: '14px' },
        { r: 1250, opacity: 0, strokeWidth: '4px' }
      ],
      { duration: 1180, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)', fill: 'forwards' }
    );
    cutAnim.onfinish = () => els.burnPortal.classList.remove('is-active');
  }

  /* ---------------- Step 2: Double-Faced Slow 3D Page Flip & Dynamic Edges ---------------- */
  function isSpreadMode() {
    return window.innerWidth >= 900;
  }

  function cleanPdfKerning(html) {
    return html.replace(/(^|[^A-Za-z’'])([A-Z])\s+(?=[a-z]{2,}\b)/g, (m, pre, ch) => (ch === 'I' || ch === 'A' ? m : pre + ch));
  }

  function tokenizeWordsForVoice(container, pageNum) {
    let wordCounter = 0;
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (n.nodeValue && n.nodeValue.trim() && !n.parentElement.closest('.chap-kicker, .chap-title, .sub-title')) {
        textNodes.push(n);
      }
    }

    textNodes.forEach((node) => {
      const frag = document.createDocumentFragment();
      const parts = node.nodeValue.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const span = document.createElement('span');
          span.className = 'rw';
          span.dataset.page = String(pageNum);
          span.dataset.wi = String(wordCounter++);
          span.textContent = part;
          frag.appendChild(span);
        }
      });
      node.parentNode.replaceChild(frag, node);
    });
  }

  function getLeafBodyEl(pageNum) {
    if (isSpreadMode() && pageNum === currentPage + 1) return els.rightBody;
    return els.leftBody;
  }

  function getAbsCharRange(leafBody, range) {
    if (!leafBody || !range) return { charStart: 0, charEnd: 0 };
    const pre = document.createRange();
    pre.setStart(leafBody, 0);
    pre.setEnd(range.startContainer, range.startOffset);
    let s0 = pre.toString().length;
    const raw = range.toString();
    let s1 = s0 + raw.length;
    const lead = raw.length - raw.trimStart().length;
    const trail = raw.length - raw.trimEnd().length;
    s0 += lead;
    s1 -= trail;
    return { charStart: s0, charEnd: Math.max(s0, s1) };
  }

  function resolveAnnotationCharRange(container, ann) {
    if (typeof ann.charStart === 'number' && typeof ann.charEnd === 'number' && ann.charEnd > ann.charStart) {
      return [ann.charStart, ann.charEnd];
    }
    const words = Array.from(container.querySelectorAll('.rw'));
    const quoteWords = (ann.quote || '').trim().split(/\s+/).filter(Boolean);
    if (!quoteWords.length || !words.length) return null;

    for (let i = 0; i <= words.length - quoteWords.length; i++) {
      let matched = true;
      for (let k = 0; k < quoteWords.length; k++) {
        if (words[i + k].textContent.trim() !== quoteWords[k]) {
          matched = false;
          break;
        }
      }
      if (matched) {
        const r = document.createRange();
        r.setStartBefore(words[i]);
        r.setEndAfter(words[i + quoteWords.length - 1]);
        const { charStart, charEnd } = getAbsCharRange(container, r);
        ann.charStart = charStart;
        ann.charEnd = charEnd;
        return [charStart, charEnd];
      }
    }
    return null;
  }

  function wrapCharRange(container, c0, c1, cls, colorKey, noteText) {
    if (c1 <= c0) return;
    const makeWrap = () => {
      const wrap = document.createElement('span');
      wrap.className = `ann-wrap ${cls}`;
      if (cls === 'ann-hl') {
        wrap.style.setProperty('--hl-col', HL_COLORS[colorKey] || HL_COLORS.orange);
      } else if (cls === 'ann-ul') {
        wrap.style.setProperty('--ul-col', UL_COLORS[colorKey] || UL_COLORS.black);
      }
      if (noteText) wrap.title = noteText;
      return wrap;
    };

    // Walk text nodes in exact document order while tracking character offset in container
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
    const hits = [];
    let pos = 0;
    while (walker.nextNode()) {
      const tn = walker.currentNode;
      const len = tn.nodeValue.length;
      const nodeEnd = pos + len;
      if (nodeEnd > c0 && pos < c1 && len > 0) {
        hits.push({
          tn,
          localS: Math.max(0, c0 - pos),
          localE: Math.min(len, c1 - pos)
        });
      }
      pos = nodeEnd;
      if (pos >= c1) break;
    }

    // Group hits by block and split partial boundary TextNodes cleanly
    const byBlock = [];
    hits.forEach((h) => {
      let node = h.tn;
      if (h.localE < node.nodeValue.length) node.splitText(h.localE);
      if (h.localS > 0) node = node.splitText(h.localS);
      // Promote to outer .rw element only when the entire .rw content is covered
      const rw = node.parentNode?.classList?.contains('rw') && node.parentNode.childNodes.length === 1
        ? node.parentNode
        : node;
      const blk = (rw.nodeType === 1 ? rw : rw.parentElement)?.closest('p, h2, h3, blockquote') || container;
      const last = byBlock[byBlock.length - 1];
      if (last && last.blk === blk) last.nodes.push(rw);
      else byBlock.push({ blk, nodes: [rw] });
    });

    byBlock.forEach(({ nodes }) => {
      let run = [];
      const flushRun = () => {
        if (!run.length) return;
        try {
          const r = document.createRange();
          r.setStartBefore(run[0]);
          r.setEndAfter(run[run.length - 1]);
          r.surroundContents(makeWrap());
        } catch (_) {
          run.forEach((n) => {
            const w = makeWrap();
            n.parentNode.insertBefore(w, n);
            w.appendChild(n);
          });
        }
        run = [];
      };
      nodes.forEach((n) => {
        if (run.length && run[0].parentNode !== n.parentNode) flushRun();
        run.push(n);
      });
      flushRun();
    });
  }

  function applyPageAnnotations(container, pageNum) {
    const book = books[readerBookIdx];
    if (!book) return;
    const list = (annotations[book.id] || []).filter((a) => a.page === pageNum && a.quote);
    if (!list.length) return;

    list.forEach((ann) => {
      const span = resolveAnnotationCharRange(container, ann);
      if (!span) return;
      const cls = ann.kind === 'underline' ? 'ann-ul' : (ann.kind === 'note' ? 'ann-note' : 'ann-hl');
      wrapCharRange(container, span[0], span[1], cls, ann.color, ann.note);
    });
  }

  function renderSingleLeaf(bodyEl, pageIndex) {
    if (!bookData || pageIndex < 0 || pageIndex >= bookData.pages.length) {
      bodyEl.innerHTML = '';
      return;
    }
    const p = bookData.pages[pageIndex];
    bodyEl.innerHTML = cleanPdfKerning(p.html || '');
    bodyEl.scrollTop = 0;
    tokenizeWordsForVoice(bodyEl, pageIndex);
    applyPageAnnotations(bodyEl, pageIndex);
  }

  function renderLeafElement(leafEl, pageIndex, side) {
    if (!bookData) return;
    const total = bookData.pages.length;
    const valid = pageIndex >= 0 && pageIndex < total;
    const p = valid ? bookData.pages[pageIndex] : null;
    const hdr = leafEl.querySelector('.page-header');
    const bodyEl = leafEl.querySelector('.page-body');

    leafEl.classList.remove('left', 'right');
    leafEl.classList.add(side);

    if (hdr && hdr.children.length >= 2) {
      if (side === 'left') {
        hdr.children[0].textContent = books[readerBookIdx]?.author?.toUpperCase() || 'H.D. CARLTON';
      } else {
        hdr.children[0].textContent = (p?.chapter || '').toUpperCase();
      }
      hdr.children[1].textContent = valid ? String(pageIndex + 1) : '';
    }
    if (bodyEl) {
      renderSingleLeaf(bodyEl, valid ? pageIndex : -1);
    }
  }

  function updateReaderEdgeStacks(pageIdx, total) {
    const ratio = Math.max(0.05, Math.min(0.95, pageIdx / Math.max(1, total - 1)));
    const leftW = 3 + ratio * 11;
    const rightW = 3 + (1 - ratio) * 11;
    els.stackLeft.style.setProperty('--stack-w', `${leftW.toFixed(1)}px`);
    els.stackRight.style.setProperty('--stack-w', `${rightW.toFixed(1)}px`);
  }

  function updateReaderMetadata(pageIdx) {
    if (!bookData) return;
    const spread = isSpreadMode();
    const total = bookData.pages.length;
    const pLeft = bookData.pages[pageIdx];
    const pRight = spread && pageIdx + 1 < total ? bookData.pages[pageIdx + 1] : null;

    els.rChapLbl.textContent = pLeft?.chapter || '';
    els.rRange.value = String(pageIdx + 1);
    els.rPageCounter.textContent = spread && pRight
      ? `${pageIdx + 1}–${pageIdx + 2} / ${total}`
      : `${pageIdx + 1} / ${total}`;
    updateReaderEdgeStacks(pageIdx, total);

    const b = books[readerBookIdx];
    if (b) {
      progressMap[b.id] = pageIdx;
      saveJSON(PROGRESS_KEY, progressMap);
    }

    if (soundScapeExp && !soundScapeExp.destroyed && !soundscapeLoading) {
      soundScapeExp.updateForSpread(pageIdx, spread && pRight ? pageIdx + 1 : pageIdx, pLeft, pRight);
    }
  }

  function renderReaderSpread() {
    if (!bookData) return;
    cancelActiveFlip();
    const spread = isSpreadMode();
    const total = bookData.pages.length;

    if (spread && currentPage % 2 === 1) currentPage = Math.max(0, currentPage - 1);
    const leftIdx = currentPage;
    const rightIdx = spread ? currentPage + 1 : -1;

    renderLeafElement(els.pageLeft, leftIdx, 'left');
    if (spread) renderLeafElement(els.pageRight, rightIdx, 'right');

    updateReaderMetadata(leftIdx);
    magMirrorLeafId = '';
  }

  function cloneCleanLeaf(leafEl, sideClass) {
    const clone = leafEl.cloneNode(true);
    clone.removeAttribute('id');
    clone.classList.remove('left', 'right');
    clone.classList.add(sideClass);
    clone.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    clone.style.height = '100%';
    clone.style.width = '100%';
    return clone;
  }

  function makeRenderedLeafNode(pageIndex, sideClass) {
    if (pageIndex < 0) {
      const blank = document.createElement('div');
      blank.className = `page-leaf ${sideClass}`;
      blank.style.boxShadow = 'none';
      return blank;
    }
    const template = sideClass === 'left' ? els.pageLeft : els.pageRight;
    const clone = cloneCleanLeaf(template, sideClass);
    renderLeafElement(clone, pageIndex, sideClass);
    return clone;
  }

  let cachedSpreadRect = null;
  if (typeof ResizeObserver !== 'undefined' && els.bookSpread) {
    new ResizeObserver(() => {
      cachedSpreadRect = els.bookSpread.getBoundingClientRect();
    }).observe(els.bookSpread);
  }

  function getSpreadRect() {
    if (!cachedSpreadRect || cachedSpreadRect.width === 0) {
      cachedSpreadRect = els.bookSpread.getBoundingClientRect();
    }
    return cachedSpreadRect;
  }

  /* ---- Page curl engine (desktop spread + phone single page) ----
     The turning sheet folds along the perpendicular bisector of (grabbed corner -> where the corner is now).
     One rotated overflow:hidden box, whose edge sits on that fold line, clips both the still-flat part of the
     sheet and the folded-over flap. The flap is the sheet's back reflected across the fold, which works out to
     a plain rotation by 2θ. Per frame we only write transform/opacity on a few layers: no layout, no repaint. */
  let flipState = null;
  const RAD2DEG = 180 / Math.PI;

  function curlEl(cls, ...kids) {
    const el = document.createElement('div');
    el.className = cls;
    el.append(...kids);
    return el;
  }

  // Back of a phone page: blank paper with the front's print faintly showing through (mirrored, like real paper).
  function makeShowThroughLeaf(frontLeafNode) {
    const ghost = frontLeafNode.cloneNode(true);
    ghost.classList.add('curl-ghost');
    return curlEl('page-leaf left', ghost);
  }

  function buildCurlSheet(state, frontLeafNode, backLeafNode) {
    const { W, H } = state;
    const fp = els.flipPair;
    fp.style.setProperty('--curl-w', `${W}px`);
    fp.style.setProperty('--curl-h', `${H}px`);
    fp.style.setProperty('--curl-box', `${state.box}px`);
    fp.style.setProperty('--curl-len', `${state.len}px`);
    fp.style.setProperty('--curl-shade-w', `${Math.round(Math.min(W, H) * 0.42)}px`);
    fp.style.setProperty('--curl-cast-w', `${Math.round(Math.min(W, H) * 0.3)}px`);

    const cast = curlEl('curl-cast');
    const shade = curlEl('curl-shade');
    const drop = curlEl('curl-drop');
    const back = curlEl('curl-back', drop, curlEl('curl-paper', backLeafNode, shade));
    const space = curlEl('curl-space', curlEl('curl-front', frontLeafNode), back);
    const clip = curlEl('curl-clip', space);
    fp.replaceChildren(curlEl('curl-cast-clip', cast), clip);
    Object.assign(state, { clip, space, back, drop, shade, cast });
  }

  function teardownFlipLayer() {
    els.flipPair.classList.remove('is-flipping', 'is-single');
    els.flipPair.replaceChildren();
    flipState = null;
    flipping = false;
  }

  function cancelActiveFlip() {
    if (!flipState) return;
    if (flipState.rafId) cancelAnimationFrame(flipState.rafId);
    teardownFlipLayer();
  }

  // Corner position for turn amount q, nudged v px vertically, kept within reach of both spine ends.
  function bindCorner(state, q, v) {
    const { W, H, diag, sx, cx, cy } = state;
    let px = cx + 2 * (sx - cx) * q;
    let py = cy + v;
    let ux = px - sx, uy = py - cy, d = Math.hypot(ux, uy);
    if (d > W) { px = sx + (ux * W) / d; py = cy + (uy * W) / d; }
    const oy = H - cy;
    ux = px - sx; uy = py - oy; d = Math.hypot(ux, uy);
    if (d > diag) { px = sx + (ux * diag) / d; py = oy + (uy * diag) / d; }
    return [px, py];
  }

  function applyFlipPose(state, pRaw) {
    const p = Math.max(0, Math.min(1, pRaw));
    state.progress = p;
    const { W, H, sx, cx, cy, box, len } = state;
    const q = state.reverse ? 1 - p : p; // how far the sheet itself has turned
    const arc = Math.sin(Math.PI * q);

    // 1) Corner position: slides to the far side in a gentle arc plus the finger's (softly capped) vertical drag.
    //    That vertical offset fades out as the sheet passes upright; with a flat fold, keeping it would swing
    //    the far corner well outside the book. Smooth by construction, so the fold never jumps between frames.
    const rise = cy > 0 ? -1 : 1;
    const reach = H * 0.22;
    const fade = Math.cos(Math.min(1, q / 0.8) * Math.PI / 2) ** 2;
    let v = (rise * state.lift * arc + reach * Math.tanh(state.dy / reach)) * fade;
    v = rise < 0 ? Math.min(0, v) : Math.max(0, v);
    const [px, py] = bindCorner(state, q, v);

    // 2) Fold line through the midpoint; unit normal n points at the turned-away side.
    let nx = cx - px, ny = cy - py;
    const nl = Math.hypot(nx, ny);
    if (nl < 0.5) { nx = cx > sx ? 1 : -1; ny = 0; } else { nx /= nl; ny /= nl; }
    const mx = (cx + px) / 2, my = (cy + py) / 2;
    const deg = Math.atan2(ny, nx) * RAD2DEG;
    // Point on the fold nearest the page centre, so the shadow strips always span the page.
    const t = (W / 2 - mx) * -ny + (H / 2 - my) * nx;
    const fx = mx - ny * t, fy = my + nx * t;

    // 3) Clip box: right edge on the fold, body on the spine side. curl-space undoes it back to page coords.
    state.clip.style.transform = `translate(${mx}px,${my}px) rotate(${deg}deg) translate(${-box}px,${-box / 2}px)`;
    state.space.style.transform = `translate(${box}px,${box / 2}px) rotate(${-deg}deg) translate(${-mx}px,${-my}px)`;

    // 4) Flap: back page placed at the reflection of (W,0), rotated by 2θ. Shade/cast hug the fold line.
    const k = 2 * ((W - mx) * nx - my * ny);
    state.back.style.transform = `translate(${W - k * nx}px,${-k * ny}px) rotate(${2 * deg}deg)`;
    state.shade.style.transform = `translate(${W - fx}px,${fy}px) rotate(${180 - deg}deg) translate(0,${-len / 2}px)`;
    state.cast.style.transform = `translate(${fx}px,${fy}px) rotate(${deg}deg) translate(0,${-len / 2}px) scaleX(${(0.4 + 0.6 * arc).toFixed(3)})`;

    const depth = Math.min(1, arc * 1.8).toFixed(3);
    state.shade.style.opacity = depth;
    state.cast.style.opacity = depth;
    state.drop.style.opacity = depth;
  }

  function prepareFlip(dir, vy = 0.5, keepSpeaking = false, interactive = false) {
    if (!bookData) return null;
    if (flipState) cancelActiveFlip();

    const spread = isSpreadMode();
    const step = spread ? 2 : 1;
    const total = bookData.pages.length;
    const prevPage = spread && currentPage % 2 === 1 ? Math.max(0, currentPage - 1) : currentPage;
    const nextPage = Math.max(0, Math.min(total - 1, prevPage + dir * step));
    if (nextPage === prevPage) return null;

    if (!keepSpeaking && !speaking) stopSpeech(false);
    else if (!keepSpeaking && speaking) {
      // User manually turned a page while listening: pause current utterance cleanly & continue on landing
      if (currentAudio) {
        currentAudio.onended = null;
        currentAudio.onerror = null;
        currentAudio.pause();
        currentAudio = null;
      }
      cancelAnimationFrame(syncRafId);
      clearWordHighlight();
    }
    flipping = true;

    const rect = getSpreadRect();
    const W = spread ? rect.width / 2 : rect.width;
    const H = rect.height;
    const diag = Math.hypot(W, H);
    const clampedVy = Math.max(0.06, Math.min(0.94, vy));
    const leftward = spread && dir < 0; // spread "back": left page turns right, spine on its right edge
    const reverse = !spread && dir < 0; // phone "back": previous page un-curls, i.e. forward curl played backwards
    const state = {
      dir,
      spread,
      prevPage,
      nextPage,
      vy: clampedVy,
      progress: 0,
      rafId: 0,
      W,
      H,
      diag,
      box: Math.ceil(diag * 3 + 64),
      len: Math.ceil(diag + 4),
      sx: leftward ? W : 0,
      cx: leftward ? 0 : W,
      cy: clampedVy < 0.5 ? 0 : H,
      reverse,
      lift: H * (interactive ? 0.12 : 0.2),
      dy: 0,
      // Finger travel for a full turn: corner tracks the finger, or the fold does when un-curling on a phone.
      travel: reverse ? W : 2 * W
    };

    els.flipPair.classList.toggle('is-single', !spread);
    els.flipPair.style.width = spread ? '50%' : '100%';
    els.flipPair.style.left = spread && dir > 0 ? '50%' : '0';

    if (spread && dir > 0) {
      const frontLeaf = cloneCleanLeaf(els.pageRight, 'right');
      const backLeaf = makeRenderedLeafNode(nextPage, 'left');
      renderLeafElement(els.pageRight, nextPage + 1 < total ? nextPage + 1 : -1, 'right');
      buildCurlSheet(state, frontLeaf, backLeaf);
    } else if (spread) {
      const frontLeaf = cloneCleanLeaf(els.pageLeft, 'left');
      const backLeaf = makeRenderedLeafNode(nextPage + 1 < total ? nextPage + 1 : -1, 'right');
      renderLeafElement(els.pageLeft, nextPage, 'left');
      buildCurlSheet(state, frontLeaf, backLeaf);
    } else {
      const frontLeaf = dir > 0 ? cloneCleanLeaf(els.pageLeft, 'left') : makeRenderedLeafNode(nextPage, 'left');
      if (dir > 0) renderLeafElement(els.pageLeft, nextPage, 'left');
      buildCurlSheet(state, frontLeaf, makeShowThroughLeaf(frontLeaf));
    }

    els.flipPair.classList.add('is-flipping');
    applyFlipPose(state, 0);
    flipState = state;
    return state;
  }

  function finalizeFlip(commit) {
    const state = flipState;
    if (!state) return;
    if (state.rafId) cancelAnimationFrame(state.rafId);

    const total = bookData ? bookData.pages.length : 0;
    if (commit) {
      currentPage = state.nextPage;
      if (state.spread) {
        if (state.dir > 0) {
          renderLeafElement(els.pageLeft, currentPage, 'left');
        } else {
          renderLeafElement(els.pageRight, currentPage + 1 < total ? currentPage + 1 : -1, 'right');
        }
      } else if (state.dir < 0) {
        renderLeafElement(els.pageLeft, currentPage, 'left');
      }
      updateReaderMetadata(currentPage);
      magMirrorLeafId = '';
    } else {
      if (state.spread) {
        if (state.dir > 0) {
          renderLeafElement(els.pageRight, state.prevPage + 1 < total ? state.prevPage + 1 : -1, 'right');
        } else {
          renderLeafElement(els.pageLeft, state.prevPage, 'left');
        }
      } else if (state.dir > 0) {
        renderLeafElement(els.pageLeft, state.prevPage, 'left');
      }
    }

    teardownFlipLayer();
  }

  // Turns from rest (buttons, keys, a held-still release) gather speed then settle;
  // a flick carries on from the finger's momentum.
  const easeTurn = (t) => 0.5 - 0.5 * Math.cos(Math.PI * t);
  const easeFlick = (t) => 1 - (1 - t) * (1 - t);

  function animateFlipFromCurrent(commit, durationMs = 520, skipPeelAudio = false, ease = easeTurn) {
    const state = flipState;
    if (!state) return;
    if (state.rafId) cancelAnimationFrame(state.rafId);

    if (REDUCED_MOTION) {
      finalizeFlip(commit);
      return;
    }

    const fromP = state.progress;
    const fromDy = state.dy;
    const toP = commit ? 1 : 0;
    const dist = Math.abs(toP - fromP);
    if (dist < 0.005) {
      finalizeFlip(commit);
      return;
    }

    const dur = Math.max(280, Math.min(durationMs, durationMs * dist));
    if (commit) playSlowPageFlipSound(dur / 1000, skipPeelAudio);

    const startT = performance.now();
    const stepFrame = (now) => {
      if (flipState !== state) return;
      const t = Math.min(1, (now - startT) / dur);
      const e = ease(t);
      state.dy = fromDy * (1 - e); // let the corner settle back onto the page edge
      applyFlipPose(state, fromP + (toP - fromP) * e);

      if (t < 1) {
        state.rafId = requestAnimationFrame(stepFrame);
      } else {
        const wasManualDuringSpeech = speaking && !speechPaused && !state.autoAdvance;
        finalizeFlip(commit);
        if (commit && wasManualDuringSpeech) {
          startSpeech(null, null);
        }
      }
    };
    state.rafId = requestAnimationFrame(stepFrame);
  }

  function flipToPage(delta, withAnim = true, vy = 0.5, autoAdvance = false) {
    if (!bookData) return;
    if (flipState) {
      finalizeFlip(true);
    }

    const spread = isSpreadMode();
    const step = spread ? 2 : 1;
    const total = bookData.pages.length;
    const next = Math.max(0, Math.min(total - 1, currentPage + delta * step));
    if (next === currentPage) return;

    if (!withAnim || REDUCED_MOTION) {
      if (!autoAdvance && !speaking) stopSpeech(false);
      currentPage = next;
      renderReaderSpread();
      if (speaking && !speechPaused && !autoAdvance) startSpeech(null, null);
      return;
    }

    const state = prepareFlip(delta > 0 ? 1 : -1, vy, autoAdvance);
    if (!state) return;
    state.autoAdvance = autoAdvance;
    animateFlipFromCurrent(true, spread ? 640 : 500, false);
  }

  function closeReaderToView() {
    cancelActiveFlip();
    stopSpeech(true);
    destroySoundscape(280);
    setSoundscapeLoader(false);
    readerOpen = false;
    els.reader.classList.remove('is-open', 'in-pages', 'voice-ready');
    els.reader.setAttribute('aria-hidden', 'true');
    els.magLoupe.classList.remove('is-active');
    els.voicePop.classList.remove('show');
    els.selBar.classList.remove('show');
    if (readerBookIdx >= 0) openViewPage(readerBookIdx);
  }

  /* ---------------- Chapters & Annotations ---------------- */
  function buildChaptersList() {
    if (!bookData) return;
    els.chaptersList.innerHTML = '';
    (bookData.chapters || []).forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'index-card';
      btn.style.gridTemplateColumns = 'minmax(0, 1fr) auto';
      const title = document.createElement('span');
      title.style.fontFamily = 'var(--serif)';
      title.style.fontSize = '15px';
      title.textContent = ch.title;
      const pg = document.createElement('span');
      pg.className = 'lbl';
      pg.style.color = 'var(--muted)';
      pg.textContent = `P.${ch.pageIndex + 1}`;
      btn.append(title, pg);
      btn.addEventListener('click', () => {
        closeDrawer();
        currentPage = ch.pageIndex;
        renderReaderSpread();
      });
      els.chaptersList.appendChild(btn);
    });
  }

  function renderAnnotationsDrawer() {
    const b = books[readerBookIdx];
    els.annotationsList.innerHTML = '';
    const list = b ? (annotations[b.id] || []) : [];
    if (!list.length) {
      const empty = document.createElement('p');
      empty.style.color = 'var(--muted)';
      empty.textContent = 'Select any passage on a page to underline, highlight, or add a margin note.';
      els.annotationsList.appendChild(empty);
      return;
    }

    list.forEach((ann) => {
      const card = document.createElement('div');
      card.style.cssText = 'border:1px solid var(--border);padding:12px;display:grid;gap:6px;';
      const head = document.createElement('div');
      head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;';
      const tag = document.createElement('span');
      tag.className = 'lbl';
      const dotCol = ann.kind === 'highlight'
        ? (HL_COLORS[ann.color] || 'var(--rose-red)')
        : (ann.kind === 'underline' ? (UL_COLORS[ann.color] || 'var(--rose-red)') : 'var(--rose-red)');
      tag.style.color = ann.kind === 'underline' && ann.color === 'black' ? 'var(--fg)' : dotCol;
      tag.textContent = `${ann.kind.toUpperCase()} · PAGE ${ann.page + 1}`;
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'lbl';
      del.style.color = 'var(--muted)';
      del.textContent = 'DEL';
      del.addEventListener('click', () => {
        annotations[b.id] = (annotations[b.id] || []).filter((x) => x.id !== ann.id);
        saveJSON(NOTES_KEY, annotations);
        renderAnnotationsDrawer();
        renderReaderSpread();
      });
      head.append(tag, del);

      const jump = document.createElement('button');
      jump.type = 'button';
      jump.style.textAlign = 'left';
      jump.style.fontFamily = 'var(--serif)';
      jump.style.fontStyle = 'italic';
      jump.textContent = `“${ann.quote}”`;
      jump.addEventListener('click', () => {
        closeDrawer();
        currentPage = ann.page;
        renderReaderSpread();
      });

      card.append(head, jump);
      if (ann.note) {
        const noteP = document.createElement('p');
        noteP.style.cssText = 'margin:0;font-size:13px;color:var(--fg);';
        noteP.textContent = ann.note;
        card.appendChild(noteP);
      }
      els.annotationsList.appendChild(card);
    });
  }

  function syncActiveColorSwatches() {
    const hlCol = voicePrefs.hlColor || 'orange';
    const ulCol = voicePrefs.ulColor || 'black';
    els.hlSwatches?.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('active', s.dataset.hlColor === hlCol));
    els.ulSwatches?.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('active', s.dataset.ulColor === ulCol));
  }

  function subtractCharInterval(list, bookId, pageNum, kind, cut0, cut1, leafText) {
    const nextList = [];
    const trimSlice = (a, b) => {
      const raw = leafText.slice(a, b);
      const lead = raw.length - raw.trimStart().length;
      const trail = raw.length - raw.trimEnd().length;
      const na = a + lead;
      const nb = b - trail;
      if (nb <= na || !raw.trim()) return null;
      return { start: na, end: nb, quote: leafText.slice(na, nb) };
    };

    const container = getLeafBodyEl(pageNum);
    list.forEach((ann) => {
      if (ann.page !== pageNum || ann.kind !== kind) {
        nextList.push(ann);
        return;
      }
      const span = resolveAnnotationCharRange(container, ann);
      if (!span) {
        nextList.push(ann);
        return;
      }
      const [a0, a1] = span;
      if (a1 <= cut0 || a0 >= cut1) {
        nextList.push(ann);
        return;
      }
      if (a0 < cut0) {
        const left = trimSlice(a0, cut0);
        if (left) nextList.push({ ...ann, id: `ann-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, charStart: left.start, charEnd: left.end, quote: left.quote });
      }
      if (a1 > cut1) {
        const right = trimSlice(cut1, a1);
        if (right) nextList.push({ ...ann, id: `ann-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, charStart: right.start, charEnd: right.end, quote: right.quote });
      }
    });
    return nextList;
  }

  function saveAnnotation(kind, noteText = '', explicitColor = '') {
    if (!pendingSelection || readerBookIdx < 0) return;
    const b = books[readerBookIdx];
    if (!b) return;
    const color = explicitColor || (kind === 'underline' ? (voicePrefs.ulColor || 'black') : (voicePrefs.hlColor || 'orange'));
    if (kind === 'highlight' && explicitColor) {
      voicePrefs.hlColor = explicitColor;
      saveJSON(VOICE_PREF_KEY, voicePrefs);
    } else if (kind === 'underline' && explicitColor) {
      voicePrefs.ulColor = explicitColor;
      saveJSON(VOICE_PREF_KEY, voicePrefs);
    }
    syncActiveColorSwatches();

    const pageNum = pendingSelection.page;
    const leafBody = getLeafBodyEl(pageNum);
    const leafText = leafBody ? leafBody.textContent : '';
    const s0 = pendingSelection.charStart;
    const s1 = pendingSelection.charEnd;

    annotations[b.id] = annotations[b.id] || [];

    if ((kind === 'highlight' || kind === 'underline') && typeof s0 === 'number' && typeof s1 === 'number' && s1 > s0 && leafBody) {
      // Merge existing covered intervals for the same kind on this page
      const sameIntervals = [];
      annotations[b.id].forEach((ann) => {
        if (ann.page === pageNum && ann.kind === kind) {
          const sp = resolveAnnotationCharRange(leafBody, ann);
          if (sp) sameIntervals.push(sp);
        }
      });
      sameIntervals.sort((x, y) => x[0] - y[0]);
      const merged = [];
      sameIntervals.forEach(([x0, x1]) => {
        if (!merged.length || x0 > merged[merged.length - 1][1]) merged.push([x0, x1]);
        else merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], x1);
      });

      // Undo ONLY if 100% of selection [s0, s1] is inside existing covered area; if even 1 letter lies outside, highlight/underline it
      const fullyCovered = merged.some(([m0, m1]) => s0 >= m0 && s1 <= m1);
      annotations[b.id] = subtractCharInterval(annotations[b.id], b.id, pageNum, kind, s0, s1, leafText);

      if (fullyCovered) {
        saveJSON(NOTES_KEY, annotations);
        window.getSelection()?.removeAllRanges();
        els.selBar.classList.remove('show');
        renderReaderSpread();
        showToast(`${kind.toUpperCase()} removed`);
        return;
      }
    }

    annotations[b.id].push({
      id: `ann-${Date.now()}`,
      page: pageNum,
      kind,
      color,
      charStart: s0,
      charEnd: s1,
      quote: pendingSelection.quote,
      note: noteText
    });
    saveJSON(NOTES_KEY, annotations);
    window.getSelection()?.removeAllRanges();
    els.selBar.classList.remove('show');
    renderReaderSpread();
    showToast(`${kind.toUpperCase()} saved`);
  }

  /* ---------------- Continuous Neural Audiobook Engine (Fast Reaction + Word Sync + Zero Random Pause) ---------------- */
  let speaking = false;
  let speechPaused = false;
  let speechQueue = [];
  let speechIdx = 0;
  let currentAudio = null;
  let syncRafId = 0;
  let speechWatchdog = null;
  let prevSpokenEl = null;
  let lastSpokenKey = '';
  const prefetchCache = new Map();

  const ELEVEN_VOICE_IDS = {
    'female-young': 'EXAVITQu4vr4xnSDxMaL',
    'female-mature': 'pFZP5JQG7iQjIQuC4Bku',
    'male-normal': 'cjVigY5qzO86Huf0OWal',
    'male-heavy': 'pNInz6obpgDQGcFmaJgB'
  };

  function convertElevenAlignmentToBoundaries(alignment) {
    if (!alignment || !Array.isArray(alignment.characters) || !Array.isArray(alignment.character_start_times_seconds)) {
      return [];
    }
    const chars = alignment.characters;
    const starts = alignment.character_start_times_seconds;
    const ends = alignment.character_end_times_seconds || starts;
    const boundaries = [];
    let tok = '';
    let tokStart = -1;
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (!ch || /^\s$/.test(ch)) {
        if (tok) {
          const sMs = (starts[tokStart] || 0) * 1000;
          const eMs = (ends[i - 1] || starts[tokStart] || 0) * 1000;
          boundaries.push({
            text: tok,
            offsetMs: sMs,
            durationMs: Math.max(40, eMs - sMs),
            textOffset: tokStart,
            wordLength: tok.length
          });
          tok = '';
          tokStart = -1;
        }
      } else {
        if (tokStart === -1) tokStart = i;
        tok += ch;
      }
    }
    if (tok) {
      const sMs = (starts[tokStart] || 0) * 1000;
      const eMs = (ends[chars.length - 1] || starts[tokStart] || 0) * 1000;
      boundaries.push({
        text: tok,
        offsetMs: sMs,
        durationMs: Math.max(40, eMs - sMs),
        textOffset: tokStart,
        wordLength: tok.length
      });
    }
    return boundaries;
  }

  function clearWordHighlight() {
    if (prevSpokenEl) {
      prevSpokenEl.classList.remove('is-spoken');
      prevSpokenEl = null;
    }
    document.querySelectorAll('.rw.is-spoken').forEach((el) => el.classList.remove('is-spoken'));
    lastSpokenKey = '';
  }

  function highlightSingleWord(pageNum, wordIdx) {
    const key = `${pageNum}:${wordIdx}`;
    if (key === lastSpokenKey) return;
    if (prevSpokenEl) prevSpokenEl.classList.remove('is-spoken');
    const target = document.querySelector(`.rw[data-page="${pageNum}"][data-wi="${wordIdx}"]`);
    if (target) {
      target.classList.add('is-spoken');
      prevSpokenEl = target;
      lastSpokenKey = key;
      const body = target.closest('.page-body');
      if (body) {
        const tr = target.getBoundingClientRect();
        const br = body.getBoundingClientRect();
        if (tr.top < br.top + 8 || tr.bottom > br.bottom - 8) {
          target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      }
    } else {
      prevSpokenEl = null;
      lastSpokenKey = '';
    }
  }

  function buildChunkFromWordNodes(pageNum, wordSpans) {
    const items = [];
    let chunk = [];

    const flushChunk = () => {
      if (!chunk.length) return;
      let cursor = 0;
      const parts = [];
      const offsets = [];
      chunk.forEach((w) => {
        const token = w.textContent;
        if (!token) return;
        const start = cursor;
        const end = start + token.length;
        parts.push(token);
        offsets.push({ wi: Number(w.dataset.wi), start, end });
        cursor = end + 1;
      });
      const text = parts.join(' ');
      chunk = [];
      if (!/[A-Za-z0-9\u0980-\u09FF]/.test(text)) return;

      const isDialogue = text.includes('“') || text.includes('"');
      const isWhisper = /\b(whisper|whispered|murmur|murmured|breathed|hushed)\b/i.test(text);
      items.push({
        pageNum,
        words: offsets.map((o) => o.wi),
        offsets,
        text,
        mode: isWhisper ? 'whisper' : (isDialogue ? 'dialogue' : 'normal')
      });
    };

    wordSpans.forEach((w) => {
      chunk.push(w);
      const txt = w.textContent;
      const lenApprox = chunk.reduce((a, n) => a + n.textContent.length + 1, 0);
      if (/[.!?…”"]$/.test(txt) && (chunk.length >= 7 || lenApprox >= 85)) {
        flushChunk();
      } else if (chunk.length >= 24 || lenApprox >= 220) {
        flushChunk();
      }
    });
    flushChunk();
    return items;
  }

  function buildSpeechQueueFromSpread(startPageNum = null, startWordIdx = null) {
    const leaves = isSpreadMode() ? [els.leftBody, els.rightBody] : [els.leftBody];
    const items = [];
    let passedStart = (startPageNum === null || startWordIdx === null);

    leaves.forEach((leaf, leafOffset) => {
      const pageNum = currentPage + leafOffset;
      if (!passedStart && pageNum < startPageNum) return;
      const blocks = leaf.querySelectorAll('p, h2, h3');
      blocks.forEach((blk) => {
        let wordSpans = Array.from(blk.querySelectorAll('.rw'));
        if (!wordSpans.length) return;

        if (!passedStart && pageNum === startPageNum) {
          const hitIdx = wordSpans.findIndex((w) => Number(w.dataset.wi) >= startWordIdx);
          if (hitIdx === -1) return;
          wordSpans = wordSpans.slice(hitIdx);
          passedStart = true;
        } else if (!passedStart && pageNum > startPageNum) {
          passedStart = true;
        }

        items.push(...buildChunkFromWordNodes(pageNum, wordSpans));
      });
    });

    return items;
  }

  function buildNextSpreadPrewarmChunks(startPageIndex) {
    if (!bookData) return [];
    const spread = isSpreadMode();
    const pagesToPeek = spread ? [startPageIndex, startPageIndex + 1] : [startPageIndex];
    const scratch = document.createElement('div');
    const items = [];

    for (const pIdx of pagesToPeek) {
      const pObj = bookData.pages[pIdx];
      if (!pObj || pObj.isArtwork || !pObj.html) continue;
      scratch.innerHTML = cleanPdfKerning(pObj.html || '');
      tokenizeWordsForVoice(scratch, pIdx);
      const blocks = scratch.querySelectorAll('p, h2, h3');
      blocks.forEach((blk) => {
        const wordSpans = Array.from(blk.querySelectorAll('.rw'));
        if (wordSpans.length) items.push(...buildChunkFromWordNodes(pIdx, wordSpans));
      });
      if (items.length >= 2) break;
    }
    return items.slice(0, 2);
  }

  async function fetchNeuralChunk(item, profile, speed, elevenKey, attempt = 0) {
    const key = `${profile}|${item.mode}|${speed}|${elevenKey ? 'el' : 'edge'}|${item.text}`;
    if (attempt === 0 && prefetchCache.has(key)) return prefetchCache.get(key);

    const promise = (async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8500);
      try {
        if (elevenKey) {
          const vid = ELEVEN_VOICE_IDS[profile] || ELEVEN_VOICE_IDS['female-young'];
          try {
            const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${vid}/with-timestamps`, {
              method: 'POST',
              signal: controller.signal,
              headers: { 'xi-api-key': elevenKey, 'Content-Type': 'application/json' },
              body: JSON.stringify({
                text: item.text,
                model_id: 'eleven_flash_v2_5',
                voice_settings: {
                  stability: 0.56,
                  similarity_boost: 0.80,
                  style: item.mode === 'dialogue' ? 0.30 : 0.16
                }
              })
            });
            if (!res.ok) throw new Error(`ElevenLabs ${res.status}`);
            const elData = await res.json();
            if (!elData.audio_base64) throw new Error('ElevenLabs empty audio');
            const bin = Uint8Array.from(atob(elData.audio_base64), (c) => c.charCodeAt(0));
            const blobUrl = URL.createObjectURL(new Blob([bin], { type: 'audio/mpeg' }));
            const preAudio = new Audio(blobUrl);
            preAudio.preload = 'auto';
            const elBounds = convertElevenAlignmentToBoundaries(elData.alignment);
            return { blobUrl, boundaries: elBounds, audio: preAudio };
          } catch (_) {
            // Fall through cleanly to built-in Neural TTS if quota/rate/auth fails
          }
        }

        const res = await fetch('/api/tts', {
          method: 'POST',
          signal: controller.signal,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: item.text,
            profile,
            mode: item.mode,
            speed
          })
        });
        if (!res.ok) throw new Error(`Neural TTS ${res.status}`);
        const data = await res.json();
        if (!data.audioB64) return { blobUrl: '', boundaries: [], audio: null };
        const bin = Uint8Array.from(atob(data.audioB64), (c) => c.charCodeAt(0));
        const blobUrl = URL.createObjectURL(new Blob([bin], { type: 'audio/mpeg' }));
        const preAudio = new Audio(blobUrl);
        preAudio.preload = 'auto';
        return { blobUrl, boundaries: data.boundaries || [], audio: preAudio };
      } catch (err) {
        if (attempt < 1) {
          prefetchCache.delete(key);
          return fetchNeuralChunk(item, profile, speed, elevenKey, attempt + 1);
        }
        throw err;
      } finally {
        clearTimeout(timeoutId);
      }
    })();

    prefetchCache.set(key, promise);
    if (prefetchCache.size > 48) {
      const oldest = prefetchCache.keys().next().value;
      const oldPromise = prefetchCache.get(oldest);
      prefetchCache.delete(oldest);
      Promise.resolve(oldPromise).then((res) => {
        if (res?.blobUrl) URL.revokeObjectURL(res.blobUrl);
      }).catch(() => { });
    }
    return promise;
  }

  function prewarmCurrentSpread() {
    if (!bookData || navigator.onLine === false) return;
    const items = buildSpeechQueueFromSpread();
    if (!items.length) return;
    const profile = els.vVoiceProfile.value;
    const speed = Number(els.vSpeed.value) || 1.0;
    const elevenKey = els.vElevenKey?.value?.trim() || '';
    items.slice(0, elevenKey ? 1 : 2).forEach((it) => {
      fetchNeuralChunk(it, profile, speed, elevenKey).catch(() => { });
    });
  }

  function alignBoundariesToWords(item, boundaries) {
    if (!boundaries || !boundaries.length || !item.words || !item.words.length) return [];
    const rawTokens = item.text.split(' ');
    const tokData = rawTokens.map((t) => {
      const parts = t.toLowerCase().replace(/[^a-z0-9\u0980-\u09ff]+/g, ' ').trim().split(/\s+/).filter(Boolean);
      const joined = t.toLowerCase().replace(/[^a-z0-9\u0980-\u09ff]/g, '');
      return { parts, joined };
    });

    const mapped = new Array(boundaries.length);
    let ti = 0;
    let pi = 0;

    for (let bi = 0; bi < boundaries.length; bi++) {
      const b = boundaries[bi];
      if (typeof b.textOffset === 'number' && item.offsets && item.offsets.length) {
        const off = b.textOffset;
        let hit = item.offsets[0].wi;
        for (let i = 0; i < item.offsets.length; i++) {
          if (off >= item.offsets[i].start && off <= item.offsets[i].end) { hit = item.offsets[i].wi; break; }
        }
        mapped[bi] = hit;
        continue;
      }

      const bNorm = (b.text || '').toLowerCase().replace(/[^a-z0-9\u0980-\u09ff]/g, '');
      if (!bNorm) {
        mapped[bi] = item.words[Math.min(item.words.length - 1, ti)];
        continue;
      }

      // Check current token or lookahead up to 3 tokens cleanly
      let matched = false;
      for (let look = 0; look <= 3 && ti + look < tokData.length; look++) {
        const td = tokData[ti + look];
        const curPi = look === 0 ? pi : 0;
        if (td.joined === bNorm || (td.parts.length && td.parts.slice(curPi).join('') === bNorm)) {
          ti += look;
          mapped[bi] = item.words[Math.min(item.words.length - 1, ti)];
          ti = Math.min(item.words.length - 1, ti + 1);
          pi = 0;
          matched = true;
          break;
        }
        if (td.parts[curPi] === bNorm || (td.joined && td.joined.includes(bNorm))) {
          ti += look;
          mapped[bi] = item.words[Math.min(item.words.length - 1, ti)];
          if (curPi + 1 < td.parts.length) {
            pi = curPi + 1;
          } else {
            ti = Math.min(item.words.length - 1, ti + 1);
            pi = 0;
          }
          matched = true;
          break;
        }
      }
      if (!matched) {
        mapped[bi] = item.words[Math.min(item.words.length - 1, ti)];
      }
    }
    return mapped;
  }

  function mapBoundaryToWordIdx(item, boundaries, activeBoundaryIdx) {
    if (!item._alignedMap || item._alignedMapFor !== boundaries) {
      item._alignedMap = alignBoundariesToWords(item, boundaries);
      item._alignedMapFor = boundaries;
    }
    if (item._alignedMap && item._alignedMap.length) {
      return item._alignedMap[Math.min(item._alignedMap.length - 1, Math.max(0, activeBoundaryIdx))];
    }
    return item.words[Math.min(item.words.length - 1, Math.max(0, activeBoundaryIdx))];
  }

  function updateVoiceReadyState() {
    if (!els.reader) return;
    els.reader.classList.toggle('voice-ready', Boolean(speaking || els.voicePop.classList.contains('show')));
  }

  let lockedManualVoice = null;
  let manualWordTimer = null;
  let manualKeepAlive = null;

  function pickManualVoice() {
    if (!window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    if (lockedManualVoice && voices.some((v) => v.voiceURI === lockedManualVoice.voiceURI)) {
      return lockedManualVoice;
    }
    const preferred = [
      /ava|samantha|karen|serena|martha|victoria|google us english|natural/i,
      /daniel|arthur|alex|google uk english/i
    ];
    for (const rx of preferred) {
      const hit = voices.find((v) => v.lang?.startsWith('en') && rx.test(v.name));
      if (hit) { lockedManualVoice = hit; return hit; }
    }
    lockedManualVoice = voices.find((v) => v.lang?.startsWith('en') && v.localService)
      || voices.find((v) => v.lang?.startsWith('en'))
      || voices[0];
    return lockedManualVoice;
  }

  if (window.speechSynthesis) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', () => { pickManualVoice(); });
  }

  function clearManualVoiceTimers() {
    if (manualWordTimer) { clearInterval(manualWordTimer); manualWordTimer = null; }
    if (manualKeepAlive) { clearInterval(manualKeepAlive); manualKeepAlive = null; }
  }

  function speakChunkWithManualVoice(item, speed, runId) {
    if (!window.speechSynthesis) {
      stopSpeech(true);
      return;
    }
    clearManualVoiceTimers();
    try { window.speechSynthesis.cancel(); } catch (_) { }

    const utt = new SpeechSynthesisUtterance(item.text);
    const v = pickManualVoice();
    if (v) utt.voice = v;
    utt.lang = v?.lang || 'en-US';
    utt.rate = Math.max(0.75, Math.min(1.4, speed));
    utt.pitch = 1.0;

    let finished = false;
    let gotBoundary = false;

    const doneToNext = () => {
      if (finished) return;
      finished = true;
      clearTimeout(speechWatchdog);
      speechWatchdog = null;
      clearManualVoiceTimers();
      utt.onboundary = null;
      utt.onend = null;
      utt.onerror = null;
      if (speaking && !speechPaused && runId === speechRunId) {
        speakNextChunk(runId);
      }
    };

    utt.onboundary = (ev) => {
      if (!speaking || speechPaused || runId !== speechRunId) return;
      if (typeof ev.charIndex === 'number' && item.offsets && item.offsets.length) {
        gotBoundary = true;
        if (manualWordTimer) { clearInterval(manualWordTimer); manualWordTimer = null; }
        const off = ev.charIndex;
        let hit = item.offsets[0].wi;
        for (let i = 0; i < item.offsets.length; i++) {
          if (off >= item.offsets[i].start && off <= item.offsets[i].end) { hit = item.offsets[i].wi; break; }
          if (item.offsets[i].start > off) break;
          hit = item.offsets[i].wi;
        }
        highlightSingleWord(item.pageNum, hit);
      }
    };

    utt.onend = doneToNext;
    utt.onerror = doneToNext;

    // Anti-hang keepalive & smooth word pacing fallback if browser voice does not emit boundaries
    manualKeepAlive = setInterval(() => {
      if (speaking && !speechPaused && runId === speechRunId && window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }, 3200);

    const estDurMs = Math.max(1200, (item.words.length / (2.6 * speed)) * 1000);
    setTimeout(() => {
      if (finished || gotBoundary || !speaking || speechPaused || runId !== speechRunId) return;
      let cursor = 0;
      const stepMs = Math.max(90, estDurMs / Math.max(1, item.words.length));
      manualWordTimer = setInterval(() => {
        if (finished || gotBoundary || !speaking || speechPaused || runId !== speechRunId) {
          clearInterval(manualWordTimer);
          manualWordTimer = null;
          return;
        }
        cursor = Math.min(item.words.length - 1, cursor + 1);
        highlightSingleWord(item.pageNum, item.words[cursor]);
      }, stepMs);
    }, 280);

    speechWatchdog = setTimeout(doneToNext, Math.max(9000, estDurMs * 1.7 + 3000));
    if (item.words.length) highlightSingleWord(item.pageNum, item.words[0]);
    setTimeout(() => {
      if (finished || !speaking || speechPaused || runId !== speechRunId) return;
      window.speechSynthesis.speak(utt);
    }, 40);
  }

  function stopSpeech(resetUi = true) {
    speechRunId += 1;
    speaking = false;
    speechPaused = false;
    clearTimeout(speechWatchdog);
    speechWatchdog = null;
    clearManualVoiceTimers();
    cancelAnimationFrame(syncRafId);
    if (currentAudio) {
      currentAudio.onplay = null;
      currentAudio.onended = null;
      currentAudio.onerror = null;
      currentAudio.pause();
      currentAudio.src = '';
      currentAudio = null;
    }
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    clearWordHighlight();
    if (resetUi) {
      els.vPlayBtn.textContent = 'PLAY';
      els.rVoiceToggle.classList.remove('active');
    }
    if (soundScapeExp && !soundScapeExp.destroyed) soundScapeExp.setDucked(false);
    updateVoiceReadyState();
  }

  function togglePauseSpeech() {
    if (!speaking) {
      startSpeech();
      return;
    }
    if (!speechPaused) {
      speechPaused = true;
      cancelAnimationFrame(syncRafId);
      clearTimeout(speechWatchdog);
      if (currentAudio) currentAudio.pause();
      else if (window.speechSynthesis?.speaking) window.speechSynthesis.pause();
      if (soundScapeExp && !soundScapeExp.destroyed) soundScapeExp.setDucked(false);
      els.vPlayBtn.textContent = 'RESUME';
    } else {
      speechPaused = false;
      if (soundScapeExp && !soundScapeExp.destroyed) soundScapeExp.setDucked(true);
      els.vPlayBtn.textContent = 'PAUSE';
      if (currentAudio) {
        currentAudio.play().catch(() => {
          if (speaking && !speechPaused) speakNextChunk(speechRunId);
        });
      } else if (window.speechSynthesis?.paused) {
        window.speechSynthesis.resume();
      } else {
        speakNextChunk(speechRunId);
      }
    }
  }

  async function advanceSpeechAcrossPageTurn(runId) {
    if (!speaking || speechPaused || runId !== speechRunId || !bookData) return;
    const step = isSpreadMode() ? 2 : 1;
    let candidate = currentPage + step;
    while (candidate < bookData.pages.length) {
      flipToPage(1, true, 0.5, true);
      // Wait smoothly until the animated flip completes
      await new Promise((resolve) => {
        const startWait = performance.now();
        const checkDone = () => {
          if (!flipState || performance.now() - startWait > 800 || runId !== speechRunId) resolve();
          else requestAnimationFrame(checkDone);
        };
        requestAnimationFrame(checkDone);
      });
      if (!speaking || speechPaused || runId !== speechRunId) return;
      speechQueue = buildSpeechQueueFromSpread();
      speechIdx = 0;
      if (speechQueue.length > 0) {
        speakNextChunk(runId);
        return;
      }
      candidate = currentPage + step;
    }
    stopSpeech(true);
  }

  async function speakNextChunk(runId) {
    if (!speaking || speechPaused || runId !== speechRunId) return;

    if (speechIdx >= speechQueue.length) {
      advanceSpeechAcrossPageTurn(runId);
      return;
    }

    const item = speechQueue[speechIdx++];
    const profile = els.vVoiceProfile.value;
    const speed = Number(els.vSpeed.value) || 1.0;
    const elevenKey = els.vElevenKey?.value?.trim() || '';

    if (item.words.length) highlightSingleWord(item.pageNum, item.words[0]);

    if (navigator.onLine === false) {
      speakChunkWithManualVoice(item, speed, runId);
      return;
    }

    // Sliding lookahead: 1-ahead for ElevenLabs (respects free-tier concurrency limit), 3-ahead for built-in neural TTS
    const aheadCount = elevenKey ? 1 : 3;
    for (let k = 0; k < aheadCount; k++) {
      if (speechIdx + k < speechQueue.length) {
        fetchNeuralChunk(speechQueue[speechIdx + k], profile, speed, elevenKey).catch(() => { });
      }
    }
    if (!elevenKey && speechIdx >= speechQueue.length - 3 && bookData) {
      const step = isSpreadMode() ? 2 : 1;
      const nextP = currentPage + step;
      if (nextP < bookData.pages.length) {
        buildNextSpreadPrewarmChunks(nextP).forEach((it) => {
          fetchNeuralChunk(it, profile, speed, elevenKey).catch(() => { });
        });
      }
    }

    try {
      const payload = await fetchNeuralChunk(item, profile, speed, elevenKey);
      if (!speaking || speechPaused || runId !== speechRunId) return;
      if (!payload || !payload.blobUrl) {
        speakNextChunk(runId);
        return;
      }

      const { blobUrl, boundaries } = payload;
      const audio = payload.audio && payload.audio.paused && payload.audio.currentTime === 0
        ? payload.audio
        : new Audio(blobUrl);
      currentAudio = audio;

      const syncWordLoop = () => {
        if (!speaking || speechPaused || runId !== speechRunId || currentAudio !== audio) return;
        const ms = audio.currentTime * 1000;
        if (boundaries && boundaries.length) {
          let activeBoundaryIdx = 0;
          for (let i = 0; i < boundaries.length; i++) {
            if (ms >= boundaries[i].offsetMs) activeBoundaryIdx = i;
            else break;
          }
          const wordIdx = mapBoundaryToWordIdx(item, boundaries, activeBoundaryIdx);
          if (wordIdx !== undefined) highlightSingleWord(item.pageNum, wordIdx);
        } else if (audio.duration > 0) {
          const frac = Math.min(0.999, audio.currentTime / audio.duration);
          const wordIdx = item.words[Math.floor(frac * item.words.length)];
          if (wordIdx !== undefined) highlightSingleWord(item.pageNum, wordIdx);
        }
        syncRafId = requestAnimationFrame(syncWordLoop);
      };

      let audioFinished = false;
      const finishToNext = () => {
        if (audioFinished) return;
        audioFinished = true;
        clearTimeout(speechWatchdog);
        speechWatchdog = null;
        cancelAnimationFrame(syncRafId);
        if (currentAudio === audio) {
          audio.onplay = null;
          audio.onended = null;
          audio.onerror = null;
          currentAudio = null;
        }
        if (speaking && !speechPaused && runId === speechRunId) speakNextChunk(runId);
      };

      audio.onplay = () => {
        clearTimeout(speechWatchdog);
        const estMs = audio.duration && isFinite(audio.duration)
          ? Math.max(8000, audio.duration * 1500 + 2500)
          : Math.max(12000, item.text.length * 110);
        speechWatchdog = setTimeout(finishToNext, estMs);
        syncRafId = requestAnimationFrame(syncWordLoop);
      };
      audio.onended = finishToNext;
      audio.onerror = finishToNext;

      if (item.words.length) highlightSingleWord(item.pageNum, item.words[0]);
      try {
        await audio.play();
      } catch (playErr) {
        if (!speaking || speechPaused || runId !== speechRunId || playErr?.name === 'AbortError') {
          audio.pause();
          audio.src = '';
          return;
        }
        throw playErr;
      }
      if (!speaking || speechPaused || runId !== speechRunId) {
        audio.pause();
        audio.src = '';
        return;
      }
    } catch (_) {
      if (!speaking || speechPaused || runId !== speechRunId) return;
      // Offline / API unavailable: switch smoothly to consistent built-in browser single-voice fallback so audio is ALWAYS available
      speakChunkWithManualVoice(item, speed, runId);
    }
  }

  function startSpeech(startPageNum = null, startWordIdx = null) {
    stopSpeech(false);
    const runId = speechRunId;
    speaking = true;
    speechPaused = false;
    if (soundScapeExp && !soundScapeExp.destroyed) soundScapeExp.setDucked(true);
    els.vPlayBtn.textContent = 'PAUSE';
    els.rVoiceToggle.classList.add('active');
    updateVoiceReadyState();
    speechQueue = buildSpeechQueueFromSpread(startPageNum, startWordIdx);
    speechIdx = 0;
    if (startPageNum !== null && startWordIdx !== null) {
      highlightSingleWord(startPageNum, startWordIdx);
    }
    speakNextChunk(runId);
  }

  /* ---------------- Drawers & Live Search ---------------- */
  function openDrawer(drawerEl) {
    closeDrawer();
    activeDrawer = drawerEl;
    els.drawerBackdrop.classList.add('open');
    drawerEl.classList.add('open');
    drawerEl.setAttribute('aria-hidden', 'false');
    if (drawerEl === els.drawerIndex) renderIndex();
  }

  function closeDrawer() {
    if (!activeDrawer) return;
    activeDrawer.classList.remove('open');
    activeDrawer.setAttribute('aria-hidden', 'true');
    activeDrawer = null;
    els.drawerBackdrop.classList.remove('open');
  }

  function renderIndex() {
    els.indexList.innerHTML = '';
    books.forEach((b, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'index-card';
      btn.dataset.search = [b.title, b.author, b.series].join('\n').toLowerCase();
      const img = document.createElement('img');
      img.loading = 'lazy';
      img.src = b.coverUrl;
      img.alt = b.title;
      const info = document.createElement('div');
      const h4 = document.createElement('h4');
      h4.style.cssText = 'margin:0 0 3px;font-size:14px;';
      h4.textContent = b.title;
      const p = document.createElement('p');
      p.style.cssText = 'margin:0;font-size:11px;color:var(--muted);';
      p.textContent = `${b.author} · ${b.readable ? 'READABLE' : 'PREVIEW'}`;
      info.append(h4, p);
      const go = document.createElement('span');
      go.className = 'lbl';
      go.style.color = 'var(--rose-red)';
      go.textContent = '→';
      btn.append(img, info, go);
      btn.addEventListener('click', () => {
        closeDrawer();
        pinnedIdx = idx;
        hoveredIdx = idx;
        T = clampTarget(idx);
      });
      els.indexList.appendChild(btn);
    });
    filterIndex();
  }

  // Typing only shows/hides the cards built when the drawer opened.
  function filterIndex() {
    const q = els.indexSearch.value.trim().toLowerCase();
    for (const card of els.indexList.children) card.style.display = !q || card.dataset.search.includes(q) ? '' : 'none';
  }

  /* ---------------- Wire Events ---------------- */
  function wireEvents() {
    window.addEventListener('resize', () => {
      measureGeometry();
      if (readerOpen) {
        cancelActiveFlip();
        renderReaderSpread();
      }
    });

    if (IS_FINE_POINTER) {
      document.body.classList.add('custom-cursor-ready');
      window.addEventListener('pointermove', (e) => {
        mx = e.clientX;
        my = e.clientY;
        cursorVisible = true;
      });
    }

    // Reveal subtle overlay-style scrollbars while scrolling on desktop Chrome/Firefox.
    const scrollTimers = new WeakMap();
    document.addEventListener('scroll', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (!target.matches('.page-body, .view-page, .drawer-body')) return;
      target.classList.add('is-scrolling');
      const prev = scrollTimers.get(target);
      if (prev) clearTimeout(prev);
      scrollTimers.set(target, setTimeout(() => {
        target.classList.remove('is-scrolling');
        scrollTimers.delete(target);
      }, 900));
    }, { capture: true, passive: true });

    els.shelfWrap.addEventListener('pointerleave', (e) => {
      if (e.relatedTarget?.closest?.('.open-ring')) return;
      if (IS_FINE_POINTER && !viewOpen && !readerOpen) {
        hoveredIdx = null;
        lastHoverSoundIdx = -1;
        if (pinnedIdx === null) updateCaptionFor(-1, 1);
      }
    });

    document.addEventListener('click', (e) => {
      if (readerOpen && magEnabled && !activeDrawer) {
        const elUnder = document.elementFromPoint(e.clientX, e.clientY);
        const leaf = elUnder?.closest?.('.page-leaf');
        if (leaf) {
          const bodyEl = leaf.querySelector('.page-body');
          const scrollable = bodyEl && bodyEl.scrollHeight > bodyEl.clientHeight + 2;
          if (!scrollable || e.altKey || e.ctrlKey || e.metaKey) {
            e.preventDefault();
            adjustMagZoom(e.deltaY < 0 ? 0.2 : -0.2);
            return;
          }
        }
      }
      if (viewOpen || readerOpen || activeDrawer) return;
      if (!e.target.closest('.book, .arrow-btn, .topbar, .footer, .open-ring')) {
        pinnedIdx = null;
        hoveredIdx = null;
        lastHoverSoundIdx = -1;
      }
    });

    els.shelfWrap.addEventListener('pointerdown', (e) => {
      if (viewOpen || readerOpen || activeDrawer) return;
      dragging = true;
      dragMoved = false;
      dragStartX = e.clientX;
      dragStartT = T;
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 10) dragMoved = true;
      if (dragMoved) T = clampTarget(dragStartT - dx / (geom.wsBase + geom.gap));
    });

    window.addEventListener('pointerup', () => {
      if (!dragging) return;
      dragging = false;
      if (dragMoved) {
        T = clampTarget(Math.round(T));
        pinnedIdx = T;
        hoveredIdx = T;
        setTimeout(() => { dragMoved = false; }, 40);
      }
    });

    window.addEventListener('wheel', (e) => {
      if (readerOpen && magEnabled && !activeDrawer) {
        const elUnder = document.elementFromPoint(e.clientX, e.clientY);
        const leaf = elUnder?.closest?.('.page-leaf');
        if (leaf) {
          const bodyEl = leaf.querySelector('.page-body');
          const scrollable = bodyEl && bodyEl.scrollHeight > bodyEl.clientHeight + 2;
          if (!scrollable || e.altKey || e.ctrlKey || e.metaKey) {
            e.preventDefault();
            adjustMagZoom(e.deltaY < 0 ? 0.2 : -0.2);
            return;
          }
        }
      }
      if (viewOpen || readerOpen || activeDrawer) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!delta) return;
      T = clampTarget(T + (delta / (geom.wsBase + geom.gap)) * 0.45);
      clearTimeout(wheelSnapTimer);
      wheelSnapTimer = setTimeout(() => {
        T = clampTarget(Math.round(T));
        pinnedIdx = T;
        hoveredIdx = T;
      }, 150);
    }, { passive: false });

    const stepShelf = (delta) => {
      const base = getEffectiveOpenIdx() >= 0 ? getEffectiveOpenIdx() : Math.round(T);
      const next = (base + delta + books.length) % books.length;
      pinnedIdx = next;
      hoveredIdx = next;
      T = clampTarget(next);
      playHardcoverHoverSound();
    };

    els.btnPrev.addEventListener('click', () => stepShelf(-1));
    els.btnNext.addEventListener('click', () => stepShelf(1));
    els.openRing.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = getEffectiveOpenIdx();
      if (idx >= 0) openViewPage(idx);
    });

    els.btnHome.addEventListener('click', restartWebsite);

    const renderOrdersList = () => {
      if (!els.ordersList) return;
      els.ordersList.innerHTML = '';
      if (!orders.length) {
        const empty = document.createElement('p');
        empty.style.cssText = 'margin:0;color:var(--muted);font-size:13px;';
        empty.textContent = 'No book orders sent yet.';
        els.ordersList.appendChild(empty);
        return;
      }
      orders.slice().reverse().forEach((ord) => {
        const card = document.createElement('div');
        card.style.cssText = 'border:1px solid var(--border);padding:10px 12px;display:grid;gap:4px;';
        const hdr = document.createElement('div');
        hdr.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;';
        const t = document.createElement('strong');
        t.style.fontSize = '13px';
        t.textContent = ord.title;
        const st = document.createElement('span');
        st.className = 'lbl';
        st.style.color = 'var(--rose-red)';
        st.textContent = ord.pushSent ? 'SENT TO PHONE' : 'SAVED FOR DHRU';
        hdr.append(t, st);
        card.appendChild(hdr);
        if (ord.author || ord.note) {
          const meta = document.createElement('div');
          meta.style.cssText = 'font-size:11.5px;color:var(--muted);';
          meta.textContent = [ord.author, ord.note].filter(Boolean).join(' · ');
          card.appendChild(meta);
        }
        els.ordersList.appendChild(card);
      });
    };

    const renderPushConfigUI = () => {
      const topic = pushConfig.topic || 'tanya-meghna-dhru-8419';
      if (els.pushStatusTag) {
        els.pushStatusTag.textContent = `PHONE PUSH ACTIVE · ${topic}`;
      }
      if (els.pushTopicInput && !els.pushTopicInput.value) {
        els.pushTopicInput.value = topic;
      }
      if (els.pushServerInput && !els.pushServerInput.value) {
        els.pushServerInput.value = pushConfig.serverUrl || 'https://ntfy.sh';
      }
    };

    const syncPushConfigFromServer = async () => {
      try {
        const res = await fetch('/api/push-config');
        if (res.ok) {
          const data = await res.json();
          if (data.configured && data.topic) {
            pushConfig = data;
            saveJSON(PUSH_CONFIG_KEY, pushConfig);
          }
        }
      } catch (_) { /* ignore offline */ }
      renderPushConfigUI();
    };

    const openOrderDrawer = () => {
      renderOrdersList();
      if (els.pushSetupForm) els.pushSetupForm.style.display = 'none';
      renderPushConfigUI();
      openDrawer(els.drawerOrder);
      syncPushConfigFromServer();
    };

    els.btnEditPushConfig?.addEventListener('click', () => {
      if (!els.pushSetupForm) return;
      const open = els.pushSetupForm.style.display !== 'none';
      els.pushSetupForm.style.display = open ? 'none' : 'grid';
      if (!open) {
        if (els.pushTopicInput) els.pushTopicInput.value = pushConfig.topic || 'tanya-meghna-dhru-8419';
        if (els.pushServerInput) els.pushServerInput.value = pushConfig.serverUrl || 'https://ntfy.sh';
      }
    });

    els.pushSetupForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const rawTopic = (els.pushTopicInput?.value || '').trim().replace(/[^A-Za-z0-9_-]/g, '');
      const rawServer = ((els.pushServerInput?.value || '').trim() || 'https://ntfy.sh').replace(/\/+$/, '');
      if (!rawTopic) {
        showToast('Enter a topic name');
        els.pushTopicInput?.focus();
        return;
      }
      let saved = { configured: true, topic: rawTopic, serverUrl: rawServer };
      try {
        const res = await fetch('/api/push-config', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic: rawTopic, serverUrl: rawServer })
        });
        if (res.ok) saved = await res.json();
      } catch (_) { /* ignore */ }
      pushConfig = saved;
      saveJSON(PUSH_CONFIG_KEY, pushConfig);
      if (els.pushSetupForm) els.pushSetupForm.style.display = 'none';
      renderPushConfigUI();
      showToast(`Push topic saved: ${pushConfig.topic}`);
    });

    els.btnTestPushConfig?.addEventListener('click', async () => {
      try {
        const res = await fetch('/api/push-test', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            topic: pushConfig.topic || 'tanya-meghna-dhru-8419',
            serverUrl: pushConfig.serverUrl || 'https://ntfy.sh'
          })
        });
        const data = await res.json();
        showToast(data.ok ? `Test push sent to ${data.topic || pushConfig.topic}!` : (data.error || 'Push test failed'));
      } catch (_) {
        showToast('Server offline');
      }
    });

    els.navIndex.addEventListener('click', () => openDrawer(els.drawerIndex));
    els.navAdd.addEventListener('click', openOrderDrawer);
    els.menuOrderBook?.addEventListener('click', openOrderDrawer);
    els.navMenu.addEventListener('click', () => openDrawer(els.drawerMenu));

    els.orderForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = $('ordTitle').value.trim();
      const author = $('ordAuthor').value.trim();
      const note = $('ordNote').value.trim();
      if (!title) return;

      const orderRecord = {
        id: `ord-${Date.now()}`,
        title,
        author,
        note,
        requestedAt: new Date().toISOString()
      };

      let pushSent = false;
      try {
        const res = await fetch('/api/order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...orderRecord,
            topic: pushConfig.topic || 'tanya-meghna-dhru-8419',
            serverUrl: pushConfig.serverUrl || 'https://ntfy.sh'
          })
        });
        if (res.ok) {
          const data = await res.json();
          pushSent = Boolean(data.pushSent);
        } else {
          throw new Error(await res.text());
        }
      } catch (error) { console.error("failed to send book order!!", error) }

      orderRecord.pushSent = pushSent;
      orders.push(orderRecord);
      saveJSON(ORDER_KEY, orders);
      renderOrdersList();
      els.orderForm.reset();

      showToast(pushSent ? "Order sent to Dhru's phone!" : 'Order saved for Dhru');
    });
    els.navTheme.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
    els.navFullscreen.addEventListener('click', toggleFullscreen);
    els.btnViewFullscreen.addEventListener('click', toggleFullscreen);
    els.rFullscreen.addEventListener('click', toggleFullscreen);

    els.btnCloseView.addEventListener('click', closeViewPage);

    let vDownX = 0;
    let vDownY = 0;
    let vStartRx = 0;
    let vStartRy = 0;
    let vCaptureId = null;

    const resetViewToSide = () => {
      if (!viewOpen || viewDragging) return;
      viewUserRotated = false;
      applyViewRotation(-3, nearestYawFor(baseViewYaw()));
    };

    els.btnFlipViewCover?.addEventListener('click', () => {
      if (!viewOpen) return;
      viewSideFront = !viewSideFront;
      viewUserRotated = false;
      applyViewRotation(-3, nearestYawFor(baseViewYaw()));
      els.btnFlipViewCover.classList.toggle('active', !viewSideFront);
      playHardcoverHoverSound();
    });

    els.btnOpenBookFromView.addEventListener('pointerdown', (e) => {
      if (!viewOpen) return;
      viewDragging = true;
      viewDragMoved = false;
      vDownX = e.clientX;
      vDownY = e.clientY;
      vStartRx = viewRotX;
      vStartRy = viewRotY;
      els.btnOpenBookFromView.classList.add('is-dragging');
      try {
        els.btnOpenBookFromView.setPointerCapture?.(e.pointerId);
        vCaptureId = e.pointerId;
      } catch (_) { vCaptureId = null; }
    });

    els.btnOpenBookFromView.addEventListener('pointermove', (e) => {
      if (!viewOpen) return;
      if (viewDragging) {
        const dx = e.clientX - vDownX;
        const dy = e.clientY - vDownY;
        if (Math.hypot(dx, dy) > 6) {
          viewDragMoved = true;
          viewUserRotated = true;
        }
        if (viewDragMoved) {
          const w = Math.max(220, els.viewBookCard.offsetWidth || 280);
          applyViewRotation(vStartRx - (dy / w) * 75, vStartRy + (dx / w) * 180);
        }
      } else if (!viewUserRotated && IS_FINE_POINTER) {
        const rect = els.btnOpenBookFromView.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          applyViewRotation(-3 - ny * 9, baseViewYaw() + nx * 16);
        }
      }
    });

    const endViewDrag = (e) => {
      if (!viewDragging) return;
      viewDragging = false;
      els.btnOpenBookFromView.classList.remove('is-dragging');
      if (vCaptureId !== null) {
        try { els.btnOpenBookFromView.releasePointerCapture?.(vCaptureId); } catch (_) { }
        vCaptureId = null;
      }
      if (viewDragMoved && e) {
        const r = els.btnOpenBookFromView.getBoundingClientRect();
        const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        if (outside || e.pointerType === 'touch') resetViewToSide();
      }
    };
    window.addEventListener('pointerup', endViewDrag);
    window.addEventListener('pointercancel', () => endViewDrag());

    els.btnOpenBookFromView.addEventListener('pointerleave', () => {
      if (!viewDragging) resetViewToSide();
    });

    els.btnOpenBookFromView.addEventListener('click', (e) => {
      if (viewDragMoved) {
        viewDragMoved = false;
        e.preventDefault();
        return;
      }
      burnOpenBookToReader(viewBookIdx, false);
    });

    els.btnStartRead.addEventListener('click', () => burnOpenBookToReader(viewBookIdx, false, false));
    els.btnStartSoundscape?.addEventListener('click', () => burnOpenBookToReader(viewBookIdx, false, true));
    els.btnRestartRead.addEventListener('click', () => burnOpenBookToReader(viewBookIdx, true, false));

    els.rBack.addEventListener('click', closeReaderToView);
    els.rPrevPage.addEventListener('click', () => flipToPage(-1, true, 0.5));
    els.rNextPage.addEventListener('click', () => flipToPage(1, true, 0.5));
    els.rRange.addEventListener('input', () => {
      cancelActiveFlip();
      currentPage = Math.max(0, Number(els.rRange.value) - 1);
      renderReaderSpread();
    });
    els.rChapters.addEventListener('click', () => openDrawer(els.drawerChapters));
    els.rNotes.addEventListener('click', () => { renderAnnotationsDrawer(); openDrawer(els.drawerAnnotations); });
    els.rFontDec.addEventListener('click', () => {
      readerFontSize = Math.max(13, readerFontSize - 1);
      els.bookSpread.style.setProperty('--reader-fs', `${readerFontSize}px`);
    });
    els.rFontInc.addEventListener('click', () => {
      readerFontSize = Math.min(24, readerFontSize + 1);
      els.bookSpread.style.setProperty('--reader-fs', `${readerFontSize}px`);
    });
    els.rSoundToggle.addEventListener('click', async () => {
      const book = books[readerBookIdx];
      if (!book || !hasSoundscape(book.id)) {
        showToast('No soundscape for this book');
        return;
      }
      if (soundscapeLoading) return;
      if (soundScapeExp && !soundScapeExp.destroyed) {
        destroySoundscape(320);
        showToast('Soundscape off');
        return;
      }
      if (!bookData) return;
      const spread = isSpreadMode();
      const total = bookData.pages.length;
      const leftIdx = spread && currentPage % 2 === 1 ? Math.max(0, currentPage - 1) : currentPage;
      const rightIdx = spread ? Math.min(total - 1, leftIdx + 1) : leftIdx;
      try {
        const started = await initSoundscapeSingleton(
          book,
          leftIdx,
          rightIdx,
          bookData.pages[leftIdx],
          bookData.pages[rightIdx]
        );
        if (started?.label) showToast(`Soundscape · ${started.label}`);
      } catch (err) {
        showToast(err?.message || 'Soundscape audio unavailable');
      }
    });
    els.rThemeToggle.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
    els.rMagToggle.addEventListener('click', () => {
      magEnabled = !magEnabled;
      els.rMagToggle.classList.toggle('active', magEnabled);
      if (!magEnabled) els.magLoupe.classList.remove('is-active');
    });
    els.rBookmark.addEventListener('click', () => {
      const b = books[readerBookIdx];
      if (!b) return;
      progressMap[b.id] = currentPage;
      saveJSON(PROGRESS_KEY, progressMap);
      showToast(`Bookmarked Page ${currentPage + 1}`);
    });
    const toggleShortcutModal = (force) => {
      if (!els.shortcutModal) return;
      const open = typeof force === 'boolean' ? force : !els.shortcutModal.classList.contains('show');
      els.shortcutModal.classList.toggle('show', open);
    };
    els.rShortcuts?.addEventListener('click', () => toggleShortcutModal());
    els.scClose?.addEventListener('click', () => toggleShortcutModal(false));

    // Global first-gesture audio unlock so hover, cover rub, select & page-flip SFX always play audibly
    const unlockAudio = () => { ensureAudio(); };
    window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
    window.addEventListener('touchstart', unlockAudio, { capture: true, passive: true });
    window.addEventListener('keydown', unlockAudio, { capture: true, passive: true });

    let pagePointerActive = false;
    let pageDownX = 0;
    let pageDownY = 0;
    let pageLastX = 0;
    let pageLastT = 0;
    let pageVelX = 0;
    let pageDownTime = 0;
    let hadSelOnDown = false;
    let interactiveFlipActive = false;
    let interactiveFlipDir = 0;

    let capturedPointerId = null;

    els.bookSpread.addEventListener('pointerdown', (e) => {
      if (!readerOpen || !bookData) return;
      pagePointerActive = true;
      pageDownX = e.clientX;
      pageDownY = e.clientY;
      pageLastX = e.clientX;
      pageLastT = performance.now();
      pageVelX = 0;
      pageDownTime = pageLastT;
      hadSelOnDown = Boolean(window.getSelection()?.toString().trim());
      interactiveFlipActive = false;
      interactiveFlipDir = 0;

      const spreadRect = getSpreadRect();
      const relX = (e.clientX - spreadRect.left) / spreadRect.width;
      const relY = (e.clientY - spreadRect.top) / spreadRect.height;
      const downOnWord = Boolean(e.target.closest?.('.rw'));
      const inCornerOrEdgeGrip =
        !downOnWord &&
        (relX < 0.22 || relX > 0.78 || ((relY < 0.16 || relY > 0.84) && (relX < 0.44 || relX > 0.56)));

      if (inCornerOrEdgeGrip) {
        els.reader.classList.remove('selecting-text');
        window.getSelection()?.removeAllRanges();
        selectingText = false;
        interactiveFlipDir = relX > 0.5 ? 1 : -1;
        try {
          els.bookSpread.setPointerCapture?.(e.pointerId);
          capturedPointerId = e.pointerId;
        } catch (_) { capturedPointerId = null; }
      } else {
        selectingText = true;
        els.reader.classList.add('selecting-text');
      }
      els.magLoupe.classList.remove('is-active');
    });

    window.addEventListener('pointermove', (e) => {
      if (!pagePointerActive || !readerOpen) return;
      const now = performance.now();
      const dt = Math.max(1, now - pageLastT);
      pageVelX = (e.clientX - pageLastX) / dt;
      pageLastX = e.clientX;
      pageLastT = now;

      const dx = e.clientX - pageDownX;
      const dy = e.clientY - pageDownY;
      const spreadRect = getSpreadRect();
      const vy = Math.max(0.04, Math.min(0.96, (e.clientY - spreadRect.top) / spreadRect.height));

      if (!interactiveFlipActive) {
        const horizDominant = Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.25;
        if (!IS_FINE_POINTER && horizDominant && Math.abs(dx) > 16 && !window.getSelection()?.toString()) {
          interactiveFlipDir = dx < 0 ? 1 : -1;
          interactiveFlipActive = true;
        } else if (interactiveFlipDir !== 0 && Math.abs(dx) > 10 && ((interactiveFlipDir > 0 && dx < 0) || (interactiveFlipDir < 0 && dx > 0))) {
          interactiveFlipActive = true;
        }
        if (interactiveFlipActive) {
          e.preventDefault?.();
          selectingText = false;
          els.reader.classList.remove('selecting-text');
          window.getSelection()?.removeAllRanges();
          if (capturedPointerId === null) {
            try {
              els.bookSpread.setPointerCapture?.(e.pointerId);
              capturedPointerId = e.pointerId;
            } catch (_) { capturedPointerId = null; }
          }
          const st = prepareFlip(interactiveFlipDir, vy, false, true);
          if (!st) {
            interactiveFlipActive = false;
            return;
          }
          playHardcoverHoverSound();
        }
      }

      if (interactiveFlipActive && flipState) {
        e.preventDefault?.();
        flipState.dy = dy;
        const rawP = (flipState.dir > 0 ? -dx : dx) / flipState.travel;
        applyFlipPose(flipState, Math.max(0.005, Math.min(0.985, rawP)));
      }
    }, { passive: false });

    window.addEventListener('pointercancel', () => {
      if (capturedPointerId !== null) {
        try { els.bookSpread.releasePointerCapture?.(capturedPointerId); } catch (_) { }
        capturedPointerId = null;
      }
      pagePointerActive = false;
      interactiveFlipActive = false;
      selectingText = false;
      els.reader.classList.remove('selecting-text');
      if (flipState) animateFlipFromCurrent(false, 260, true);
    });

    window.addEventListener('pointerup', (e) => {
      if (capturedPointerId !== null) {
        try { els.bookSpread.releasePointerCapture?.(capturedPointerId); } catch (_) { }
        capturedPointerId = null;
      }
      if (selectingText) {
        selectingText = false;
        els.reader.classList.remove('selecting-text');
      }
      if (!readerOpen) {
        pagePointerActive = false;
        return;
      }

      if (interactiveFlipActive && flipState) {
        pagePointerActive = false;
        interactiveFlipActive = false;
        const flickCommit =
          (flipState.dir > 0 && pageVelX < -0.32 && flipState.progress > 0.06) ||
          (flipState.dir < 0 && pageVelX > 0.32 && flipState.progress > 0.06);
        const commit = flipState.progress > (flipState.spread ? 0.22 : 0.16) || flickCommit;
        const flung = Math.abs(pageVelX) > 0.32;
        animateFlipFromCurrent(commit, commit ? (flipState.spread ? 640 : 500) : 420, true, flung ? easeFlick : easeTurn);
        return;
      }

      const wasPageDown = pagePointerActive;
      pagePointerActive = false;

      setTimeout(() => {
        const sel = window.getSelection();
        const text = sel ? sel.toString().trim() : '';
        if (text.length >= 1 && sel.anchorNode && els.bookSpread.contains(sel.anchorNode)) {
          const range = sel.getRangeAt(0);
          const startNode = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
          const startWordEl = startNode?.closest?.('.rw');
          const leaf = (startNode || sel.anchorNode.parentElement)?.closest('.page-leaf');
          const pIdx = leaf?.id === 'pageRight' ? currentPage + 1 : currentPage;
          const leafBody = getLeafBodyEl(pIdx);
          const { charStart, charEnd } = getAbsCharRange(leafBody, range);
          const rect = range.getBoundingClientRect();
          pendingSelection = {
            page: pIdx,
            quote: text,
            charStart,
            charEnd,
            wordPage: startWordEl ? Number(startWordEl.dataset.page) : pIdx,
            wordIdx: startWordEl ? Number(startWordEl.dataset.wi) : 0
          };
          syncActiveColorSwatches();
          els.selBar.classList.add('show');
          const barW = els.selBar.offsetWidth || 320;
          const barH = els.selBar.offsetHeight || 40;
          const isTouch = window.innerWidth <= 768 || window.matchMedia?.('(pointer: coarse)').matches;
          els.selBar.style.left = `${Math.max(10, Math.min(window.innerWidth - barW - 10, rect.left + rect.width / 2 - barW / 2))}px`;
          if (isTouch) {
            const belowTop = rect.bottom + 14;
            const maxTop = window.innerHeight - barH - 76;
            els.selBar.style.top = `${Math.max(58, Math.min(maxTop, belowTop))}px`;
          } else {
            els.selBar.style.top = `${Math.max(58, rect.top - barH - 8)}px`;
          }
          return;
        }
        const tgtEl = e.target && e.target.nodeType === 1 ? e.target : (e.target && e.target.parentElement ? e.target.parentElement : null);
        if (!tgtEl || !tgtEl.closest('.sel-bar')) els.selBar.classList.remove('show');

        if (wasPageDown && tgtEl && tgtEl.closest('.book-spread')) {
          const dx = e.clientX - pageDownX;
          const dy = e.clientY - pageDownY;
          const dt = performance.now() - pageDownTime;
          const spreadRect = getSpreadRect();
          const vy = Math.max(0.04, Math.min(0.96, (e.clientY - spreadRect.top) / spreadRect.height));

          // Click any word while Voice assistant is open or playing -> read from that exact word forward!
          if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && dt < 300 && !hadSelOnDown) {
            const clickedWord = tgtEl.closest('.rw');
            if (clickedWord && (speaking || els.voicePop.classList.contains('show'))) {
              const wp = Number(clickedWord.dataset.page);
              const wi = Number(clickedWord.dataset.wi);
              startSpeech(wp, wi);
              return;
            }
          }

          if (Math.abs(dx) > 48 && dt < 650) {
            flipToPage(dx < 0 ? 1 : -1, true, vy);
          } else if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && dt < 300 && !hadSelOnDown) {
            const relX = (e.clientX - spreadRect.left) / spreadRect.width;
            const nextMinX = isSpreadMode() ? 0.5 : 0.32;
            if (relX < 0.32) flipToPage(-1, true, vy);
            else if (relX >= nextMinX) flipToPage(1, true, vy);
          }
        }
      }, 20);
    });

    syncActiveColorSwatches();
    let selChangeTimer = null;
    document.addEventListener('selectionchange', () => {
      if (!readerOpen) return;
      clearTimeout(selChangeTimer);
      selChangeTimer = setTimeout(() => {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed || !sel.toString().trim()) return;
        const anchorNode = sel.anchorNode;
        const bodyEl = anchorNode?.nodeType === 1 ? anchorNode.closest?.('.page-body') : anchorNode?.parentElement?.closest?.('.page-body');
        if (!bodyEl) return;
        document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
      }, 220);
    });
    els.actUnderline.addEventListener('click', () => saveAnnotation('underline'));
    els.actHighlight.addEventListener('click', () => saveAnnotation('highlight'));
    els.hlSwatches.addEventListener('click', (e) => {
      const sw = e.target.closest('[data-hl-color]');
      if (!sw) return;
      saveAnnotation('highlight', '', sw.dataset.hlColor);
    });
    els.ulSwatches.addEventListener('click', (e) => {
      const sw = e.target.closest('[data-ul-color]');
      if (!sw) return;
      saveAnnotation('underline', '', sw.dataset.ulColor);
    });
    els.actSpeakFrom.addEventListener('click', () => {
      if (!pendingSelection) return;
      const wp = pendingSelection.wordPage ?? pendingSelection.page;
      const wi = pendingSelection.wordIdx ?? 0;
      window.getSelection()?.removeAllRanges();
      els.selBar.classList.remove('show');
      startSpeech(wp, wi);
    });
    els.actAddNote.addEventListener('click', () => {
      if (!pendingSelection) return;
      els.noteExcerpt.textContent = pendingSelection.quote;
      els.noteInput.value = '';
      els.noteModal.classList.add('show');
      els.noteInput.focus();
    });
    $('noteCancel').addEventListener('click', () => els.noteModal.classList.remove('show'));
    $('noteSave').addEventListener('click', () => {
      els.noteModal.classList.remove('show');
      saveAnnotation('note', els.noteInput.value.trim());
    });

    els.vVoiceProfile.value = voicePrefs.profile;
    els.vSpeed.value = String(voicePrefs.speed);
    els.vSpeedVal.textContent = `${Number(voicePrefs.speed).toFixed(2)}×`;
    if (els.vElevenKey) els.vElevenKey.value = voicePrefs.elevenKey || '';

    els.rVoiceToggle.addEventListener('click', () => {
      const opening = !els.voicePop.classList.contains('show');
      els.voicePop.classList.toggle('show');
      updateVoiceReadyState();
      if (opening) prewarmCurrentSpread();
    });
    els.bookSpread.addEventListener('click', (e) => {
      if (!readerOpen || interactiveFlipActive || dragMoved) return;
      const sel = window.getSelection()?.toString().trim();
      if (sel) return;
      const clickedWord = e.target?.closest?.('.rw');
      if (clickedWord && (speaking || els.voicePop.classList.contains('show'))) {
        const wp = Number(clickedWord.dataset.page);
        const wi = Number(clickedWord.dataset.wi);
        // Avoid double-firing if pointerup just started this exact word within 120ms
        if (lastSpokenKey !== `${wp}:${wi}` || !speaking) {
          startSpeech(wp, wi);
        }
      }
    });
    els.vClosePop.addEventListener('click', () => {
      els.voicePop.classList.remove('show');
      updateVoiceReadyState();
    });
    els.vPlayBtn.addEventListener('click', togglePauseSpeech);
    els.vStopBtn.addEventListener('click', () => stopSpeech(true));
    els.vVoiceProfile.addEventListener('change', () => {
      voicePrefs.profile = els.vVoiceProfile.value;
      saveJSON(VOICE_PREF_KEY, voicePrefs);
      if (speaking) startSpeech();
    });
    els.vSpeed.addEventListener('input', () => {
      voicePrefs.speed = Number(els.vSpeed.value);
      els.vSpeedVal.textContent = `${voicePrefs.speed.toFixed(2)}×`;
      saveJSON(VOICE_PREF_KEY, voicePrefs);
    });
    els.vElevenKey?.addEventListener('change', () => {
      voicePrefs.elevenKey = els.vElevenKey.value.trim();
      saveJSON(VOICE_PREF_KEY, voicePrefs);
    });

    window.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target;
      if (t && (t.matches?.('input, textarea, select') || t.isContentEditable)) {
        if (e.key === 'Escape') {
          if (els.noteModal.classList.contains('show')) els.noteModal.classList.remove('show');
          else closeDrawer();
        }
        return;
      }

      const key = e.key.toLowerCase();
      if (e.key === 'Escape') {
        if (els.shortcutModal?.classList.contains('show')) toggleShortcutModal(false);
        else if (els.noteModal.classList.contains('show')) els.noteModal.classList.remove('show');
        else if (els.voicePop.classList.contains('show')) { els.voicePop.classList.remove('show'); updateVoiceReadyState(); }
        else if (activeDrawer) closeDrawer();
        else if (readerOpen) closeReaderToView();
        else if (viewOpen) closeViewPage();
        else { pinnedIdx = null; hoveredIdx = null; }
        return;
      }

      if (key === 'f' && !e.repeat) {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (readerOpen) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); flipToPage(-1, true); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); flipToPage(1, true); }
        else if (e.key === '=' || e.key === '+' || e.code === 'Equal' || e.code === 'NumpadAdd') { e.preventDefault(); adjustMagZoom(0.2); }
        else if (e.key === '-' || e.key === '_' || e.code === 'Minus' || e.code === 'NumpadSubtract') { e.preventDefault(); adjustMagZoom(-0.2); }
        else if (e.code === 'Space' && !e.repeat) {
          e.preventDefault();
          togglePauseSpeech();
        } else if (key === 's' && !e.repeat) {
          e.preventDefault();
          stopSpeech(true);
          showToast('Voice stopped');
        } else if (key === 'm' && !e.repeat) {
          e.preventDefault();
          els.rSoundToggle?.click();
        } else if (key === 'z' && !e.repeat) {
          e.preventDefault();
          els.rMagToggle?.click();
          showToast(magEnabled ? 'Magnifier enabled' : 'Magnifier off');
        } else if (key === 'b' && !e.repeat) {
          e.preventDefault();
          els.rBookmark?.click();
        } else if (key === 'c' && !e.repeat) {
          e.preventDefault();
          if (activeDrawer === els.drawerChapters) closeDrawer();
          else openDrawer(els.drawerChapters);
        } else if (key === 'n' && !e.repeat) {
          e.preventDefault();
          if (activeDrawer === els.drawerAnnotations) closeDrawer();
          else { renderAnnotationsDrawer(); openDrawer(els.drawerAnnotations); }
        } else if (key === 'v' && !e.repeat) {
          e.preventDefault();
          els.rVoiceToggle?.click();
        } else if ((e.key === '?' || (e.key === '/' && e.shiftKey)) && !e.repeat) {
          e.preventDefault();
          toggleShortcutModal();
        }
      } else if (!viewOpen && !activeDrawer) {
        if (e.key === 'ArrowLeft') stepShelf(-1);
        if (e.key === 'ArrowRight') stepShelf(1);
        if (e.key === 'Enter') {
          const idx = getEffectiveOpenIdx();
          if (idx >= 0) openViewPage(idx);
        }
      }
    });

    els.drawerBackdrop.addEventListener('click', closeDrawer);
    document.querySelectorAll('[data-close-drawer]').forEach((b) => b.addEventListener('click', closeDrawer));
    els.indexSearch.addEventListener('input', filterIndex);

    const doExport = async () => {
      const exported = await Promise.all(books.map(async (b) => {
        const out = bookForStorage(b);
        if (b._coverKey) out.coverUrl = await blobToDataUrl(await (await fetch(b.coverUrl)).blob());
        return out;
      }));
      const blob = new Blob([JSON.stringify({ owner: 'Tanya (মেঘনা)', books: exported, progressMap, annotations }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'tanya-meghna-library.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Library exported');
    };
    const doReset = () => {
      books = structuredClone(defaultBooks);
      saveJSON(SHELF_KEY, []);
      coverDb('readwrite', (st) => st.clear()).catch(() => { });
      buildShelf();
      closeDrawer();
      showToast('Restored default shelf');
    };
    [els.btnExport, els.menuExport].filter(Boolean).forEach((b) => b.addEventListener('click', doExport));
    [els.btnImportTrigger, els.menuImport].filter(Boolean).forEach((b) => b.addEventListener('click', () => els.importInput?.click()));
    els.menuReset.addEventListener('click', doReset);
    els.importInput.addEventListener('change', async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        if (Array.isArray(data.books) && data.books.length) {
          books = mergeShelf(data.books);
          await hydrateCovers(books);
          saveShelf();
          if (data.progressMap) { progressMap = data.progressMap; saveJSON(PROGRESS_KEY, progressMap); }
          if (data.annotations) { annotations = data.annotations; saveJSON(NOTES_KEY, annotations); }
          buildShelf();
          closeDrawer();
          showToast('Library imported');
        }
      } catch (_) { showToast('Invalid JSON'); }
      els.importInput.value = '';
    });
  }

  /* ---------------- Boot ---------------- */
  initPaperNoiseTexture();
  applyTheme(loadJSON(THEME_KEY, 'dark'));
  runIntro();
  Promise.all([loadShelf(), loadSoundscapeIndex()]).then(() => {
    measureGeometry();
    buildShelf();
    wireEvents();
    requestAnimationFrame(tick);
  });
})();
