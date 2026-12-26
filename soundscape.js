(() => {
  'use strict';

  /**
   * Decoupled, lazy-loaded SoundScapeExp singleton engine.
   *
   * - Never instantiated until the user explicitly opens a book with Soundscape
   *   or toggles the reader's background soundscape button ON.
   * - Loads & decodes only the active chapter/page stem (not the full book).
   * - Schedules smooth ease-in -> steady -> ease-out -> loop envelopes using
   *   AudioBufferSourceNode + GainNode (works reliably on iOS Safari where
   *   <audio>.volume is read-only).
   * - Crossfades cleanly when the live page/chapter crosses into a new scene.
   * - Calling destroy() aborts in-flight fetches, stops & disconnects all audio
   *   nodes, drops every AudioBuffer reference, and leaves the shared foley
   *   AudioContext intact.
   */
  class SoundScapeExp {
    constructor({ manifestUrl, getAudioContext, onStateChange, ducked = false, timeoutMs = 15000 }) {
      this.manifestUrl = manifestUrl;
      this.getAudioContext = getAudioContext;
      this.onStateChange = typeof onStateChange === 'function' ? onStateChange : () => {};
      this.timeoutMs = timeoutMs;

      this.manifest = null;
      this.ctx = null;
      this.ambientBus = null;
      this.duckNode = null;

      this.activeDeck = null;
      this.outgoingDecks = new Set();
      this.currentStemId = null;
      this.currentCue = null;

      this.ducked = Boolean(ducked);
      this.destroyed = false;
      this.transitionId = 0;
      this.scrubTimer = null;
      this.abortCtrl = null;
      this.cleanupTimer = null;
      this.compiledOverrides = [];
      this.sortedCues = [];
    }

    _emit(payload) {
      if (this.destroyed && payload.status !== 'destroyed') return;
      try { this.onStateChange(payload); } catch (_) { /* ignore */ }
    }

    _ensureGraph() {
      const ctx = this.getAudioContext();
      if (!ctx) throw new Error('Web Audio API is unavailable in this browser.');
      this.ctx = ctx;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => { /* user gesture handles resume */ });
      }
      if (!this.ambientBus) {
        this.duckNode = ctx.createGain();
        this.ambientBus = ctx.createGain();
        const duckTarget = this.ducked ? (this.manifest?.duckGain ?? 0.28) : 1;
        this.duckNode.gain.setValueAtTime(duckTarget, ctx.currentTime);
        const masterVol = this.manifest?.defaultGain ?? 0.45;
        this.ambientBus.gain.setValueAtTime(masterVol, ctx.currentTime);
        this.duckNode.connect(this.ambientBus);
        this.ambientBus.connect(ctx.destination);
      }
      return ctx;
    }

    _buildFetchSignal(parentSignal) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), this.timeoutMs);
      const onParentAbort = () => ctrl.abort();
      if (parentSignal) {
        if (parentSignal.aborted) ctrl.abort();
        else parentSignal.addEventListener('abort', onParentAbort, { once: true });
      }
      return {
        signal: ctrl.signal,
        cleanup: () => {
          clearTimeout(timer);
          if (parentSignal) parentSignal.removeEventListener('abort', onParentAbort);
        }
      };
    }

    async _loadManifest(signal) {
      const { signal: sig, cleanup } = this._buildFetchSignal(signal);
      try {
        const res = await fetch(this.manifestUrl, { signal: sig });
        if (!res.ok) throw new Error(`Manifest not found (${res.status})`);
        const data = await res.json();
        if (!data || !data.stems || !Array.isArray(data.cues)) {
          throw new Error('Invalid soundscape manifest');
        }
        this.manifest = data;
        this.sortedCues = [...data.cues].sort((a, b) => (a.fromPage || 0) - (b.fromPage || 0));
        this.compiledOverrides = (data.overrides || [])
          .map((ov) => {
            try {
              return {
                regex: new RegExp(ov.chapterMatch, 'i'),
                stem: ov.stem,
                priority: Number(ov.priority || 0),
                fadeMs: ov.fadeMs
              };
            } catch (_) {
              return null;
            }
          })
          .filter(Boolean)
          .sort((a, b) => b.priority - a.priority);
        return data;
      } finally {
        cleanup();
      }
    }

    resolveCue(leftIdx, rightIdx, leftPage, rightPage) {
      if (!this.manifest) return null;
      const spreadRight = typeof rightIdx === 'number' && rightIdx >= leftIdx ? rightIdx : leftIdx;
      const activeChapter = (rightPage?.chapter && rightPage.chapter !== 'Front Matter')
        ? rightPage.chapter
        : (leftPage?.chapter || rightPage?.chapter || '');

      for (const ov of this.compiledOverrides) {
        if (ov.regex.test(activeChapter) && this.manifest.stems[ov.stem]) {
          return {
            stemId: ov.stem,
            stem: this.manifest.stems[ov.stem],
            fadeMs: ov.fadeMs ?? this.manifest.defaultFadeMs ?? 2800
          };
        }
      }

      let matched = null;
      for (const cue of this.sortedCues) {
        if ((cue.fromPage || 0) <= spreadRight) matched = cue;
        else break;
      }
      if (!matched && this.sortedCues.length) matched = this.sortedCues[0];
      if (!matched || !this.manifest.stems[matched.stem]) return null;

      return {
        stemId: matched.stem,
        stem: this.manifest.stems[matched.stem],
        fadeMs: matched.fadeMs ?? this.manifest.defaultFadeMs ?? 2800
      };
    }

    async _fetchAndDecodeStem(stem, onProgress, parentSignal) {
      const ctx = this._ensureGraph();
      const { signal, cleanup } = this._buildFetchSignal(parentSignal);
      try {
        const res = await fetch(stem.src, { signal });
        if (!res.ok) {
          const name = (stem.src || '').split('/').pop() || 'audio stem';
          throw new Error(`Missing audio stem: ${name} (${res.status})`);
        }

        let arrayBuf;
        const totalBytes = Number(res.headers.get('Content-Length') || 0);
        if (res.body && typeof res.body.getReader === 'function' && totalBytes > 0) {
          const reader = res.body.getReader();
          const chunks = [];
          let received = 0;
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            received += value.byteLength;
            if (onProgress) onProgress(Math.min(0.82, (received / totalBytes) * 0.82));
          }
          const merged = new Uint8Array(received);
          let offset = 0;
          for (const chunk of chunks) {
            merged.set(chunk, offset);
            offset += chunk.byteLength;
          }
          arrayBuf = merged.buffer;
        } else {
          if (onProgress) onProgress(0.35);
          arrayBuf = await res.arrayBuffer();
          if (onProgress) onProgress(0.75);
        }

        if (this.destroyed || parentSignal?.aborted) {
          throw new DOMException('Aborted', 'AbortError');
        }

        if (onProgress) onProgress(0.86);
        const buffer = await ctx.decodeAudioData(arrayBuf.slice(0));
        if (onProgress) onProgress(1);
        return buffer;
      } finally {
        cleanup();
      }
    }

    _scheduleCycle(deck, fadeInOverrideSec = null) {
      if (this.destroyed || deck.stopped || !this.ctx || !deck.buffer) return;
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const dur = Math.max(0.25, deck.buffer.duration);
      const targetGain = Math.max(0.01, Math.min(1, Number(deck.stem.gain ?? 0.88)));

      const reqIn = fadeInOverrideSec ?? ((this.manifest?.easeInMs ?? 2400) / 1000);
      const reqOut = (this.manifest?.easeOutMs ?? 2400) / 1000;
      const fadeInSec = Math.min(reqIn, dur * 0.38);
      const fadeOutSec = Math.min(reqOut, dur * 0.38);

      const src = ctx.createBufferSource();
      src.buffer = deck.buffer;
      src.connect(deck.gainNode);

      const g = deck.gainNode.gain;
      g.cancelScheduledValues(now);
      g.setValueAtTime(0.0001, now);
      // Smooth ease-in curve from near-silence to target gain
      g.exponentialRampToValueAtTime(targetGain, now + Math.max(0.08, fadeInSec));

      // Hold steady, then smoothly ease out at the end of the track before looping
      const outStart = Math.max(now + fadeInSec + 0.02, now + dur - fadeOutSec);
      g.setValueAtTime(targetGain, outStart);
      g.exponentialRampToValueAtTime(0.0001, now + dur);

      deck.source = src;
      let cycleAdvanced = false;
      const advanceLoop = () => {
        if (cycleAdvanced || this.destroyed || deck.stopped || deck.fadingOut) return;
        cycleAdvanced = true;
        clearTimeout(deck.loopTimer);
        deck.loopTimer = null;
        try { src.onended = null; src.disconnect(); } catch (_) { /* ignore */ }
        this._scheduleCycle(deck);
      };

      src.onended = advanceLoop;
      deck.loopTimer = setTimeout(advanceLoop, Math.max(200, dur * 1000 - 30));

      try {
        src.start(now);
      } catch (_) {
        advanceLoop();
      }
    }

    _fadeOutAndReleaseDeck(deck, fadeMs = 2600) {
      if (!deck || deck.stopped) return;
      deck.fadingOut = true;
      clearTimeout(deck.loopTimer);
      deck.loopTimer = null;
      this.outgoingDecks.add(deck);

      const ctx = this.ctx;
      const fadeSec = Math.max(0.08, fadeMs / 1000);
      if (ctx && deck.gainNode) {
        const now = ctx.currentTime;
        const g = deck.gainNode.gain;
        const cur = Math.max(0.0001, Number(g.value || 0.0001));
        g.cancelScheduledValues(now);
        g.setValueAtTime(cur, now);
        g.exponentialRampToValueAtTime(0.0001, now + fadeSec);
      }
      if (deck.source) deck.source.onended = null;

      deck.stopTimer = setTimeout(() => {
        this._hardStopDeck(deck);
        this.outgoingDecks.delete(deck);
      }, fadeMs + 120);
    }

    _hardStopDeck(deck) {
      if (!deck) return;
      deck.stopped = true;
      clearTimeout(deck.loopTimer);
      clearTimeout(deck.stopTimer);
      deck.loopTimer = null;
      deck.stopTimer = null;
      if (deck.source) {
        try { deck.source.onended = null; deck.source.stop(); } catch (_) { /* ignore */ }
        try { deck.source.disconnect(); } catch (_) { /* ignore */ }
        deck.source = null;
      }
      if (deck.gainNode) {
        try { deck.gainNode.disconnect(); } catch (_) { /* ignore */ }
        deck.gainNode = null;
      }
      deck.buffer = null;
      deck.stem = null;
    }

    _startNewDeck(stemId, stem, buffer, fadeInMs) {
      const ctx = this._ensureGraph();
      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0.0001, ctx.currentTime);
      gainNode.connect(this.duckNode);

      const deck = {
        stemId,
        stem,
        buffer,
        gainNode,
        source: null,
        loopTimer: null,
        stopTimer: null,
        fadingOut: false,
        stopped: false
      };
      this.activeDeck = deck;
      this.currentStemId = stemId;
      this._scheduleCycle(deck, Math.max(0.25, fadeInMs / 1000));
    }

    /**
     * Initializes the singleton: fetches manifest, resolves the live page/chapter
     * cue, fetches & decodes that single stem, then eases it in.
     */
    async init({ leftIdx, rightIdx, leftPage, rightPage, onProgress } = {}) {
      if (this.destroyed) throw new Error('SoundScapeExp already destroyed');
      this.abortCtrl = new AbortController();
      const myTx = ++this.transitionId;

      if (onProgress) onProgress({ stage: 'manifest', progress: 0.08, label: 'Loading soundscape…' });
      await this._loadManifest(this.abortCtrl.signal);
      if (this.destroyed || myTx !== this.transitionId) throw new DOMException('Aborted', 'AbortError');

      this._ensureGraph();
      if (this.ducked && this.duckNode) {
        this.duckNode.gain.setValueAtTime(this.manifest.duckGain ?? 0.28, this.ctx.currentTime);
      }

      const cue = this.resolveCue(leftIdx || 0, rightIdx ?? leftIdx ?? 0, leftPage, rightPage);
      if (!cue) throw new Error('No soundscape cue defined for this page.');
      this.currentCue = cue;

      const label = cue.stem.label || 'Atmosphere';
      if (onProgress) onProgress({ stage: 'audio', progress: 0.14, label });

      const buffer = await this._fetchAndDecodeStem(
        cue.stem,
        (pct) => {
          if (onProgress) onProgress({ stage: 'audio', progress: 0.14 + pct * 0.86, label });
        },
        this.abortCtrl.signal
      );

      if (this.destroyed || myTx !== this.transitionId) {
        throw new DOMException('Aborted', 'AbortError');
      }

      this._startNewDeck(cue.stemId, cue.stem, buffer, cue.fadeMs);
      this._emit({ status: 'playing', stemId: cue.stemId, label });
      return { stemId: cue.stemId, label };
    }

    /**
     * Reacts to live page / spread / chapter changes with debounced scene crossfades.
     */
    updateForSpread(leftIdx, rightIdx, leftPage, rightPage, immediate = false) {
      if (this.destroyed || !this.manifest) return;
      const cue = this.resolveCue(leftIdx, rightIdx, leftPage, rightPage);
      if (!cue || cue.stemId === this.currentStemId) {
        clearTimeout(this.scrubTimer);
        this.scrubTimer = null;
        return;
      }

      clearTimeout(this.scrubTimer);
      const delay = immediate ? 0 : 420;
      this.scrubTimer = setTimeout(() => {
        this.scrubTimer = null;
        this._transitionToCue(cue);
      }, delay);
    }

    async _transitionToCue(cue) {
      if (this.destroyed || cue.stemId === this.currentStemId) return;
      if (this.abortCtrl) {
        try { this.abortCtrl.abort(); } catch (_) { /* ignore */ }
      }
      this.abortCtrl = new AbortController();
      const myTx = ++this.transitionId;

      this._emit({ status: 'transitioning', stemId: cue.stemId, label: cue.stem.label || 'Atmosphere' });

      try {
        const buffer = await this._fetchAndDecodeStem(cue.stem, null, this.abortCtrl.signal);
        if (this.destroyed || myTx !== this.transitionId) return;

        const prevDeck = this.activeDeck;
        this.currentCue = cue;
        if (prevDeck) this._fadeOutAndReleaseDeck(prevDeck, cue.fadeMs);
        this._startNewDeck(cue.stemId, cue.stem, buffer, cue.fadeMs);
        this._emit({ status: 'playing', stemId: cue.stemId, label: cue.stem.label || 'Atmosphere' });
      } catch (err) {
        if (err?.name === 'AbortError' || this.destroyed || myTx !== this.transitionId) return;
        this._emit({ status: 'error', message: err?.message || 'Could not load scene audio' });
      }
    }

    setDucked(isDucked) {
      this.ducked = Boolean(isDucked);
      if (this.destroyed || !this.ctx || !this.duckNode) return;
      const now = this.ctx.currentTime;
      const target = this.ducked ? (this.manifest?.duckGain ?? 0.28) : 1;
      const tau = this.ducked ? 0.18 : 0.42;
      this.duckNode.gain.cancelScheduledValues(now);
      this.duckNode.gain.setTargetAtTime(target, now, tau);
    }

    /**
     * Smoothly fades out (optional), stops all sources, disconnects nodes,
     * aborts fetches, and drops every decoded AudioBuffer reference.
     */
    destroy(fadeMs = 320) {
      if (this.destroyed) return;
      this.destroyed = true;
      this.transitionId += 1;

      clearTimeout(this.scrubTimer);
      this.scrubTimer = null;
      if (this.abortCtrl) {
        try { this.abortCtrl.abort(); } catch (_) { /* ignore */ }
        this.abortCtrl = null;
      }

      const teardown = () => {
        clearTimeout(this.cleanupTimer);
        this.cleanupTimer = null;
        if (this.activeDeck) {
          this._hardStopDeck(this.activeDeck);
          this.activeDeck = null;
        }
        this.outgoingDecks.forEach((d) => this._hardStopDeck(d));
        this.outgoingDecks.clear();

        if (this.duckNode) {
          try { this.duckNode.disconnect(); } catch (_) { /* ignore */ }
          this.duckNode = null;
        }
        if (this.ambientBus) {
          try { this.ambientBus.disconnect(); } catch (_) { /* ignore */ }
          this.ambientBus = null;
        }
        this.currentStemId = null;
        this.currentCue = null;
        this.manifest = null;
        this.sortedCues = [];
        this.compiledOverrides = [];
        this.ctx = null;
      };

      if (fadeMs > 0 && this.ctx && this.ambientBus && this.ctx.state === 'running') {
        const now = this.ctx.currentTime;
        const g = this.ambientBus.gain;
        const cur = Math.max(0.0001, Number(g.value || 0.0001));
        g.cancelScheduledValues(now);
        g.setValueAtTime(cur, now);
        g.exponentialRampToValueAtTime(0.0001, now + fadeMs / 1000);
        this.cleanupTimer = setTimeout(teardown, fadeMs + 60);
      } else {
        teardown();
      }

      this._emit({ status: 'destroyed' });
    }
  }

  window.SoundScapeExp = SoundScapeExp;
})();
