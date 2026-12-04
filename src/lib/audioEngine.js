"use client";

/**
 * Pure Web Audio API harmonic piano & ambience synthesizer.
 * Avoids external MP3 dependencies that can fail or break offline.
 */
class AprilAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.analyser = null;
    this.ambienceTimer = null;
    this.ambienceActive = false;
    this.pieceTimer = null;
    this.pieceActive = false;
  }

  ensureContext() {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.28;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.82;

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playPianoNote(freq, duration = 1.8, volume = 0.22) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(freq * 5.2, 4200), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 320), now + duration);

    // Fundamental + soft octave harmonic for piano-like warmth
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = "triangle";
    osc2.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    const harmGain = ctx.createGain();
    harmGain.gain.value = 0.22;

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(volume, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(volume * 0.45, now + 0.35);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(filter);
    osc2.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  startAmbience() {
    this.ensureContext();
    if (this.ambienceActive) return;
    this.stopPiece();
    this.ambienceActive = true;

    // Gentle spring arpeggio in G Major / E Minor 9
    const motif = [392.0, 493.88, 587.33, 739.99, 659.25, 493.88, 587.33, 440.0];
    let step = 0;

    const tick = () => {
      if (!this.ambienceActive) return;
      const freq = motif[step % motif.length];
      this.playPianoNote(freq, 2.4, 0.14);
      if (step % 4 === 0) {
        this.playPianoNote(freq * 0.5, 3.1, 0.1);
      }
      step += 1;
      this.ambienceTimer = setTimeout(tick, 950);
    };
    tick();
  }

  stopAmbience() {
    this.ambienceActive = false;
    if (this.ambienceTimer) {
      clearTimeout(this.ambienceTimer);
      this.ambienceTimer = null;
    }
  }

  startPiece(notes = [], bpm = 90) {
    this.ensureContext();
    this.stopAmbience();
    this.stopPiece();
    if (!notes.length) return;

    this.pieceActive = true;
    const intervalMs = Math.max(220, Math.round((60 / bpm) * 1000 * 0.75));
    let idx = 0;

    const tick = () => {
      if (!this.pieceActive) return;
      const freq = notes[idx % notes.length];
      this.playPianoNote(freq, 1.55, 0.2);
      if (idx % 3 === 0) {
        this.playPianoNote(freq * 0.5, 2.2, 0.12);
      }
      idx += 1;
      this.pieceTimer = setTimeout(tick, intervalMs);
    };
    tick();
  }

  stopPiece() {
    this.pieceActive = false;
    if (this.pieceTimer) {
      clearTimeout(this.pieceTimer);
      this.pieceTimer = null;
    }
  }

  getFrequencyData(targetArray) {
    if (!this.analyser) return false;
    this.analyser.getByteFrequencyData(targetArray);
    return true;
  }
}

export const audioEngine = new AprilAudioEngine();
