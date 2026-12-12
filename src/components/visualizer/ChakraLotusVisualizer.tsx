import { useCallback, useState } from 'react';
import {
  SACRED_PALETTES,
  SEVEN_CHAKRAS,
  type SacredVisualizerBaseProps,
} from './types';
import {
  drawSacredRipples,
  useSacredCanvasVisualizer,
} from './useSacredAudioFrame';
import { smootherStep, traceOrganicLotusPetalCanvas } from './organicLotusGeometry';

export interface ChakraLotusVisualizerProps extends SacredVisualizerBaseProps {
  /** Index 0 (Muladhara) .. 6 (Sahasrara). If omitted, component manages interactive chakra selection. */
  chakraIndex?: number;
  /** Show interactive compact 7-chakra selector along bottom edge */
  showChakraSelector?: boolean;
}

export function ChakraLotusVisualizer({
  height = 360,
  paletteId = 'vrindavan-peacock',
  sensitivity = 1.15,
  rotationSpeed = 1,
  interactive = true,
  showGuideLines = true,
  sanctumDark,
  chakraIndex,
  showChakraSelector = true,
  ariaLabel = 'Interactive Sapta Chakra Lotus Audio Visualizer',
  className = '',
  onInteract,
}: ChakraLotusVisualizerProps) {
  const [internalChakraIdx, setInternalChakraIdx] = useState(3); // Anahata default
  const activeIdx =
    typeof chakraIndex === 'number'
      ? Math.max(0, Math.min(SEVEN_CHAKRAS.length - 1, chakraIndex))
      : internalChakraIdx;
  const chakra = SEVEN_CHAKRAS[activeIdx];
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
      const cy =
        (showChakraSelector ? h * 0.45 : h * 0.5) +
        (pointer.active ? pointer.ny * 7 : 0);
      const R = Math.min(w, showChakraSelector ? h * 0.84 : h) * 0.42;

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Chakra Aura Glow
      const aura = ctx.createRadialGradient(
        cx,
        cy,
        4,
        cx,
        cy,
        R * (1.22 + frame.rms * 0.22 + frame.omResonance * 0.24)
      );
      aura.addColorStop(0, `${chakra.accent}55`);
      aura.addColorStop(0.55, `${chakra.color}22`);
      aura.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(cx, cy);

      // Subtle Ida & Pingala breath helix rings + Om harmonic standing-wave ring
      if (showGuideLines) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, R * (0.94 + frame.omFundamental * 0.08 + frame.bass * 0.03), 0, Math.PI * 2);
        ctx.strokeStyle = chakra.accent;
        ctx.globalAlpha = dark ? 0.24 + frame.omResonance * 0.22 : 0.2 + frame.omResonance * 0.18;
        ctx.setLineDash([4, 6]);
        ctx.lineWidth = 1.15;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, R * (0.76 + frame.omHarmonic2 * 0.07), 0, Math.PI * 2);
        ctx.setLineDash([]);
        ctx.globalAlpha = (dark ? 0.16 : 0.12) + frame.omHarmonic2 * 0.24;
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.restore();
      }

      // Organic 2-tier Blooming Chakra Lotus Petals synchronized to Om harmonics
      const petals = chakra.petals;
      const GOLDEN_ANGLE = 2.399963229728653;
      const baseUnfold = frame.active
        ? Math.min(1.12, 0.44 + frame.omFundamental * 0.42 + frame.rms * 0.24 + Math.sin(frame.phase * 1.15) * 0.05)
        : 0.52 + Math.sin(frame.phase * 0.95) * 0.1;
      const innerUnfold = frame.active
        ? Math.min(1.08, 0.36 + frame.omHarmonic2 * 0.44 + frame.omHarmonic3 * 0.22 + Math.sin(frame.phase * 1.15 - 0.6) * 0.05)
        : 0.42 + Math.sin(frame.phase * 0.95 - 0.55) * 0.09;

      // Outer Calyx Tier
      ctx.save();
      ctx.rotate(frame.phase * 0.22);
      for (let i = 0; i < petals; i += 1) {
        const angle = (i / petals) * Math.PI * 2;
        const bin = Math.min(72, Math.floor((i / Math.max(1, petals)) * 48) + 2);
        const energy = frame.active ? (frame.freqBins[bin] / 255) * Math.min(1.5, sensitivity) : 0;
        const maxHalfW =
          petals === 2
            ? R * 0.34
            : Math.min(R * 0.28, (Math.PI / petals) * R * 0.86);
        const curlSway = Math.sin(frame.phase * 1.15 + i * GOLDEN_ANGLE) * (0.32 + frame.omFundamental * 0.55);

        ctx.save();
        ctx.rotate(angle + curlSway * 0.045);
        const { tipX, tipY, baseY } = traceOrganicLotusPetalCanvas(ctx, {
          innerR: R * 0.32,
          outerR: R * 0.96,
          maxHalfWidth: maxHalfW,
          unfold: baseUnfold + energy * 0.14,
          curlSway,
          harmonicLift: frame.omFundamental * 0.22 + energy * 0.12,
        });

        ctx.fillStyle = chakra.color;
        ctx.globalAlpha = dark ? 0.26 + energy * 0.24 + frame.omFundamental * 0.14 : 0.15 + energy * 0.22 + frame.omFundamental * 0.12;
        ctx.fill();
        ctx.strokeStyle = dark ? chakra.accent : chakra.color;
        ctx.globalAlpha = Math.min(1, 0.72 + energy * 0.22 + frame.omResonance * 0.12);
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Delicate botanical midrib vein
        ctx.beginPath();
        ctx.moveTo(0, baseY);
        ctx.quadraticCurveTo(tipX * 0.45, (baseY + tipY) * 0.52, tipX * 0.78, baseY + (tipY - baseY) * 0.74);
        ctx.strokeStyle = palette.gold;
        ctx.globalAlpha = (dark ? 0.34 : 0.24) + frame.omResonance * 0.24;
        ctx.lineWidth = 0.85;
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // Staggered Inner Silken Corolla Tier (driven by 272.2 Hz / 408.3 Hz Om harmonics)
      if (petals >= 4) {
        const innerCount = Math.max(4, Math.min(12, petals));
        ctx.save();
        ctx.rotate(-frame.phase * 0.16);
        for (let i = 0; i < innerCount; i += 1) {
          const angle = ((i + 0.5) / innerCount) * Math.PI * 2;
          const curlSway = Math.cos(frame.phase * 1.32 - i * GOLDEN_ANGLE) * (0.36 + frame.omHarmonic2 * 0.52);
          ctx.save();
          ctx.rotate(angle + curlSway * 0.05);
          traceOrganicLotusPetalCanvas(ctx, {
            innerR: R * 0.26,
            outerR: R * 0.74,
            maxHalfWidth: Math.min(R * 0.2, (Math.PI / innerCount) * R * 0.68),
            unfold: innerUnfold,
            curlSway,
            harmonicLift: frame.omHarmonic2 * 0.24 + frame.omHarmonic3 * 0.12,
          });
          ctx.fillStyle = chakra.accent;
          ctx.globalAlpha = dark ? 0.14 + frame.omHarmonic2 * 0.18 : 0.1 + frame.omHarmonic2 * 0.14;
          ctx.fill();
          ctx.strokeStyle = palette.gold;
          ctx.globalAlpha = 0.36 + smootherStep(0, 1, innerUnfold) * 0.32 + frame.omHarmonic3 * 0.2;
          ctx.lineWidth = 1.0;
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }

      // Golden Stamen Anther Dots around the Chakra Core
      const stamenCount = 16;
      const stamenR = R * (0.31 + smootherStep(0, 1, innerUnfold) * 0.05 + frame.omResonance * 0.03);
      for (let s = 0; s < stamenCount; s += 1) {
        const a = (s / stamenCount) * Math.PI * 2 + frame.phase * 0.12;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * stamenR, Math.sin(a) * stamenR, 1.5 + frame.omHarmonic3 * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = palette.gold;
        ctx.globalAlpha = 0.42 + frame.omResonance * 0.42;
        ctx.fill();
      }

      // Inner Sacred Yantra Geometry inside the Chakra (Shatkona / Square / Triangle)
      ctx.save();
      ctx.rotate(-frame.phase * 0.18);
      const yR = R * (0.42 + frame.bass * 0.06 + frame.beatPulse * 0.03);
      ctx.strokeStyle = dark ? chakra.accent : chakra.color;
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = 1.5;

      if (activeIdx === 0) {
        // Muladhara Earth Square
        const s = yR * 0.75;
        ctx.strokeRect(-s, -s, s * 2, s * 2);
      } else if (activeIdx === 3) {
        // Anahata Shatkona (6-pointed heart star)
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(0, dir * yR);
          ctx.lineTo(yR * 0.866, -dir * yR * 0.5);
          ctx.lineTo(-yR * 0.866, -dir * yR * 0.5);
          ctx.closePath();
          ctx.stroke();
        }
      } else {
        // Downward/Upward Sacred Energy Triangle
        const dir = activeIdx % 2 === 0 ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(0, dir * yR);
        ctx.lineTo(yR * 0.866, -dir * yR * 0.5);
        ctx.lineTo(-yR * 0.866, -dir * yR * 0.5);
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();

      // Core Bija Mantra Medallion
      const coreR = R * (0.24 + frame.rms * 0.04);
      ctx.beginPath();
      ctx.arc(0, 0, coreR, 0, Math.PI * 2);
      ctx.fillStyle = bg;
      ctx.globalAlpha = 0.94;
      ctx.fill();
      ctx.strokeStyle = dark ? chakra.accent : chakra.color;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.fillStyle = dark ? chakra.accent : chakra.color;
      ctx.font = `700 ${Math.round(coreR * 1.0)}px "Noto Serif Devanagari", Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(chakra.bija, 0, 1);

      ctx.restore();

      drawSacredRipples(ctx, ripples, now, chakra.accent, R * 0.95);
    },
    [activeIdx, chakra, palette, sanctumDark, sensitivity, showChakraSelector, showGuideLines]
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

      {showChakraSelector && typeof chakraIndex !== 'number' && (
        <div className="absolute inset-x-0 bottom-2.5 px-3 flex items-center justify-center gap-1.5 flex-wrap pointer-events-auto">
          {SEVEN_CHAKRAS.map((c, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setInternalChakraIdx(idx)}
                className={`px-2 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap border ${
                  active
                    ? 'bg-black/75 text-white border-white/40'
                    : 'bg-black/35 text-white/80 border-white/15 hover:bg-black/55'
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
