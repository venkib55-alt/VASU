import { useCallback } from 'react';
import { SACRED_PALETTES, type SacredVisualizerBaseProps } from './types';
import {
  drawSacredRipples,
  useSacredCanvasVisualizer,
} from './useSacredAudioFrame';

export function AnimatedOmVisualizer({
  height = 360,
  paletteId = 'kailasa-indigo',
  sensitivity = 1.15,
  rotationSpeed = 1,
  symmetryOrder = 12,
  interactive = true,
  showGuideLines = true,
  centerGlyph = 'ॐ',
  sanctumDark,
  ariaLabel = 'Interactive Animated Pranava Om Audio Visualizer',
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
      const cx = w / 2 + (pointer.active ? pointer.nx * 10 : 0);
      const cy = h / 2 + (pointer.active ? pointer.ny * 10 : 0);
      const R = Math.min(w, h) * 0.42;
      const orbCount = Math.max(6, Math.min(24, Math.round(symmetryOrder)));

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Cosmic Resonance Halo
      const haloR = R * (1.18 + frame.bass * 0.24 + frame.beatPulse * 0.14);
      const halo = ctx.createRadialGradient(cx, cy, R * 0.08, cx, cy, haloR);
      halo.addColorStop(0, palette.glow);
      halo.addColorStop(0.45, dark ? 'rgba(229, 192, 123, 0.12)' : 'rgba(200, 66, 14, 0.08)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(cx, cy);

      // 1. Live Circular Nada-Brahma Time-Domain Waveform Ring
      const samples = 128;
      ctx.beginPath();
      for (let i = 0; i <= samples; i += 1) {
        const idx = i % samples;
        const angle = (idx / samples) * Math.PI * 2 - Math.PI / 2;
        const tSample = frame.active ? (frame.timeBins[idx * 2] - 128) / 128 : 0;
        const fSample = frame.active ? frame.freqBins[Math.min(90, idx)] / 255 : 0;
        const idleBreath = Math.sin(angle * 4 + frame.phase * 1.8) * 0.04;
        const radius =
          R *
          (0.76 +
            idleBreath +
            tSample * 0.2 * Math.min(1.6, sensitivity) +
            fSample * 0.12);
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = palette.primary;
      ctx.globalAlpha = dark ? 0.12 + frame.rms * 0.16 : 0.07 + frame.rms * 0.12;
      ctx.fill();
      ctx.strokeStyle = palette.gold;
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = 2;
      ctx.stroke();

      // 2. Secondary Counter-Harmonic Frequency Crown
      ctx.beginPath();
      for (let i = 0; i <= samples; i += 1) {
        const idx = i % samples;
        const angle = (idx / samples) * Math.PI * 2 - Math.PI / 2 + frame.phase * 0.3;
        const fBin = Math.min(64, Math.abs(idx - samples / 2));
        const fEnergy = frame.active ? frame.freqBins[fBin] / 255 : 0.1;
        const radius =
          R * (0.58 + fEnergy * 0.18 + Math.cos(angle * 6 - frame.phase * 2.2) * 0.03);
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = palette.secondary;
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // 3. Expanding Sacred Sound-Wave Rings (A - U - M triad)
      if (showGuideLines) {
        for (let k = 0; k < 3; k += 1) {
          const cycle = (frame.phase * 0.16 + k / 3) % 1;
          const ringR = R * (0.34 + cycle * 0.72);
          ctx.beginPath();
          ctx.arc(0, 0, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = k === 1 ? palette.gold : palette.primary;
          ctx.globalAlpha = (1 - cycle) * (frame.active ? 0.48 : 0.25);
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      // 4. Orbiting Rudraksha / Mantra Resonance Orbs
      for (let i = 0; i < orbCount; i += 1) {
        const angle = (i / orbCount) * Math.PI * 2 + frame.phase * 0.42;
        const bin = Math.min(72, Math.floor((i / orbCount) * 48) + 2);
        const energy = frame.active ? frame.freqBins[bin] / 255 : 0.15;
        const orbitR = R * (0.9 + energy * 0.12);
        const ox = Math.cos(angle) * orbitR;
        const oy = Math.sin(angle) * orbitR;
        const dotR = 2.6 + energy * 3.8 + frame.beatPulse * 1.4;

        ctx.beginPath();
        ctx.arc(ox, oy, dotR, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? palette.gold : palette.secondary;
        ctx.globalAlpha = 0.5 + energy * 0.5;
        ctx.fill();
      }

      // 5. Glowing Sculpted Pranava Om Centerpiece
      const omScale =
        1 +
        (frame.active
          ? frame.bass * 0.14 + frame.rms * 0.1 + frame.beatPulse * 0.08
          : Math.sin(frame.phase * 1.4) * 0.035);

      ctx.save();
      ctx.scale(omScale, omScale);

      // Subtle glowing disc behind Om
      const omDisc = ctx.createRadialGradient(0, 0, 4, 0, 0, R * 0.44);
      omDisc.addColorStop(0, dark ? 'rgba(245, 196, 81, 0.28)' : 'rgba(200, 66, 14, 0.16)');
      omDisc.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = omDisc;
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.44, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 1;
      ctx.shadowColor = palette.gold;
      ctx.shadowBlur = dark ? 18 + frame.rms * 24 : 8 + frame.rms * 14;
      ctx.fillStyle = dark ? palette.gold : palette.primary;
      ctx.font = `700 ${Math.round(R * 0.72)}px "Noto Serif Devanagari", Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(centerGlyph, 0, R * 0.04);

      ctx.lineWidth = 1.2;
      ctx.strokeStyle = dark ? '#FFFBEB' : palette.gold;
      ctx.globalAlpha = 0.55 + frame.treble * 0.4;
      ctx.strokeText(centerGlyph, 0, R * 0.04);
      ctx.restore();

      ctx.restore();

      drawSacredRipples(ctx, ripples, now, palette.gold, R * 0.96);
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
