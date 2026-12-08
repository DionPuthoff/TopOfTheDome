/**
 * Retro sound effects, synthesized live with the Web Audio API.
 * No audio files: every sound here is original and generated in the browser,
 * so there is nothing to license and nothing to download.
 */

type Wave = OscillatorType;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = true;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.55;
      master.connect(ctx.destination);
    } catch {
      ctx = null;
      return null;
    }
  }
  return ctx;
}

interface ToneOpts {
  freq: number;
  at?: number;
  dur?: number;
  type?: Wave;
  gain?: number;
  slideTo?: number;
  vibrato?: number;
}

function tone({ freq, at = 0, dur = 0.12, type = "square", gain = 0.25, slideTo, vibrato }: ToneOpts) {
  const ac = getCtx();
  if (!ac || !master || !enabled) return;
  const t0 = ac.currentTime + at;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  if (vibrato) {
    const lfo = ac.createOscillator();
    const lfoGain = ac.createGain();
    lfo.frequency.value = vibrato;
    lfoGain.gain.value = freq * 0.04;
    lfo.connect(lfoGain).connect(osc.frequency);
    lfo.start(t0);
    lfo.stop(t0 + dur + 0.05);
  }
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noiseBurst(at = 0, dur = 0.18, gain = 0.18) {
  const ac = getCtx();
  if (!ac || !master || !enabled) return;
  const t0 = ac.currentTime + at;
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(2400, t0);
  filter.frequency.exponentialRampToValueAtTime(500, t0 + dur);
  const g = ac.createGain();
  g.gain.value = gain;
  src.connect(filter).connect(g).connect(master);
  src.start(t0);
}

export const sfx = {
  setEnabled(on: boolean) {
    enabled = on;
  },
  isEnabled() {
    return enabled;
  },
  /** Must be called from a user gesture at least once (iOS/Safari autoplay rules). */
  unlock() {
    const ac = getCtx();
    if (ac && ac.state === "suspended") void ac.resume();
  },
  click() {
    sfx.unlock();
    tone({ freq: 660, dur: 0.06, type: "triangle", gain: 0.2, slideTo: 990 });
  },
  select() {
    tone({ freq: 520, dur: 0.07, type: "square", gain: 0.12 });
    tone({ freq: 780, at: 0.06, dur: 0.09, type: "square", gain: 0.12 });
  },
  deselect() {
    tone({ freq: 600, dur: 0.07, type: "square", gain: 0.1, slideTo: 380 });
  },
  countdown() {
    tone({ freq: 440, dur: 0.16, type: "square", gain: 0.2 });
  },
  go() {
    tone({ freq: 880, dur: 0.32, type: "square", gain: 0.22, vibrato: 9 });
    tone({ freq: 1320, dur: 0.32, type: "triangle", gain: 0.12 });
  },
  correct() {
    [523, 659, 784, 1047].forEach((f, i) => tone({ freq: f, at: i * 0.06, dur: 0.16, type: "square", gain: 0.18 }));
    tone({ freq: 2093, at: 0.24, dur: 0.25, type: "triangle", gain: 0.12, vibrato: 12 });
  },
  skip() {
    // a groovy "wah-wahh" slide down
    tone({ freq: 392, dur: 0.18, type: "sawtooth", gain: 0.14, slideTo: 330 });
    tone({ freq: 330, at: 0.18, dur: 0.34, type: "sawtooth", gain: 0.14, slideTo: 196, vibrato: 7 });
  },
  warn() {
    tone({ freq: 988, dur: 0.07, type: "square", gain: 0.12 });
  },
  timeUp() {
    tone({ freq: 220, dur: 0.6, type: "sawtooth", gain: 0.22, slideTo: 110 });
    tone({ freq: 233, dur: 0.6, type: "square", gain: 0.12, slideTo: 116 });
    noiseBurst(0, 0.35, 0.12);
  },
  celebrate() {
    const notes = [523, 659, 784, 659, 784, 1047, 1319];
    notes.forEach((f, i) => tone({ freq: f, at: 0.45 + i * 0.09, dur: 0.18, type: "square", gain: 0.14 }));
    tone({ freq: 1047, at: 0.45 + notes.length * 0.09, dur: 0.6, type: "triangle", gain: 0.16, vibrato: 8 });
  },
};
