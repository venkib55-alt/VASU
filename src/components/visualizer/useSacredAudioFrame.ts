import { useCallback, useEffect, useRef, useState } from 'react';
import { sacredSoundEngine } from '../../audio/sacredSoundEngine';
import type {
  SacredAudioFrame,
  SacredPointerState,
  SacredRipple,
} from './types';

interface UseSacredCanvasOptions {
  height: number;
  sensitivity: number;
  rotationSpeed: number;
  interactive: boolean;
  onInteract?: (coords: { nx: number; ny: number }) => void;
  draw: (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    frame: SacredAudioFrame,
    pointer: SacredPointerState,
    ripples: SacredRipple[],
    now: number
  ) => void;
}

/**
 * Shared HiDPI Canvas + real-time Web Audio reactivity loop for all
 * components in the Hindu Sacred Visualizer library.
 */
export function useSacredCanvasVisualizer({
  height,
  sensitivity,
  rotationSpeed,
  interactive,
  onInteract,
  draw,
}: UseSacredCanvasOptions) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [width, setWidth] = useState(520);
  const [isDarkDocument, setIsDarkDocument] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false
  );

  const drawRef = useRef(draw);
  const sensitivityRef = useRef(sensitivity);
  const speedRef = useRef(rotationSpeed);
  const pointerRef = useRef<SacredPointerState>({
    active: false,
    nx: 0,
    ny: 0,
    x: 0,
    y: 0,
  });
  const ripplesRef = useRef<SacredRipple[]>([]);

  useEffect(() => {
    drawRef.current = draw;
  }, [draw]);

  useEffect(() => {
    sensitivityRef.current = sensitivity;
  }, [sensitivity]);

  useEffect(() => {
    speedRef.current = rotationSpeed;
  }, [rotationSpeed]);

  // Sync with light/dark theme toggling on <html>
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const sync = () =>
      setIsDarkDocument(document.documentElement.classList.contains('dark'));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  // Responsive container width tracking
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const measure = () => {
      const next = Math.max(200, Math.floor(el.clientWidth));
      setWidth((prev) => (Math.abs(prev - next) > 1 ? next : prev));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const spawnRipple = useCallback((x: number, y: number, strength = 1) => {
    const now = performance.now();
    ripplesRef.current = [
      ...ripplesRef.current.filter((r) => now - r.bornAt < 1400).slice(-7),
      { x, y, bornAt: now, strength },
    ];
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!interactive) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointerRef.current = {
        active: true,
        x,
        y,
        nx: ((x / Math.max(1, rect.width)) - 0.5) * 2,
        ny: ((y / Math.max(1, rect.height)) - 0.5) * 2,
      };
    },
    [interactive]
  );

  const handlePointerLeave = useCallback(() => {
    pointerRef.current = {
      ...pointerRef.current,
      active: false,
      nx: 0,
      ny: 0,
    };
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!interactive) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const nx = ((x / Math.max(1, rect.width)) - 0.5) * 2;
      const ny = ((y / Math.max(1, rect.height)) - 0.5) * 2;
      spawnRipple(x, y, 1.15);
      onInteract?.({ nx, ny });
    },
    [interactive, onInteract, spawnRipple]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const freqBins = new Uint8Array(128);
    const timeBins = new Uint8Array(256);

    let rafId = 0;
    let phase = 0;
    let smoothBass = 0;
    let smoothMid = 0;
    let smoothTreble = 0;
    let smoothRms = 0;
    let smoothOmFund = 0;
    let smoothOmH2 = 0;
    let smoothOmH3 = 0;
    let smoothOmRes = 0;
    let beatPulse = 0;
    let prevBass = 0;

    const tick = (now: number) => {
      const sample = sacredSoundEngine.sampleAudio(freqBins, timeBins);
      const gain = sensitivityRef.current;
      const rawBass = sample.active ? Math.min(1, sample.bass * gain) : 0;
      const rawMid = sample.active ? Math.min(1, sample.mid * gain) : 0;
      const rawTreble = sample.active ? Math.min(1, sample.treble * gain) : 0;
      const rawRms = sample.active ? Math.min(1, sample.rms * gain) : 0;
      const rawOmFund = sample.active ? Math.min(1, sample.omFundamental * gain) : 0;
      const rawOmH2 = sample.active ? Math.min(1, sample.omHarmonic2 * gain) : 0;
      const rawOmH3 = sample.active ? Math.min(1, sample.omHarmonic3 * gain) : 0;
      const rawOmRes = sample.active ? Math.min(1, sample.omResonance * gain) : 0;

      // Smooth audio envelope for fluid meditative visuals
      smoothBass += (rawBass - smoothBass) * 0.22;
      smoothMid += (rawMid - smoothMid) * 0.2;
      smoothTreble += (rawTreble - smoothTreble) * 0.25;
      smoothRms += (rawRms - smoothRms) * 0.18;
      smoothOmFund += (rawOmFund - smoothOmFund) * (rawOmFund > smoothOmFund ? 0.16 : 0.08);
      smoothOmH2 += (rawOmH2 - smoothOmH2) * (rawOmH2 > smoothOmH2 ? 0.15 : 0.08);
      smoothOmH3 += (rawOmH3 - smoothOmH3) * (rawOmH3 > smoothOmH3 ? 0.15 : 0.08);
      smoothOmRes += (rawOmRes - smoothOmRes) * (rawOmRes > smoothOmRes ? 0.16 : 0.075);

      // Subtle beat transient detector
      const bassDelta = rawBass - prevBass;
      prevBass = rawBass;
      if (sample.active && bassDelta > 0.085) {
        beatPulse = Math.min(1, beatPulse + bassDelta * 2.4);
      } else {
        beatPulse *= 0.91;
      }

      const baseStep = reducedMotion ? 0.002 : sample.active ? 0.015 : 0.0065;
      phase += baseStep * Math.max(0.15, speedRef.current) * (1 + smoothRms * 0.55 + smoothOmRes * 0.35);

      // Prune finished ripples
      if (ripplesRef.current.length > 0) {
        ripplesRef.current = ripplesRef.current.filter((r) => now - r.bornAt < 1350);
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const frame: SacredAudioFrame = {
        active: sample.active,
        bass: smoothBass,
        mid: smoothMid,
        treble: smoothTreble,
        rms: smoothRms,
        beatPulse,
        phase,
        omFundamental: smoothOmFund,
        omHarmonic2: smoothOmH2,
        omHarmonic3: smoothOmH3,
        omResonance: smoothOmRes,
        dominantHz: sample.dominantHz,
        freqBins,
        timeBins,
      };

      drawRef.current(
        ctx,
        width,
        height,
        frame,
        pointerRef.current,
        ripplesRef.current,
        now
      );

      ctx.restore();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [height, width]);

  return {
    containerRef,
    canvasRef,
    width,
    isDarkDocument,
    spawnRipple,
    handlePointerMove,
    handlePointerLeave,
    handlePointerDown,
  };
}

/** Shared helper to draw expanding golden Nada click ripples */
export function drawSacredRipples(
  ctx: CanvasRenderingContext2D,
  ripples: SacredRipple[],
  now: number,
  color: string,
  maxRadius: number
): void {
  for (const r of ripples) {
    const t = Math.min(1, (now - r.bornAt) / 1300);
    const eased = 1 - Math.pow(1 - t, 3);
    const radius = 8 + eased * maxRadius * r.strength;
    const alpha = Math.max(0, (1 - t) * 0.72);

    ctx.save();
    ctx.beginPath();
    ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = Math.max(0.7, 2.2 * (1 - t));
    ctx.stroke();

    // Inner echo ring
    if (radius > 22) {
      ctx.beginPath();
      ctx.arc(r.x, r.y, radius * 0.66, 0, Math.PI * 2);
      ctx.globalAlpha = alpha * 0.55;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  }
}
