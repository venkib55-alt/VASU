// Shared Tactile Haptic & Material-Authentic Acoustic Synthesis Engine for Japa Mala Counters
// Synthesizes realistic Rudraksha, Tulsi, Kamalgatta, and Sphatik crystal bead sounds,
// ascending Indian Swara milestone chimes (27, 54, 81), resonant 108-bead temple bell,
// and configurable hardware/acoustic haptic impulses.

export type JapaMaterialType = 'rudraksha' | 'tulsi' | 'kamalgatta' | 'sphatik';
export type JapaPulseKind = 'bead' | 'milestone' | 'complete';
export type JapaHapticIntensity = 'gentle' | 'balanced' | 'deep';

let sharedJapaAudioCtx: AudioContext | null = null;
let cachedClickNoiseBuffer: AudioBuffer | null = null;

function getJapaAudioContext(): AudioContext | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedJapaAudioCtx || sharedJapaAudioCtx.state === 'closed') {
      sharedJapaAudioCtx = new AudioCtx();
      cachedClickNoiseBuffer = null;
    }
    if (sharedJapaAudioCtx.state === 'suspended') {
      sharedJapaAudioCtx.resume().catch(() => {});
    }
    return sharedJapaAudioCtx;
  } catch {
    return null;
  }
}

function getClickNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (cachedClickNoiseBuffer && cachedClickNoiseBuffer.sampleRate === ctx.sampleRate) {
    return cachedClickNoiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.035);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    const env = Math.pow(1 - i / length, 2.8);
    data[i] = (Math.random() * 2 - 1) * env;
  }
  cachedClickNoiseBuffer = buffer;
  return buffer;
}

const INTENSITY_SCALE: Record<JapaHapticIntensity, number> = {
  gentle: 0.65,
  balanced: 1.0,
  deep: 1.45,
};

export function triggerJapaHardwareHaptic(
  kind: JapaPulseKind,
  intensity: JapaHapticIntensity = 'balanced'
) {
  if (typeof navigator === 'undefined' || !('vibrate' in navigator)) return;
  const scale = INTENSITY_SCALE[intensity];
  const ms = (v: number) => Math.max(8, Math.round(v * scale));
  try {
    if (kind === 'complete') {
      navigator.vibrate([ms(26), 38, ms(44), 38, ms(78)]);
    } else if (kind === 'milestone') {
      navigator.vibrate([ms(16), 34, ms(24)]);
    } else {
      navigator.vibrate(ms(14));
    }
  } catch {
    // ignore unsupported vibration API
  }
}

export function playSacredJapaBeadSound(options: {
  kind: JapaPulseKind;
  material?: JapaMaterialType;
  withTactileThump?: boolean;
  intensity?: JapaHapticIntensity;
  beadIndexOnMala?: number;
}) {
  const {
    kind,
    material = 'rudraksha',
    withTactileThump = true,
    intensity = 'balanced',
    beadIndexOnMala = 1,
  } = options;

  try {
    const ctx = getJapaAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const hScale = INTENSITY_SCALE[intensity];

    // 1. Physical thumb-roll sub-bass thump (tactile haptic audio simulation)
    if (withTactileThump) {
      const thumpOsc = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      thumpOsc.type = 'sine';
      const startHz = kind === 'complete' ? 92 : kind === 'milestone' ? 82 : 72;
      thumpOsc.frequency.setValueAtTime(startHz, now);
      thumpOsc.frequency.exponentialRampToValueAtTime(34, now + 0.052);
      const baseVol = kind === 'bead' ? 0.068 : kind === 'milestone' ? 0.095 : 0.125;
      thumpGain.gain.setValueAtTime(Math.min(0.22, baseVol * hScale), now);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.062);
      thumpOsc.connect(thumpGain);
      thumpGain.connect(ctx.destination);
      thumpOsc.start(now);
      thumpOsc.stop(now + 0.068);
    }

    // 2. Material-authentic physical bead knock transient (bandpass-filtered impulse)
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = getClickNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    const noiseGain = ctx.createGain();

    const materialSpec: Record<
      JapaMaterialType,
      {
        clickHz: number;
        q: number;
        clickVol: number;
        bodyStartHz: number;
        bodyEndHz: number;
        bodyWave: OscillatorType;
        bodyVol: number;
        bodyDur: number;
        crystalHarmonicHz?: number;
      }
    > = {
      rudraksha: {
        clickHz: 1450,
        q: 2.2,
        clickVol: 0.095,
        bodyStartHz: 315,
        bodyEndHz: 168,
        bodyWave: 'triangle',
        bodyVol: 0.072,
        bodyDur: 0.068,
      },
      tulsi: {
        clickHz: 1950,
        q: 2.8,
        clickVol: 0.085,
        bodyStartHz: 410,
        bodyEndHz: 235,
        bodyWave: 'triangle',
        bodyVol: 0.062,
        bodyDur: 0.058,
      },
      kamalgatta: {
        clickHz: 1050,
        q: 1.8,
        clickVol: 0.105,
        bodyStartHz: 255,
        bodyEndHz: 138,
        bodyWave: 'sine',
        bodyVol: 0.088,
        bodyDur: 0.078,
      },
      sphatik: {
        clickHz: 3400,
        q: 4.5,
        clickVol: 0.065,
        bodyStartHz: 1320,
        bodyEndHz: 1295,
        bodyWave: 'sine',
        bodyVol: 0.058,
        bodyDur: 0.16,
        crystalHarmonicHz: 2640,
      },
    };

    const spec = materialSpec[material];
    // Slight organic pitch variation (+/- 2.5%) so consecutive beads sound natural, never robotic
    const pitchJitter = 0.975 + ((beadIndexOnMala * 37) % 100) * 0.0005;

    filter.frequency.setValueAtTime(spec.clickHz * pitchJitter, now);
    filter.Q.setValueAtTime(spec.q, now);
    noiseGain.gain.setValueAtTime(spec.clickVol, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
    noiseSrc.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noiseSrc.start(now);

    // 3. Body resonance / milestone bell / full 108 temple Ghanta
    if (kind === 'complete') {
      // Rich 3-partial Temple Ghanta + Tanpura harmonic bloom (528 Hz + 792 Hz + 1056 Hz)
      const partials = [
        { hz: 528, type: 'sine' as OscillatorType, vol: 0.16, dur: 1.55, delay: 0 },
        { hz: 792, type: 'triangle' as OscillatorType, vol: 0.075, dur: 1.25, delay: 0.035 },
        { hz: 1056, type: 'sine' as OscillatorType, vol: 0.045, dur: 0.95, delay: 0.07 },
      ];
      for (const p of partials) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = p.type;
        osc.frequency.setValueAtTime(p.hz, now + p.delay);
        g.gain.setValueAtTime(0.0001, now + p.delay);
        g.gain.linearRampToValueAtTime(p.vol, now + p.delay + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0008, now + p.delay + p.dur);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + p.delay);
        osc.stop(now + p.delay + p.dur + 0.04);
      }
    } else if (kind === 'milestone') {
      // Ascending sacred Swara bell at 27 (Sa 432Hz), 54 (Ga 540Hz), 81 (Pa 648Hz)
      const baseHz =
        beadIndexOnMala >= 81 ? 648 : beadIndexOnMala >= 54 ? 540 : 432;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseHz, now);
      gain.gain.setValueAtTime(0.115, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.7);

      const fifth = ctx.createOscillator();
      const fifthGain = ctx.createGain();
      fifth.type = 'triangle';
      fifth.frequency.setValueAtTime(baseHz * 1.5, now + 0.04);
      fifthGain.gain.setValueAtTime(0.042, now + 0.04);
      fifthGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      fifth.connect(fifthGain);
      fifthGain.connect(ctx.destination);
      fifth.start(now + 0.04);
      fifth.stop(now + 0.6);
    } else {
      // Resonant wooden or crystalline bead body tone
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = spec.bodyWave;
      osc.frequency.setValueAtTime(spec.bodyStartHz * pitchJitter, now);
      osc.frequency.exponentialRampToValueAtTime(
        spec.bodyEndHz * pitchJitter,
        now + spec.bodyDur
      );
      gain.gain.setValueAtTime(spec.bodyVol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + spec.bodyDur + 0.015);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + spec.bodyDur + 0.025);

      if (spec.crystalHarmonicHz) {
        const shimmer = ctx.createOscillator();
        const shimmerGain = ctx.createGain();
        shimmer.type = 'sine';
        shimmer.frequency.setValueAtTime(spec.crystalHarmonicHz * pitchJitter, now);
        shimmerGain.gain.setValueAtTime(0.024, now);
        shimmerGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
        shimmer.connect(shimmerGain);
        shimmerGain.connect(ctx.destination);
        shimmer.start(now);
        shimmer.stop(now + 0.24);
      }
    }
  } catch {
    // ignore Web Audio autoplay or device restrictions
  }
}
