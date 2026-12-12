/**
 * Physically-modeled Web Audio acoustic buffer generators for Indian classical
 * solo instruments & 136.1 Hz Pranava Om resonance.
 *
 * Used natively for:
 *  - `shruti-box`: Authentic free-reed Surpeti bellows drone (Sa–Pa–Sa')
 *  - `swarmandal`: Authentic shimmering plucked Raga Yaman / Bhupali harp glissandos
 * And as a lossless zero-silence fallback for `om` or any solo instrument if
 * a network recording is momentarily unreachable offline.
 */
import type { InstrumentPreset } from '../types';

/** Normalize buffer safely to target RMS while guarding peaks below 0.92 */
function normalizeStereoBuffer(
  left: Float32Array,
  right: Float32Array,
  targetRms = 0.22
): void {
  const n = left.length;
  let sumSq = 0;
  let peak = 0;
  for (let i = 0; i < n; i += 1) {
    const l = left[i];
    const r = right[i];
    sumSq += l * l + r * r;
    const al = Math.abs(l);
    const ar = Math.abs(r);
    if (al > peak) peak = al;
    if (ar > peak) peak = ar;
  }
  const rms = Math.sqrt(sumSq / Math.max(1, n * 2));
  if (rms < 1e-6) return;
  let gain = targetRms / rms;
  if (peak * gain > 0.92) {
    gain = 0.92 / peak;
  }
  for (let i = 0; i < n; i += 1) {
    left[i] *= gain;
    right[i] *= gain;
  }
}

/** Apply smooth loop-edge fade so dual-voice crossfade looping is 100% click-free */
function applyLoopEdgeWindow(
  left: Float32Array,
  right: Float32Array,
  sampleRate: number,
  edgeSec = 0.08
): void {
  const edgeSamples = Math.min(Math.floor(sampleRate * edgeSec), Math.floor(left.length * 0.1));
  for (let i = 0; i < edgeSamples; i += 1) {
    const w = 0.5 - 0.5 * Math.cos((Math.PI * i) / edgeSamples);
    left[i] *= w;
    right[i] *= w;
    const j = left.length - 1 - i;
    left[j] *= w;
    right[j] *= w;
  }
}

/**
 * Authentic Hand-Pumped Indian Shruti Box (Surpeti) Free-Reed Bellows Drone
 * Tuned to C#3 (138.59 Hz Sa), G#3 (207.65 Hz Pa), C#4 (277.18 Hz upper Sa)
 * with warm teak-wood chamber resonance and organic slow bellows breathing.
 */
function buildShrutiBoxBuffer(ctx: AudioContext): AudioBuffer {
  const sampleRate = ctx.sampleRate || 44100;
  const duration = 14.0;
  const length = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(2, length, sampleRate);
  const left = buffer.getChannelData(0);
  const right = buffer.getChannelData(1);

  // Authentic concert Kali 1 (C#) Surpeti reeds: Lower Sa, Pa, Middle Sa, subtle soft Pa'
  const reeds = [
    { freq: 138.59, amp: 0.44, detuneL: -0.22, detuneR: 0.18, pan: -0.15, maxH: 11 },
    { freq: 207.65, amp: 0.34, detuneL: 0.16, detuneR: -0.21, pan: 0.18, maxH: 9 },
    { freq: 277.18, amp: 0.28, detuneL: -0.14, detuneR: 0.25, pan: -0.06, maxH: 8 },
    { freq: 415.30, amp: 0.10, detuneL: 0.19, detuneR: -0.15, pan: 0.22, maxH: 5 },
  ];

  // Low-pass woody chamber state (two-pole smoothing per channel)
  let lpL1 = 0;
  let lpL2 = 0;
  let lpR1 = 0;
  let lpR2 = 0;
  const alpha = 0.24; // Warm teak box rolloff (~1.6 kHz soft knee)

  for (let i = 0; i < length; i += 1) {
    const t = i / sampleRate;
    // Gentle organic hand-pumped bellows swell (exact integer cycle over 14s for seamless loop)
    const bellows =
      0.88 +
      0.08 * Math.sin(2 * Math.PI * (2 / duration) * t) +
      0.04 * Math.sin(2 * Math.PI * (5 / duration) * t + 1.1);

    let sigL = 0;
    let sigR = 0;

    for (let r = 0; r < reeds.length; r += 1) {
      const reed = reeds[r];
      const fL = reed.freq + reed.detuneL;
      const fR = reed.freq + reed.detuneR;

      // Free-reed spectrum: strong fundamental + mellow 2nd/3rd + soft nasal reed upper partials
      let vL = 0;
      let vR = 0;
      for (let h = 1; h <= reed.maxH; h += 1) {
        // Free-reed harmonic envelope (wooden box dampens harsh high partials)
        const hWeight =
          (h === 1 ? 1.0 : h === 2 ? 0.62 : h === 3 ? 0.42 : 0.72 / Math.pow(h, 1.38)) *
          (h % 2 === 1 ? 1.0 : 0.78);
        const phaseShift = r * 0.7 + h * 0.31;
        vL += hWeight * Math.sin(2 * Math.PI * fL * h * t + phaseShift);
        vR += hWeight * Math.sin(2 * Math.PI * fR * h * t + phaseShift + 0.12);
      }

      const panL = Math.cos(((reed.pan + 1) * Math.PI) / 4);
      const panR = Math.sin(((reed.pan + 1) * Math.PI) / 4);
      sigL += vL * reed.amp * panL;
      sigR += vR * reed.amp * panR;
    }

    // Gentle bellows air breath warmth
    const air = (Math.random() * 2 - 1) * 0.004 * bellows;
    lpL1 += alpha * (sigL * bellows + air - lpL1);
    lpL2 += alpha * (lpL1 - lpL2);
    lpR1 += alpha * (sigR * bellows + air - lpR1);
    lpR2 += alpha * (lpR1 - lpR2);

    left[i] = lpL2;
    right[i] = lpR2;
  }

  applyLoopEdgeWindow(left, right, sampleRate, 0.08);
  normalizeStereoBuffer(left, right, 0.21);
  return buffer;
}

/**
 * Authentic Indian Classical Swarmandal (Plucked Raga Harp)
 * Uses modal Karplus-Strong plucked steel/silk harp strings tuned to Raga Yaman
 * (C# scale: Sa Re Ga Ma# Pa Dha Ni Sa') with shimmering ascending & descending
 * concert glissando cascades and sympathetic wooden harp body sustain.
 */
function buildSwarmandalBuffer(ctx: AudioContext): AudioBuffer {
  const sampleRate = ctx.sampleRate || 44100;
  const duration = 16.0;
  const length = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(2, length, sampleRate);
  const left = buffer.getChannelData(0);
  const right = buffer.getChannelData(1);

  // Raga Yaman (Kalyan Thaat) tuning in C# (Sa = 138.59 Hz) across 2.5 octaves (16 strings)
  const sa = 138.591;
  const yamanRatios = [
    1.0, // Sa
    9 / 8, // Re
    5 / 4, // Ga
    45 / 32, // Tivra Ma
    3 / 2, // Pa
    27 / 16, // Dha
    15 / 8, // Ni
    2.0, // Sa'
    2 * (9 / 8), // Re'
    2 * (5 / 4), // Ga'
    2 * (45 / 32), // Ma#'
    2 * (3 / 2), // Pa'
    2 * (27 / 16), // Dha'
    2 * (15 / 8), // Ni'
    4.0, // Sa''
  ];
  const stringFreqs = yamanRatios.map((ratio) => sa * ratio);

  // Synthesize one glistening plucked Swarmandal string using Karplus-Strong + sympathetic shimmer
  const addPluck = (
    startSec: number,
    freq: number,
    velocity: number,
    pan: number,
    decaySec: number
  ) => {
    const startIdx = Math.floor(startSec * sampleRate);
    const durSamples = Math.min(length - startIdx, Math.floor(decaySec * sampleRate));
    if (durSamples <= 64 || startIdx < 0) return;

    const period = Math.max(12, Math.round(sampleRate / freq));
    const ring = new Float32Array(period);
    // Warm finger-pluck excitation (filtered burst so string sounds silky, never clicky)
    let prev = 0;
    for (let k = 0; k < period; k += 1) {
      const n = Math.random() * 2 - 1;
      prev = 0.55 * prev + 0.45 * n;
      // Add subtle fundamental seed for pitch purity
      ring[k] = prev * 0.65 + 0.35 * Math.sin((2 * Math.PI * k) / period);
    }

    const damping = Math.pow(0.004, period / (decaySec * sampleRate));
    const panL = Math.cos(((pan + 1) * Math.PI) / 4);
    const panR = Math.sin(((pan + 1) * Math.PI) / 4);
    let ptr = 0;
    let bodyState = 0;

    for (let i = 0; i < durSamples; i += 1) {
      const nextPtr = (ptr + 1) % period;
      const sample = 0.5 * (ring[ptr] + ring[nextPtr]) * damping;
      ring[ptr] = sample;
      ptr = nextPtr;

      // Soft pluck attack ramp (3 ms) + subtle wooden harp resonance
      const env = i < 140 ? i / 140 : 1.0;
      bodyState = 0.88 * bodyState + 0.12 * sample;
      const out = (sample * 0.78 + bodyState * 0.22) * velocity * env;

      const idx = startIdx + i;
      left[idx] += out * panL;
      right[idx] += out * panR;
    }
  };

  // Schedule poetic classical Swarmandal sweeps across the 16-second loop
  // Sweep 1: Gentle ascending cascade (0.3s)
  for (let s = 0; s < stringFreqs.length; s += 1) {
    const pan = -0.55 + (s / (stringFreqs.length - 1)) * 1.1;
    addPluck(0.35 + s * 0.135, stringFreqs[s], 0.36 + (s % 3) * 0.04, pan, 3.8);
  }
  // Sweep 2: Soft descending upper-register shimmer (4.2s)
  for (let s = stringFreqs.length - 1; s >= 3; s -= 1) {
    const step = stringFreqs.length - 1 - s;
    const pan = -0.5 + (s / (stringFreqs.length - 1)) * 1.0;
    addPluck(4.25 + step * 0.145, stringFreqs[s], 0.32, pan, 3.6);
  }
  // Sweep 3: Delicate Vadi-Samvadi (Ga-Ni-Re'-Ga'-Pa') meditative plucks (7.8s)
  const soloNotes = [0, 2, 6, 4, 7, 9, 11, 9, 7, 4, 2, 0];
  soloNotes.forEach((idx, k) => {
    const pan = -0.35 + (idx / 14) * 0.7;
    addPluck(7.9 + k * 0.26, stringFreqs[idx], 0.34, pan, 3.4);
  });
  // Sweep 4: Full luminous ascending sweep leading back into loop seam (11.6s)
  for (let s = 0; s < stringFreqs.length; s += 1) {
    const pan = -0.5 + (s / (stringFreqs.length - 1)) * 1.0;
    addPluck(11.65 + s * 0.16, stringFreqs[s], 0.35, pan, 3.9);
  }

  // Subtle warm Sa–Pa sympathetic string bed underneath
  for (let i = 0; i < length; i += 1) {
    const t = i / sampleRate;
    const bed =
      0.045 * Math.sin(2 * Math.PI * sa * t) +
      0.03 * Math.sin(2 * Math.PI * sa * 1.5 * t + 0.6) +
      0.02 * Math.sin(2 * Math.PI * sa * 2.0 * t + 1.2);
    const shimmer = 0.8 + 0.2 * Math.sin(2 * Math.PI * (3 / duration) * t);
    left[i] += bed * shimmer;
    right[i] += bed * shimmer;
  }

  applyLoopEdgeWindow(left, right, sampleRate, 0.12);
  normalizeStereoBuffer(left, right, 0.2);
  return buffer;
}

/**
 * Pure 136.1 Hz Cosmic Pranava Om (A-U-M) Vocal Formant Synthesizer
 * Used as an ultra-pure fallback when offline or if om.mp3 cannot load.
 */
function buildSacredOmFallbackBuffer(ctx: AudioContext): AudioBuffer {
  const sampleRate = ctx.sampleRate || 44100;
  const duration = 12.0;
  const length = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(2, length, sampleRate);
  const left = buffer.getChannelData(0);
  const right = buffer.getChannelData(1);

  const f0 = 136.1; // Cosmic Earth-Year Sadja (Om) frequency
  for (let i = 0; i < length; i += 1) {
    const t = i / sampleRate;
    const cycle = (t % 6.0) / 6.0; // Two 6-second Om breaths per 12s buffer

    // Smooth breath envelope per Om cycle
    const attack = Math.min(1, cycle / 0.14);
    const release = cycle > 0.82 ? Math.max(0, (1 - cycle) / 0.18) : 1;
    const breathEnv = Math.sin(attack * Math.PI * 0.5) * Math.sin(release * Math.PI * 0.5);

    // Subtle vocal vibrato
    const vib = 1 + 0.0028 * Math.sin(2 * Math.PI * 4.6 * t);
    const f = f0 * vib;

    // A (0..0.38) -> U (0.38..0.64) -> M nasal hum (0.64..1.0)
    const aWeight = Math.max(0, 1 - Math.abs(cycle - 0.22) / 0.28);
    const uWeight = Math.max(0, 1 - Math.abs(cycle - 0.5) / 0.24);
    const mWeight = Math.max(0, (cycle - 0.56) / 0.44);

    let sumL = 0;
    let sumR = 0;
    for (let h = 1; h <= 10; h += 1) {
      const freqH = f * h;
      // Formant shaping for A (~730Hz/1100Hz), U (~320Hz/820Hz), M (~260Hz pure hum)
      const fA = Math.exp(-Math.pow((freqH - 730) / 260, 2)) + 0.55 * Math.exp(-Math.pow((freqH - 1100) / 300, 2));
      const fU = Math.exp(-Math.pow((freqH - 330) / 160, 2)) + 0.45 * Math.exp(-Math.pow((freqH - 780) / 220, 2));
      const fM = Math.exp(-Math.pow((freqH - 250) / 150, 2));
      const formantGain = (0.35 + aWeight * fA + uWeight * fU + mWeight * fM) / Math.pow(h, 0.85);

      sumL += formantGain * Math.sin(2 * Math.PI * freqH * t);
      sumR += formantGain * Math.sin(2 * Math.PI * (freqH + 0.25) * t + 0.18);
    }

    // Deep resonant 136.1 Hz fundamental anchor + quiet lower octave undertone
    const anchor = 0.55 * Math.sin(2 * Math.PI * f0 * t) + 0.16 * Math.sin(2 * Math.PI * (f0 * 0.5) * t);
    left[i] = (sumL * 0.55 + anchor) * (0.28 + 0.72 * breathEnv);
    right[i] = (sumR * 0.55 + anchor) * (0.28 + 0.72 * breathEnv);
  }

  applyLoopEdgeWindow(left, right, sampleRate, 0.12);
  normalizeStereoBuffer(left, right, 0.24);
  return buffer;
}

/**
 * Generates an accurate synthesized AudioBuffer for instruments whose native
 * acoustic profile is procedurally modeled (`shruti-box`, `swarmandal`), or as
 * a clean emergency fallback for any preset if offline fetch fails.
 */
export function synthesizeSacredInstrumentBuffer(
  ctx: AudioContext,
  preset: InstrumentPreset
): AudioBuffer {
  if (preset === 'shruti-box') {
    return buildShrutiBoxBuffer(ctx);
  }
  if (preset === 'swarmandal') {
    return buildSwarmandalBuffer(ctx);
  }
  return buildSacredOmFallbackBuffer(ctx);
}

/**
 * Computes a studio-safe RMS loudness calibration gain for any decoded AudioBuffer
 * so quieter solo instruments (veena, bansuri, sarod) play at the same rich,
 * distortion-free volume as louder percussion or temple bells.
 */
export function computeBufferLoudnessGain(
  buffer: AudioBuffer,
  targetRms = 0.21
): number {
  const chCount = buffer.numberOfChannels;
  if (chCount === 0 || buffer.length === 0) return 1.0;

  let activeSumSq = 0;
  let activeSamples = 0;
  let peak = 0;
  const stride = Math.max(1, Math.floor(buffer.length / 44000));

  for (let ch = 0; ch < chCount; ch += 1) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < data.length; i += stride) {
      const v = data[i];
      const av = Math.abs(v);
      if (av > peak) peak = av;
      if (av > 0.006) {
        activeSumSq += v * v;
        activeSamples += 1;
      }
    }
  }

  if (activeSamples < 32) return 1.0;
  const rms = Math.sqrt(activeSumSq / activeSamples);
  if (rms < 1e-4) return 1.0;

  let gain = targetRms / rms;
  // Guard headroom so loud transients (tabla, bells, shankha) never clip
  if (peak * gain > 0.94) {
    gain = 0.94 / peak;
  }
  return Math.max(0.55, Math.min(1.85, gain));
}
