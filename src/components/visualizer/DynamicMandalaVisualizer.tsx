import { useCallback } from 'react';
import { SACRED_PALETTES, type SacredVisualizerBaseProps } from './types';
import {
  drawSacredRipples,
  useSacredCanvasVisualizer,
} from './useSacredAudioFrame';

export function DynamicMandalaVisualizer({
  height = 360,
  paletteId = 'saffron-temple',
  sensitivity = 1.15,
  rotationSpeed = 1,
  symmetryOrder = 16,
  interactive = true,
  showGuideLines = true,
  centerGlyph = 'ॐ',
  sanctumDark,
  ariaLabel = 'Interactive Dynamic Padma Mandala Audio Visualizer',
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
      const cx = w / 2 + (pointer.active ? pointer.nx * 8 : 0);
      const cy = h / 2 + (pointer.active ? pointer.ny * 8 : 0);
      const minDim = Math.min(w, h);
      const maxR = minDim * 0.44;
      const petals = Math.max(8, Math.min(32, Math.round(symmetryOrder)));

      // Background canvas fill + ambient sanctum glow
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const aura = ctx.createRadialGradient(
        cx,
        cy,
        maxR * 0.06,
        cx,
        cy,
        maxR * (1.08 + frame.rms * 0.25 + frame.beatPulse * 0.12)
      );
      aura.addColorStop(0, palette.glow);
      aura.addColorStop(0.55, dark ? 'rgba(245, 196, 81, 0.08)' : 'rgba(200, 66, 14, 0.07)');
      aura.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(cx, cy);

      // Optional sacred geometric guide rings
      if (showGuideLines) {
        const rings = [0.3, 0.56, 0.78, 0.96];
        ctx.save();
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.09)' : 'rgba(28,25,23,0.09)';
        ctx.lineWidth = 1;
        rings.forEach((factor, idx) => {
          ctx.beginPath();
          ctx.setLineDash(idx % 2 === 1 ? [3, 5] : []);
          ctx.arc(0, 0, maxR * factor, 0, Math.PI * 2);
          ctx.stroke();
        });
        ctx.restore();
      }

      // Outer harmonic audio rays (treble & mid reactive)
      ctx.save();
      ctx.rotate(frame.phase * 0.25);
      for (let i = 0; i < petals * 2; i += 1) {
        const angle = (i / (petals * 2)) * Math.PI * 2;
        const binIdx = Math.min(90, Math.floor((i % petals) * (64 / petals)) + 2);
        const energy = frame.active ? frame.freqBins[binIdx] / 255 : 0.14;
        const rStart = maxR * 0.64;
        const rEnd =
          maxR *
          (0.76 +
            energy * 0.26 * Math.min(1.6, sensitivity) +
            Math.sin(frame.phase * 2 + i * 0.6) * 0.025);

        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * rStart, Math.sin(angle) * rStart);
        ctx.lineTo(Math.cos(angle) * rEnd, Math.sin(angle) * rEnd);
        ctx.strokeStyle = i % 2 === 0 ? palette.gold : palette.secondary;
        ctx.globalAlpha = dark ? 0.35 + energy * 0.55 : 0.25 + energy * 0.55;
        ctx.lineWidth = 1.2 + energy * 1.4;
        ctx.stroke();
      }
      ctx.restore();

      // Layer 1: Outer Sacred Lotus Petals (counter-clockwise drift)
      ctx.save();
      ctx.rotate(-frame.phase * 0.22);
      for (let i = 0; i < petals; i += 1) {
        const angle = (i / petals) * Math.PI * 2;
        const symBin = Math.min(72, Math.floor(((i <= petals / 2 ? i : petals - i) / (petals / 2)) * 48) + 2);
        const binE = frame.active ? (frame.freqBins[symBin] / 255) * Math.min(1.6, sensitivity) : 0;
        const pointerBoost = pointer.active
          ? Math.max(
              0,
              Math.cos(angle - Math.atan2(pointer.ny, pointer.nx) + frame.phase * 0.22)
            ) * 0.09
          : 0;

        const baseR = maxR * 0.36;
        const tipR =
          maxR *
          (0.76 +
            binE * 0.22 +
            frame.bass * 0.08 +
            pointerBoost +
            Math.sin(frame.phase * 1.6 + i * 0.5) * 0.025);
        const spread = (Math.PI / petals) * (1.08 + binE * 0.18);

        ctx.save();
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(0, -baseR);
        ctx.bezierCurveTo(
          Math.sin(spread) * tipR * 0.62,
          -(baseR + tipR) * 0.52,
          Math.sin(spread) * tipR * 0.44,
          -tipR * 0.88,
          0,
          -tipR
        );
        ctx.bezierCurveTo(
          -Math.sin(spread) * tipR * 0.44,
          -tipR * 0.88,
          -Math.sin(spread) * tipR * 0.62,
          -(baseR + tipR) * 0.52,
          0,
          -baseR
        );
        ctx.closePath();

        ctx.fillStyle = palette.primary;
        ctx.globalAlpha = dark ? 0.2 + binE * 0.28 : 0.12 + binE * 0.24;
        ctx.fill();

        ctx.strokeStyle = palette.primary;
        ctx.globalAlpha = 0.62 + binE * 0.36;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Luminous lotus tip bindu bead
        ctx.beginPath();
        ctx.arc(0, -tipR - 3, 2.2 + binE * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = palette.gold;
        ctx.globalAlpha = 0.55 + binE * 0.45;
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // Layer 2: Inner Golden Ashtadala / Filigree Petals (clockwise)
      ctx.save();
      ctx.rotate(frame.phase * 0.34);
      const innerCount = Math.max(8, Math.floor(petals / 2));
      for (let i = 0; i < innerCount; i += 1) {
        const angle = (i / innerCount) * Math.PI * 2;
        const innerTip =
          maxR *
          (0.54 +
            frame.mid * 0.18 +
            frame.beatPulse * 0.06 +
            Math.cos(frame.phase * 2.1 - i) * 0.02);
        const innerBase = maxR * 0.22;
        const wCtrl = (Math.PI / innerCount) * innerTip * 0.55;

        ctx.save();
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(0, -innerBase);
        ctx.quadraticCurveTo(wCtrl, -(innerBase + innerTip) * 0.54, 0, -innerTip);
        ctx.quadraticCurveTo(-wCtrl, -(innerBase + innerTip) * 0.54, 0, -innerBase);
        ctx.closePath();

        ctx.fillStyle = palette.secondary;
        ctx.globalAlpha = dark ? 0.18 + frame.mid * 0.22 : 0.12 + frame.mid * 0.2;
        ctx.fill();
        ctx.strokeStyle = palette.gold;
        ctx.globalAlpha = 0.78;
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // Central Sanctum Medallion & Sacred Glyph
      const coreR = maxR * (0.21 + frame.bass * 0.045 + frame.beatPulse * 0.025);
      ctx.beginPath();
      ctx.arc(0, 0, coreR, 0, Math.PI * 2);
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.strokeStyle = palette.gold;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, coreR * 0.84, 0, Math.PI * 2);
      ctx.strokeStyle = palette.primary;
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.fillStyle = dark ? palette.gold : palette.primary;
      ctx.font = `600 ${Math.round(coreR * 1.05)}px "Noto Serif Devanagari", Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(centerGlyph, 0, 1);

      ctx.restore();

      // Interactive pointer click ripples
      drawSacredRipples(ctx, ripples, now, palette.gold, maxR * 0.95);
    },
    [centerGlyph, palette, sanctumDark, sensitivity, showGuideLines, symmetryOrder]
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
