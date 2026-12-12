import { useCallback } from 'react';
import { SACRED_PALETTES, type SacredVisualizerBaseProps } from './types';
import {
  drawSacredRipples,
  useSacredCanvasVisualizer,
} from './useSacredAudioFrame';

function drawTriangle(
  ctx: CanvasRenderingContext2D,
  r: number,
  pointingUp: boolean,
  yOffset = 0
) {
  const dir = pointingUp ? -1 : 1;
  ctx.beginPath();
  ctx.moveTo(0, dir * r + yOffset);
  ctx.lineTo(r * 0.9, -dir * r * 0.56 + yOffset);
  ctx.lineTo(-r * 0.9, -dir * r * 0.56 + yOffset);
  ctx.closePath();
}

export function SriYantraVisualizer({
  height = 360,
  paletteId = 'tirumala-gold',
  sensitivity = 1.15,
  rotationSpeed = 1,
  symmetryOrder = 16,
  interactive = true,
  showGuideLines = true,
  sanctumDark,
  ariaLabel = 'Interactive Sri Chakra Yantra Audio Visualizer',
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
      const cx = w / 2 + (pointer.active ? pointer.nx * 6 : 0);
      const cy = h / 2 + (pointer.active ? pointer.ny * 6 : 0);
      const R = Math.min(w, h) * 0.43;
      const outerPetals = Math.max(8, Math.min(24, Math.round(symmetryOrder)));

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Sanctum Golden Radial Glow
      const grad = ctx.createRadialGradient(
        cx,
        cy,
        4,
        cx,
        cy,
        R * (1.15 + frame.rms * 0.22)
      );
      grad.addColorStop(0, palette.glow);
      grad.addColorStop(0.6, dark ? 'rgba(245, 196, 81, 0.08)' : 'rgba(184, 122, 20, 0.06)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(cx, cy);

      // 1. Bhupura (Earth Square Sanctuary with 4 Cardinal T-Gates)
      const drawBhupura = (sq: number, lineWidth: number, alpha: number) => {
        const gW = sq * 0.24;
        const gD = sq * 0.095;
        ctx.beginPath();
        ctx.moveTo(-sq, -sq);
        ctx.lineTo(-gW, -sq);
        ctx.lineTo(-gW, -sq - gD);
        ctx.lineTo(gW, -sq - gD);
        ctx.lineTo(gW, -sq);
        ctx.lineTo(sq, -sq);

        ctx.lineTo(sq, -gW);
        ctx.lineTo(sq + gD, -gW);
        ctx.lineTo(sq + gD, gW);
        ctx.lineTo(sq, gW);
        ctx.lineTo(sq, sq);

        ctx.lineTo(gW, sq);
        ctx.lineTo(gW, sq + gD);
        ctx.lineTo(-gW, sq + gD);
        ctx.lineTo(-gW, sq);
        ctx.lineTo(-sq, sq);

        ctx.lineTo(-sq, gW);
        ctx.lineTo(-sq - gD, gW);
        ctx.lineTo(-sq - gD, -gW);
        ctx.lineTo(-sq, -gW);
        ctx.closePath();

        ctx.strokeStyle = palette.gold;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      };

      const bhupuraPulse = 1 + frame.bass * 0.025;
      drawBhupura(R * 0.94 * bhupuraPulse, 1.6, dark ? 0.65 : 0.72);
      if (showGuideLines) {
        drawBhupura(R * 0.87 * bhupuraPulse, 1.0, dark ? 0.35 : 0.42);
      }

      // 2. Shodashadala (Outer 16-Petal Lotus Ring, slow clockwise rotation)
      ctx.save();
      ctx.rotate(frame.phase * 0.16);
      const rOuterIn = R * 0.66;
      const rOuterTip = R * (0.82 + frame.treble * 0.075);
      for (let i = 0; i < outerPetals; i += 1) {
        const angle = (i / outerPetals) * Math.PI * 2;
        const bin = Math.min(80, Math.floor((i / outerPetals) * 56) + 4);
        const e = frame.active ? frame.freqBins[bin] / 255 : 0;
        const tip = rOuterTip + e * R * 0.06;

        ctx.save();
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(0, -rOuterIn);
        ctx.quadraticCurveTo(R * 0.11, -(rOuterIn + tip) * 0.5, 0, -tip);
        ctx.quadraticCurveTo(-R * 0.11, -(rOuterIn + tip) * 0.5, 0, -rOuterIn);
        ctx.closePath();
        ctx.fillStyle = palette.primary;
        ctx.globalAlpha = dark ? 0.16 + e * 0.25 : 0.1 + e * 0.22;
        ctx.fill();
        ctx.strokeStyle = palette.primary;
        ctx.globalAlpha = 0.68 + e * 0.3;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // 3. Ashtadala (Inner 8-Petal Lotus Ring, counter-clockwise rotation)
      ctx.save();
      ctx.rotate(-frame.phase * 0.24);
      const rMidIn = R * 0.51;
      const rMidTip = R * (0.66 + frame.mid * 0.06);
      for (let i = 0; i < 8; i += 1) {
        ctx.save();
        ctx.rotate((i / 8) * Math.PI * 2);
        ctx.beginPath();
        ctx.moveTo(0, -rMidIn);
        ctx.quadraticCurveTo(R * 0.15, -(rMidIn + rMidTip) * 0.5, 0, -rMidTip);
        ctx.quadraticCurveTo(-R * 0.15, -(rMidIn + rMidTip) * 0.5, 0, -rMidIn);
        ctx.closePath();
        ctx.fillStyle = palette.secondary;
        ctx.globalAlpha = dark ? 0.18 + frame.mid * 0.2 : 0.12 + frame.mid * 0.18;
        ctx.fill();
        ctx.strokeStyle = palette.gold;
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // Enclosing Navayoni Circle
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.515, 0, Math.PI * 2);
      ctx.fillStyle = bg;
      ctx.globalAlpha = dark ? 0.72 : 0.68;
      ctx.fill();
      ctx.globalAlpha = 0.88;
      ctx.strokeStyle = palette.gold;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 4. Nine Interlocking Navayoni Triangles (4 Shiva upward, 5 Shakti downward)
      const tilt = pointer.active ? pointer.nx * 0.06 : 0;
      ctx.save();
      ctx.rotate(tilt);

      const shivaSpecs = [
        { s: 0.48, y: 0.03 },
        { s: 0.39, y: 0.015 },
        { s: 0.29, y: 0.0 },
        { s: 0.19, y: -0.01 },
      ];
      shivaSpecs.forEach((tri, idx) => {
        const pulse = 1 + frame.bass * (0.09 + idx * 0.025) + frame.beatPulse * 0.03;
        drawTriangle(ctx, R * tri.s * pulse, true, R * tri.y);
        ctx.fillStyle = palette.primary;
        ctx.globalAlpha = dark ? 0.11 + frame.bass * 0.12 : 0.07 + frame.bass * 0.1;
        ctx.fill();
        ctx.strokeStyle = palette.primary;
        ctx.globalAlpha = 0.85 - idx * 0.06;
        ctx.lineWidth = 1.45;
        ctx.stroke();
      });

      const shaktiSpecs = [
        { s: 0.49, y: -0.03 },
        { s: 0.41, y: -0.015 },
        { s: 0.32, y: 0.0 },
        { s: 0.23, y: 0.015 },
        { s: 0.14, y: 0.02 },
      ];
      shaktiSpecs.forEach((tri, idx) => {
        const pulse = 1 + frame.mid * (0.1 + idx * 0.02) + frame.treble * 0.04;
        drawTriangle(ctx, R * tri.s * pulse, false, R * tri.y);
        ctx.strokeStyle = palette.gold;
        ctx.globalAlpha = 0.9 - idx * 0.05;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });
      ctx.restore();

      // 5. Supreme Central Bindu (pulses with live RMS + beat)
      const binduR = 4.2 + frame.rms * 5.2 + frame.beatPulse * 3.2;
      const binduGlow = ctx.createRadialGradient(0, 0, 1, 0, 0, binduR * 3.4);
      binduGlow.addColorStop(0, palette.gold);
      binduGlow.addColorStop(0.5, palette.glow);
      binduGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = binduGlow;
      ctx.beginPath();
      ctx.arc(0, 0, binduR * 3.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, binduR, 0, Math.PI * 2);
      ctx.fillStyle = palette.primary;
      ctx.globalAlpha = 1;
      ctx.fill();
      ctx.strokeStyle = palette.gold;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.restore();

      drawSacredRipples(ctx, ripples, now, palette.gold, R * 0.92);
    },
    [palette, sanctumDark, showGuideLines, symmetryOrder]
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
