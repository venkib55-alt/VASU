import type { RagaInfo } from '../types';

const DURATION_SEC = 5.0;

/**
 * Resolve Shruti string (e.g. "C# / Kali 1 (1.5 Katta)", "D / Safed 2") into tonic Sa frequency in Hz.
 */
function parseShrutiToHz(shruti?: string): number {
  const s = (shruti || '').trim().toUpperCase();
  if (s.startsWith('C#') || s.startsWith('DB') || s.includes('KALI 1') || s.includes('1.5 KATTA')) {
    return 277.18; // C#4
  }
  if (s.startsWith('D#') || s.startsWith('EB') || s.includes('KALI 2') || s.includes('2.5 KATTA')) {
    return 311.13; // D#4
  }
  if (s.startsWith('F#') || s.startsWith('GB') || s.includes('KALI 3') || s.includes('4.5 KATTA')) {
    return 369.99; // F#4
  }
  if (s.startsWith('G#') || s.startsWith('AB') || s.includes('KALI 4') || s.includes('5.5 KATTA')) {
    return 415.3; // G#4
  }
  if (s.startsWith('A#') || s.startsWith('BB') || s.includes('KALI 5') || s.includes('6.5 KATTA')) {
    return 466.16; // A#4
  }
  if (s.startsWith('D') || s.includes('SAFED 2') || s.includes('2 KATTA')) {
    return 293.66; // D4
  }
  if (s.startsWith('E') || s.includes('SAFED 3') || s.includes('3 KATTA')) {
    return 329.63; // E4
  }
  if (s.startsWith('F') || s.includes('SAFED 4') || s.includes('4 KATTA')) {
    return 349.23; // F4
  }
  if (s.startsWith('G') || s.includes('SAFED 5') || s.includes('5 KATTA')) {
    return 392.0; // G4
  }
  if (s.startsWith('A') || s.includes('SAFED 6') || s.includes('6 KATTA')) {
    return 220.0; // A3
  }
  if (s.startsWith('B') || s.includes('SAFED 7') || s.includes('7 KATTA')) {
    return 246.94; // B3
  }
  return 261.63; // C4 (1 Katta default)
}

/**
 * Natural Indian classical just-intonation ratios for the 12 semitone swaras relative to Sa (0).
 */
const JUST_RATIOS: Record<number, number> = {
  0: 1.0, // Sa
  1: 16 / 15, // Komal Re (R1)
  2: 9 / 8, // Shuddha Re (R2)
  3: 6 / 5, // Komal Ga (G2)
  4: 5 / 4, // Shuddha Ga (G3)
  5: 4 / 3, // Shuddha Ma (M1)
  6: 45 / 32, // Tivra Ma (M2)
  7: 3 / 2, // Pa
  8: 8 / 5, // Komal Dha (D1)
  9: 5 / 3, // Shuddha Dha (D2)
  10: 9 / 5, // Komal Ni (N2)
  11: 15 / 8, // Shuddha Ni (N3)
  12: 2.0, // Tara Sa (Ṡ)
};

function swaraHz(tonicHz: number, semitone: number): number {
  const octShift = Math.floor(semitone / 12);
  const mod = ((semitone % 12) + 12) % 12;
  const ratio = JUST_RATIOS[mod] ?? Math.pow(2, mod / 12);
  return tonicHz * ratio * Math.pow(2, octShift);
}

interface ActivePlayback {
  ctx: AudioContext;
  masterGain: GainNode;
  rafId: number;
  timeoutId: number;
  stopped: boolean;
}

type PreviewStateListener = (state: { isPlaying: boolean; rasa?: string }) => void;

class RagaPreviewSynth {
  private active: ActivePlayback | null = null;
  private listeners = new Set<PreviewStateListener>();

  public subscribe(listener: PreviewStateListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(state: { isPlaying: boolean; rasa?: string }): void {
    this.listeners.forEach((fn) => fn(state));
  }

  public stop(): void {
    const current = this.active;
    if (!current || current.stopped) return;
    current.stopped = true;
    this.active = null;
    this.emit({ isPlaying: false });

    window.cancelAnimationFrame(current.rafId);
    window.clearTimeout(current.timeoutId);

    try {
      const now = current.ctx.currentTime;
      current.masterGain.gain.cancelScheduledValues(now);
      current.masterGain.gain.setValueAtTime(
        Math.max(0.0001, current.masterGain.gain.value),
        now
      );
      current.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      window.setTimeout(() => {
        void current.ctx.close().catch(() => undefined);
      }, 130);
    } catch {
      void current.ctx.close().catch(() => undefined);
    }
  }

  public play(options: {
    ragaInfo: RagaInfo;
    shruti?: string;
    onProgress?: (progress: number) => void;
    onEnd?: () => void;
  }): boolean {
    this.stop();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      options.onEnd?.();
      return false;
    }

    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => undefined);
    }

    const tonicHz = parseShrutiToHz(options.shruti);
    const arohana =
      options.ragaInfo.arohanaSemitones && options.ragaInfo.arohanaSemitones.length >= 4
        ? options.ragaInfo.arohanaSemitones
        : [0, 2, 4, 7, 9, 12];
    const avarohana =
      options.ragaInfo.avarohanaSemitones && options.ragaInfo.avarohanaSemitones.length >= 4
        ? options.ragaInfo.avarohanaSemitones
        : [...arohana].reverse();

    // Choose authentic Tanpura drone companion note: Pa (7) if present, else Ma (5) for ragas like Malkauns/Abhogi
    const hasPa = arohana.includes(7) || avarohana.includes(7);
    const droneSecondSemitone = hasPa ? 7 : 5;

    const now = ctx.currentTime + 0.03;

    // Master bus + warm low-pass temple filter + gentle echo delay
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.32, now + 0.25);
    masterGain.gain.setValueAtTime(0.32, now + DURATION_SEC - 0.55);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + DURATION_SEC);
    masterGain.connect(ctx.destination);

    const warmFilter = ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.setValueAtTime(1950, now);
    warmFilter.Q.setValueAtTime(0.85, now);
    warmFilter.connect(masterGain);

    // Subtle acoustic space delay for temple hall resonance
    const delay = ctx.createDelay(0.5);
    delay.delayTime.setValueAtTime(0.22, now);
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.setValueAtTime(0.24, now);
    const delayWet = ctx.createGain();
    delayWet.gain.setValueAtTime(0.22, now);
    warmFilter.connect(delay);
    delay.connect(delayFeedback);
    delayFeedback.connect(delay);
    delay.connect(delayWet);
    delayWet.connect(masterGain);

    // 1. Soft Tanpura Drone (lower Sa + lower Pa/Ma)
    const droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0.0001, now);
    droneGain.gain.linearRampToValueAtTime(0.18, now + 0.45);
    droneGain.gain.setValueAtTime(0.18, now + DURATION_SEC - 0.6);
    droneGain.gain.exponentialRampToValueAtTime(0.0001, now + DURATION_SEC);
    droneGain.connect(warmFilter);

    const droneNotes = [
      { hz: swaraHz(tonicHz, -12), type: 'triangle' as OscillatorType, gain: 0.65 },
      { hz: swaraHz(tonicHz, droneSecondSemitone - 12), type: 'sine' as OscillatorType, gain: 0.42 },
      { hz: tonicHz, type: 'sine' as OscillatorType, gain: 0.28 },
    ];

    droneNotes.forEach((d) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = d.type;
      osc.frequency.setValueAtTime(d.hz, now);
      g.gain.setValueAtTime(d.gain, now);
      osc.connect(g);
      g.connect(droneGain);
      osc.start(now);
      osc.stop(now + DURATION_SEC + 0.05);
    });

    // 2. Expressive 5-second Raga Alap Phrase (Arohana -> peak breath -> Avarohana -> Sa resolve)
    const melodyNotes = [...arohana, ...avarohana.slice(1)];
    const startOffset = 0.28;
    const endResolve = DURATION_SEC - 0.72;
    const phraseSpan = Math.max(2.4, endResolve - startOffset);
    const stepDur = phraseSpan / Math.max(1, melodyNotes.length - 1);

    // Dual-oscillator acoustic flute/veena lead voice with gentle meend (glide) & soft vibrato
    const leadOsc1 = ctx.createOscillator();
    const leadOsc2 = ctx.createOscillator();
    leadOsc1.type = 'triangle';
    leadOsc2.type = 'sine';

    const leadOsc2Gain = ctx.createGain();
    leadOsc2Gain.gain.setValueAtTime(0.45, now);

    // Subtle gamaka/vibrato LFO
    const vibrato = ctx.createOscillator();
    const vibratoDepth = ctx.createGain();
    vibrato.frequency.setValueAtTime(4.8, now);
    vibratoDepth.gain.setValueAtTime(2.2, now);
    vibrato.connect(vibratoDepth);
    vibratoDepth.connect(leadOsc1.frequency);
    vibratoDepth.connect(leadOsc2.frequency);

    const leadEnv = ctx.createGain();
    leadEnv.gain.setValueAtTime(0.0001, now);

    leadOsc1.connect(leadEnv);
    leadOsc2.connect(leadOsc2Gain);
    leadOsc2Gain.connect(leadEnv);
    leadEnv.connect(warmFilter);

    const firstHz = swaraHz(tonicHz, melodyNotes[0]);
    leadOsc1.frequency.setValueAtTime(firstHz, now);
    leadOsc2.frequency.setValueAtTime(firstHz * 2, now); // soft octave shimmer

    melodyNotes.forEach((semi, idx) => {
      const noteTime = now + startOffset + idx * stepDur;
      const hz = swaraHz(tonicHz, semi);
      const isLast = idx === melodyNotes.length - 1;
      const glideTime = Math.min(0.075, stepDur * 0.28);

      if (idx === 0) {
        leadOsc1.frequency.setValueAtTime(hz, noteTime);
        leadOsc2.frequency.setValueAtTime(hz * 2, noteTime);
        leadEnv.gain.setValueAtTime(0.0001, noteTime);
        leadEnv.gain.linearRampToValueAtTime(0.68, noteTime + 0.08);
      } else {
        // Gentle Indian classical meend pitch glide into each swara
        leadOsc1.frequency.exponentialRampToValueAtTime(hz, noteTime + glideTime);
        leadOsc2.frequency.exponentialRampToValueAtTime(hz * 2, noteTime + glideTime);
        // Subtle breath articulation between notes
        leadEnv.gain.setValueAtTime(0.44, noteTime);
        leadEnv.gain.linearRampToValueAtTime(isLast ? 0.72 : 0.64, noteTime + glideTime + 0.03);
      }

      if (isLast) {
        leadEnv.gain.setValueAtTime(0.68, noteTime + 0.28);
        leadEnv.gain.exponentialRampToValueAtTime(0.0001, now + DURATION_SEC - 0.06);
      }
    });

    leadOsc1.start(now);
    leadOsc2.start(now);
    vibrato.start(now);
    leadOsc1.stop(now + DURATION_SEC + 0.05);
    leadOsc2.stop(now + DURATION_SEC + 0.05);
    vibrato.stop(now + DURATION_SEC + 0.05);

    const startWall = performance.now();
    const playback: ActivePlayback = {
      ctx,
      masterGain,
      rafId: 0,
      timeoutId: 0,
      stopped: false,
    };
    this.active = playback;
    this.emit({ isPlaying: true, rasa: options.ragaInfo.rasa });

    const tick = () => {
      if (playback.stopped) return;
      const elapsedSec = (performance.now() - startWall) / 1000;
      const pct = Math.max(0, Math.min(1, elapsedSec / DURATION_SEC));
      options.onProgress?.(pct);
      if (pct < 1) {
        playback.rafId = window.requestAnimationFrame(tick);
      }
    };
    playback.rafId = window.requestAnimationFrame(tick);

    playback.timeoutId = window.setTimeout(() => {
      if (playback.stopped) return;
      playback.stopped = true;
      if (this.active === playback) {
        this.active = null;
      }
      this.emit({ isPlaying: false });
      window.cancelAnimationFrame(playback.rafId);
      options.onProgress?.(1);
      options.onEnd?.();
      void ctx.close().catch(() => undefined);
    }, DURATION_SEC * 1000 + 80);

    return true;
  }
}

export const ragaPreviewSynth = new RagaPreviewSynth();
