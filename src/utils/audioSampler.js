/**
 * High Fidelity Web Audio Synthesizer & Harmonic Sampler for Bima Piano
 * Produces authentic musical acoustic phrases for:
 * 1. Piano (Chopin / Debussy crystalline grand piano tone with hammer transients)
 * 2. Vocal (Warm lyrical aria humming tone with formant filtering & natural vibrato)
 * 3. Guitar (Nylon/steel acoustic guitar plucked arpeggio with string resonance)
 * 4. Violin (Expressive soaring legato violin with dynamic vibrato & bowing envelope)
 * 5. Viola (Warm, rich, mellow alto string harmonics)
 * 6. Cello (Deep resonant Bach suite bass & tenor cello bowing with rich body resonance)
 */

class AudioSamplerEngine {
  constructor() {
    this.ctx = null;
    this.activeNodes = [];
    this.activeTimeouts = [];
    this.currentInstrument = null;
    this.onEndedCallback = null;
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  stopCurrent() {
    // Clear all timeouts
    this.activeTimeouts.forEach(t => clearTimeout(t));
    this.activeTimeouts = [];

    // Fade out and stop any active nodes
    if (this.ctx) {
      const now = this.ctx.currentTime;
      this.activeNodes.forEach(node => {
        try {
          if (node.gain) {
            node.gain.cancelScheduledValues(now);
            node.gain.setValueAtTime(node.gain.value, now);
            node.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
          }
          if (node.stop) {
            node.stop(now + 0.09);
          }
        } catch (e) {
          // ignore already stopped nodes
        }
      });
    }
    this.activeNodes = [];

    if (this.onEndedCallback) {
      const cb = this.onEndedCallback;
      this.onEndedCallback = null;
      cb();
    }
    this.currentInstrument = null;
  }

  playInstrument(instrumentId, onEnded) {
    this.initContext();
    if (!this.ctx) return;

    this.stopCurrent();
    this.currentInstrument = instrumentId;
    this.onEndedCallback = onEnded;

    const now = this.ctx.currentTime;

    switch (instrumentId.toLowerCase()) {
      case 'piano':
        this.playPianoPhrase(now);
        break;
      case 'vocal':
        this.playVocalPhrase(now);
        break;
      case 'guitar':
        this.playGuitarPhrase(now);
        break;
      case 'violin':
        this.playViolinPhrase(now);
        break;
      case 'viola':
        this.playViolaPhrase(now);
        break;
      case 'cello':
        this.playCelloPhrase(now);
        break;
      default:
        this.playPianoPhrase(now);
    }
  }

  // --- 1. PIANO (Grand Piano Crystalline Arpeggio: C4, G4, E5, C6, G5) ---
  playPianoPhrase(startTime) {
    const notes = [
      { freq: 261.63, time: 0, dur: 2.2, vel: 0.8 },      // C4
      { freq: 392.00, time: 0.28, dur: 2.0, vel: 0.75 },   // G4
      { freq: 523.25, time: 0.56, dur: 2.1, vel: 0.85 },   // C5
      { freq: 659.25, time: 0.84, dur: 2.2, vel: 0.9 },    // E5
      { freq: 1046.50, time: 1.15, dur: 2.5, vel: 0.95 },  // C6
      { freq: 783.99, time: 1.8, dur: 2.0, vel: 0.7 },     // G5
    ];

    const masterDuration = 3.6;

    notes.forEach(n => {
      const noteStart = startTime + n.time;
      this.triggerPianoNote(n.freq, noteStart, n.dur, n.vel);
    });

    const timer = setTimeout(() => {
      if (this.currentInstrument === 'piano') {
        this.stopCurrent();
      }
    }, masterDuration * 1000);
    this.activeTimeouts.push(timer);
  }

  triggerPianoNote(freq, start, duration, velocity) {
    if (!this.ctx) return;

    // Multi-harmonic additive synthesis with decay
    const harmonics = [1, 2, 3, 4, 5, 6];
    const amplitudes = [1.0, 0.5, 0.25, 0.12, 0.06, 0.03];

    harmonics.forEach((h, index) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = index === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq * h, start);

      const amp = amplitudes[index] * velocity * 0.18;

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(amp, start + 0.005); // sharp hammer attack
      // exponential decay like real piano string
      gain.gain.exponentialRampToValueAtTime(amp * 0.35, start + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.00001, start + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(start);
      osc.stop(start + duration);

      this.activeNodes.push(gain, osc);
    });
  }

  // --- 2. VOCAL (Warm Lyrical Aria Hum with Formant Filter & Vibrato) ---
  playVocalPhrase(startTime) {
    const melody = [
      { freq: 329.63, time: 0, dur: 0.8 },    // E4
      { freq: 392.00, time: 0.75, dur: 0.8 }, // G4
      { freq: 440.00, time: 1.5, dur: 1.0 },  // A4
      { freq: 523.25, time: 2.4, dur: 1.4 },  // C5
    ];

    const masterDuration = 3.8;

    melody.forEach(m => {
      const start = startTime + m.time;
      this.triggerVocalNote(m.freq, start, m.dur);
    });

    const timer = setTimeout(() => {
      if (this.currentInstrument === 'vocal') {
        this.stopCurrent();
      }
    }, masterDuration * 1000);
    this.activeTimeouts.push(timer);
  }

  triggerVocalNote(freq, start, duration) {
    if (!this.ctx) return;

    // Carrier
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Formant BPF to sound like human vocal tract "Ah/Oh"
    const formant = this.ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.frequency.setValueAtTime(950, start); // "Ah" resonance
    formant.Q.setValueAtTime(3.5, start);

    // Vibrato LFO
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.setValueAtTime(5.5, start); // 5.5 Hz natural vocal vibrato
    lfoGain.gain.setValueAtTime(4.0, start);
    lfo.connect(osc.frequency);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.16, start + 0.15); // soft breath attack
    gain.gain.setValueAtTime(0.15, start + duration - 0.2);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(formant);
    formant.connect(gain);
    gain.connect(this.ctx.destination);

    lfo.start(start);
    osc.start(start);
    lfo.stop(start + duration);
    osc.stop(start + duration);

    this.activeNodes.push(gain, osc, lfo);
  }

  // --- 3. GUITAR (Warm Acoustic Nylon/Steel Guitar Strum) ---
  playGuitarPhrase(startTime) {
    // E minor 9th acoustic chord arpeggio
    const strings = [
      { freq: 164.81, time: 0, dur: 2.5 },     // E3
      { freq: 246.94, time: 0.18, dur: 2.4 },  // B3
      { freq: 329.63, time: 0.36, dur: 2.3 },  // E4
      { freq: 392.00, time: 0.54, dur: 2.2 },  // G4
      { freq: 493.88, time: 0.72, dur: 2.4 },  // B4
      { freq: 587.33, time: 1.2, dur: 2.2 },   // D5
      { freq: 493.88, time: 1.7, dur: 1.8 },   // B4
    ];

    const masterDuration = 3.6;

    strings.forEach(s => {
      const start = startTime + s.time;
      this.triggerGuitarString(s.freq, start, s.dur);
    });

    const timer = setTimeout(() => {
      if (this.currentInstrument === 'guitar') {
        this.stopCurrent();
      }
    }, masterDuration * 1000);
    this.activeTimeouts.push(timer);
  }

  triggerGuitarString(freq, start, duration) {
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Body warmth filter
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, start);
    filter.frequency.exponentialRampToValueAtTime(600, start + duration);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.24, start + 0.01); // finger pluck
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(start);
    osc.stop(start + duration);

    this.activeNodes.push(gain, osc);
  }

  // --- 4. VIOLIN (Soaring Romantic Cantabile Violin Solo) ---
  playViolinPhrase(startTime) {
    const melody = [
      { freq: 440.00, time: 0, dur: 0.9 },    // A4
      { freq: 554.37, time: 0.85, dur: 0.8 }, // C#5
      { freq: 659.25, time: 1.6, dur: 0.9 },  // E5
      { freq: 880.00, time: 2.45, dur: 1.3 }, // A5 (High soaring climax)
    ];

    const masterDuration = 3.8;

    melody.forEach(m => {
      const start = startTime + m.time;
      this.triggerViolinBowed(m.freq, start, m.dur, 1.2);
    });

    const timer = setTimeout(() => {
      if (this.currentInstrument === 'violin') {
        this.stopCurrent();
      }
    }, masterDuration * 1000);
    this.activeTimeouts.push(timer);
  }

  // --- 5. VIOLA (Mellow, Warm Alto String Timbre) ---
  playViolaPhrase(startTime) {
    const melody = [
      { freq: 220.00, time: 0, dur: 0.9 },    // A3
      { freq: 277.18, time: 0.85, dur: 0.8 }, // C#4
      { freq: 329.63, time: 1.6, dur: 0.9 },  // E4
      { freq: 440.00, time: 2.45, dur: 1.3 }, // A4 (Rich warm viola)
    ];

    const masterDuration = 3.8;

    melody.forEach(m => {
      const start = startTime + m.time;
      this.triggerViolinBowed(m.freq, start, m.dur, 0.8);
    });

    const timer = setTimeout(() => {
      if (this.currentInstrument === 'viola') {
        this.stopCurrent();
      }
    }, masterDuration * 1000);
    this.activeTimeouts.push(timer);
  }

  // --- 6. CELLO (Deep Resonant Bach Cello Suite Motif: G2, D3, B3, G3) ---
  playCelloPhrase(startTime) {
    const notes = [
      { freq: 98.00, time: 0, dur: 1.1 },     // G2 (Deep low cello bass)
      { freq: 146.83, time: 0.95, dur: 0.9 }, // D3
      { freq: 196.00, time: 1.8, dur: 0.8 },  // G3
      { freq: 246.94, time: 2.55, dur: 1.4 }, // B3 (Warm resolving chord)
    ];

    const masterDuration = 4.0;

    notes.forEach(n => {
      const start = startTime + n.time;
      this.triggerCelloBowed(n.freq, start, n.dur);
    });

    const timer = setTimeout(() => {
      if (this.currentInstrument === 'cello') {
        this.stopCurrent();
      }
    }, masterDuration * 1000);
    this.activeTimeouts.push(timer);
  }

  triggerViolinBowed(freq, start, duration, brightness = 1.0) {
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Bowing resonance
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3200 * brightness, start);
    filter.Q.setValueAtTime(2.2, start);

    // Natural string vibrato
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.setValueAtTime(5.8, start);
    lfoGain.gain.setValueAtTime(4.5, start);
    lfo.connect(osc.frequency);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.15, start + 0.12); // smooth bow stroke
    gain.gain.setValueAtTime(0.14, start + duration - 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    lfo.start(start);
    osc.start(start);
    lfo.stop(start + duration);
    osc.stop(start + duration);

    this.activeNodes.push(gain, osc, lfo);
  }

  triggerCelloBowed(freq, start, duration) {
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Deep woody body filter for cello
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, start);
    filter.Q.setValueAtTime(2.0, start);

    // Slow deep cello vibrato
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.setValueAtTime(4.8, start);
    lfoGain.gain.setValueAtTime(3.0, start);
    lfo.connect(osc.frequency);
    lfo.connect(osc2.frequency);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, start);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, start); // harmonic overtone

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.22, start + 0.18); // rich cello bow attack
    gain.gain.setValueAtTime(0.20, start + duration - 0.2);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    lfo.start(start);
    osc.start(start);
    osc2.start(start);
    lfo.stop(start + duration);
    osc.stop(start + duration);
    osc2.stop(start + duration);

    this.activeNodes.push(gain, osc, osc2, lfo);
  }
}

export const audioSampler = new AudioSamplerEngine();
