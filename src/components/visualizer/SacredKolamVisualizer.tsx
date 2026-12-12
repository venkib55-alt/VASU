import { useCallback } from 'react';
import { SACRED_PALETTES, type SacredVisualizerBaseProps } from './types';
import {
  drawSacredRipples,
  useSacredCanvasVisualizer,
} from './useSacredAudioFrame';

export function SacredKolamVisualizer({
  height = 360,
  paletteId = 'shakti-crimson',
  sensitivity = 1.15,
  rotationSpeed = 1,
  symmetryOrder = 12,
  interactive = true,
  showGuideLines = true,
  sanctumDark,
  ariaLabel = 'Interactive Temple Pulli Kolam Audio Visualizer',
  className = '',
  onInteract,
}: SacredVisualizerBaseProps) {
  const palette = SACRED_PALETTES[paletteId];

  const draw = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
      frame: Parameters<Parameters<typeof useSacredCanvasVisualizer>[0]['draw']>[3],
      pointer: Parameters<Parameters<typeof useSacredCanvasVisualizer>[0]['draw']>[4],
      ripples: Parameters<Parameters<typeof useSacredCanvasVisualizer>[0]['draw']>[5],
      now: number
    ) => {
      const dark =
        sanctumDark ??
        (typeof document !== 'undefined' &&
          document.documentElement.classList.contains('dark'));
      const bg = dark ? palette.bgDark : palette.bgLight;
      const cx = w / 2 + (pointer.active ? pointer.nx * 7 : 0);
      const cy = h / 2 + (pointer.active ? pointer.ny * 7 : 0);
      const R = Math.min(w, h) * 0.43;
      const folds = Math.max(6, Math.min(20, Math.round(symmetryOrder)));

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(cx, cy);

      // 1. Sacred Pulli (Rice-Flour Dot Lattice) arranged in concentric diamond rings
      if (showGuideLines) {
        const rings = [0.24, 0.48, 0.72, 0.94];
        rings.forEach((rf, ringIdx) => {
          const count = Math.max(4, Math.floor((folds * (ringIdx + 1)) / 2));
          for (let i = 0; i < count; i += 1) {
            const a = (i / count) * Math.PI * 2 + (ringIdx % 2 === 0 ? 0 : Math.PI / count);
            const r = R * rf * (1 + frame.bass * 0.04);
            ctx.beginPath();
            ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 2.1 + frame.treble * 1.4, 0, Math.PI * 2);
            ctx.fillStyle = dark ? '#F4EFE6' : palette.primary;
            ctx.globalAlpha = dark ? 0.45 + frame.treble * 0.4 : 0.35 + frame.treble * 0.4;
            ctx.fill();
          }
        });
      }

      // 2. Continuous Hypotrochoid / Sikku Kolam Infinity Loops
      const drawKolamCurve = (
        scale: number,
        k: number,
        rot: number,
        stroke: string,
        lineW: number,
        alpha: number,
        audioMod: number
      ) => {
        ctx.save();
        ctx.rotate(rot);
        ctx.beginPath();
        const steps = 220;
        for (let i = 0; i <= steps; i += 1) {
          const t = (i / steps) * Math.PI * 2;
          const rCurve =
            R *
            scale *
            (0.66 +
              0.34 * Math.cos(k * t) +
              audioMod * 0.14 * Math.sin(k * 2 * t + frame.phase * 2));
          const x = Math.cos(t) * rCurve;
          const y = Math.sin(t) * rCurve;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = stroke;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = lineW;
        ctx.stroke();
        ctx.restore();
      };

      // Outer white rice-flour / gold Kolam loop
      drawKolamCurve(
        0.95 + frame.bass * 0.06,
        folds / 2,
        frame.phase * 0.14,
        dark ? '#FAF6EE' : palette.primary,
        2.1,
        dark ? 0.88 : 0.82,
        frame.mid * Math.min(1.5, sensitivity)
      );

      // Intertwined Kumkum/Gold counter-loop
      drawKolamCurve(
        0.74 + frame.mid * 0.08,
        folds / 2,
        -frame.phase * 0.2 + Math.PI / folds,
        palette.gold,
        1.75,
        0.9,
        frame.treble * Math.min(1.5, sensitivity)
      );

      // Inner sacred star braid
      drawKolamCurve(
        0.48 + frame.beatPulse * 0.06,
        Math.max(4, Math.floor(folds / 2)),
        frame.phase * 0.28,
        palette.secondary,
        1.5,
        0.82,
        frame.bass
      );

      // Center Kumkum-Turmeric Deepam Bindu
      ctx.beginPath();
      ctx.arc(0, 0, 7 + frame.rms * 6 + frame.beatPulse * 3, 0, Math.PI * 2);
      ctx.fillStyle = palette.primary;
      ctx.globalAlpha = 0.95;
      ctx.fill();
      ctx.strokeStyle = palette.gold;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.restore();

      drawSacredRipples(ctx, ripples, now, palette.gold, R * 0.94);
    },
    [palette, sanctumDark, sensitivity, showGuideLines, symmetryOrder]
  );

  const {
    containerRef,
    canvasRef,
    handlePointerDown,
    handlePointerLeave,
    handlePointerMove,
  } = useSacredCanvasVisualizer({
    height,
    sensitivity,
    rotationSpeed,
    interactive,
    onInteract,
    draw,
  });

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden select-none ${className}`}
      style={{ height }}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={ariaLabel}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        className={`block w-full h-full ${interactive ? 'cursor-pointer' : ''}`}
      />
    </div>
  );
}
