// Clean-room Web Audio API synthesizer for retro pause-menu UI SFX
// Persists preferences in localStorage without external audio files

const STORAGE_SOUND = 'thinkfast.sound';
const STORAGE_VOLUME = 'thinkfast.volume';

class MenuAudio {
  constructor() {
    this.ctx = null;
    this.enabled = this.readBool(STORAGE_SOUND, true);
    this.volume = this.readNum(STORAGE_VOLUME, 68);
  }

  readBool(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : raw === 'true';
    } catch {
      return fallback;
    }
  }

  readNum(key, fallback) {
    try {
      const raw = Number(localStorage.getItem(key));
      return Number.isFinite(raw) && raw >= 0 && raw <= 100 ? raw : fallback;
    } catch {
      return fallback;
    }
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
    try {
      localStorage.setItem(STORAGE_SOUND, String(this.enabled));
    } catch {
      // ignore storage quota errors
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(100, Math.round(val)));
    try {
      localStorage.setItem(STORAGE_VOLUME, String(this.volume));
    } catch {
      // ignore storage quota errors
    }
  }

  ensureContext() {
    if (!this.enabled || this.volume <= 0) return null;
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      this.ctx = new Ctx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  gainLevel(mult = 1) {
    return (this.volume / 100) * 0.18 * mult;
  }

  tone({ freq = 440, endFreq = null, type = 'triangle', duration = 0.055, delay = 0, gain = 1 }) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + duration);
    }
    const peak = Math.max(0.0001, this.gainLevel(gain));
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.linearRampToValueAtTime(peak, t0 + 0.006);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.01);
  }

  highlight() {
    this.tone({ freq: 620, endFreq: 760, type: 'triangle', duration: 0.038, gain: 0.65 });
  }

  select() {
    this.tone({ freq: 520, endFreq: 880, type: 'square', duration: 0.06, gain: 0.65 });
    this.tone({ freq: 1040, endFreq: 1180, type: 'triangle', duration: 0.07, delay: 0.045, gain: 0.55 });
  }

  back() {
    this.tone({ freq: 640, endFreq: 330, type: 'sawtooth', duration: 0.085, gain: 0.55 });
  }

  adjust() {
    this.tone({ freq: 720, endFreq: 790, type: 'square', duration: 0.035, gain: 0.5 });
  }

  start() {
    this.tone({ freq: 330, type: 'triangle', duration: 0.11, delay: 0, gain: 0.75 });
    this.tone({ freq: 495, type: 'triangle', duration: 0.14, delay: 0.07, gain: 0.75 });
    this.tone({ freq: 660, type: 'sine', duration: 0.24, delay: 0.14, gain: 0.85 });
  }

  mission() {
    // Original celebratory West-Coast synth chord progression (clean-room homage)
    const notes = [
      { freq: 293.66, delay: 0.0, duration: 0.18, type: 'sawtooth', gain: 0.55 },
      { freq: 349.23, delay: 0.16, duration: 0.18, type: 'sawtooth', gain: 0.55 },
      { freq: 440.0, delay: 0.32, duration: 0.22, type: 'sawtooth', gain: 0.62 },
      { freq: 587.33, delay: 0.52, duration: 0.55, type: 'triangle', gain: 0.85 },
      { freq: 440.0, delay: 0.52, duration: 0.55, type: 'sine', gain: 0.55 },
    ];
    for (const n of notes) this.tone(n);
  }
}

export const sfx = new MenuAudio();
