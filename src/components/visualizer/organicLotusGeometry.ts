/**
 * Procedural botanical geometry for organic Indian Lotus (Nelumbo nucifera)
 * petal unfolding synchronized to 136.1 Hz Om chant harmonics.
 *
 * Unlike rigid scale(x, y) transforms, these functions morph actual cubic-Bézier
 * control points from a tightly cupped lotus bud (unfold = 0) through half-open
 * awakening (unfold = 0.5) to a lush, wide, pointed Padma blossom (unfold = 1).
 */

export interface OrganicPetalParams {
  /** Base attachment distance from lotus center (px) */
  innerR: number;
  /** Maximum petal tip reach at full bloom (px) */
  outerR: number;
  /** Maximum half-width of the petal belly at full bloom (px) */
  maxHalfWidth: number;
  /** Organic unfolding progress in [0, 1] (0 = cupped bud, 1 = full bloom) */
  unfold: number;
  /** Gentle organic lateral bend / wind-breath sway in [-1, 1] */
  curlSway: number;
  /** Subtle harmonic tip elongation driven by Om resonance [0, 0.35] */
  harmonicLift: number;
}

/**
 * Smooth S-curve (quintic smootherstep) for botanical growth transitions
 * with zero sudden acceleration at start or end of petal unfurling.
 */
export function smootherStep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1e-5, edge1 - edge0)));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

/**
 * Builds an organic SVG path (`d` attribute) for a single lotus petal pointing
 * along the negative Y-axis (0, -R), morphing its silhouette smoothly from a
 * slender cupped bud into a broad, acuminate-tipped sacred lotus petal.
 */
export function buildOrganicLotusPetalPath({
  innerR,
  outerR,
  maxHalfWidth,
  unfold,
  curlSway,
  harmonicLift,
}: OrganicPetalParams): string {
  const u = Math.max(0, Math.min(1.18, unfold));
  const openCurve = smootherStep(0, 1, Math.min(1, u));
  const overBloom = Math.max(0, u - 1);

  // Base lifts slightly outward as the lotus opens, revealing the golden stamen core
  const baseY = -(innerR * (0.72 + openCurve * 0.28));

  // Tip extends smoothly outward with harmonic Om lift
  const reach = innerR + (outerR - innerR) * (0.48 + openCurve * 0.52 + harmonicLift * 0.36 + overBloom * 0.12);
  const tipY = -reach;

  // Botanical silhouette width: slender teardrop in bud, lush flared belly when open
  const bellyWidth = maxHalfWidth * (0.36 + openCurve * 0.64 + overBloom * 0.14);
  const shoulderWidth = bellyWidth * (0.44 + openCurve * 0.38);
  const neckWidth = bellyWidth * (0.24 + openCurve * 0.16);

  // Vertical positions of control points shift organically as petal curls open
  const span = reach - Math.abs(baseY);
  const lowerBellyY = baseY - span * (0.26 + openCurve * 0.08);
  const upperShoulderY = baseY - span * (0.68 - openCurve * 0.06);
  const acuminateTipY = baseY - span * (0.88 + openCurve * 0.04);

  // Subtle natural asymmetry / tip sway so petals feel alive rather than stamped
  const swayPx = curlSway * maxHalfWidth * 0.16;
  const tipX = swayPx * 1.15;

  // Right flank: base -> wide lower belly -> curving upper shoulder -> pointed lotus apex
  // Left flank: pointed apex -> mirrored shoulder -> lower belly -> base
  return (
    `M 0 ${baseY.toFixed(1)} ` +
    `C ${(neckWidth + swayPx * 0.25).toFixed(1)} ${lowerBellyY.toFixed(1)}, ` +
    `${(bellyWidth + swayPx * 0.45).toFixed(1)} ${upperShoulderY.toFixed(1)}, ` +
    `${(shoulderWidth * 0.42 + swayPx * 0.8).toFixed(1)} ${acuminateTipY.toFixed(1)} ` +
    `Q ${(shoulderWidth * 0.18 + tipX * 0.9).toFixed(1)} ${(tipY + span * 0.06).toFixed(1)}, ` +
    `${tipX.toFixed(1)} ${tipY.toFixed(1)} ` +
    `Q ${(-shoulderWidth * 0.18 + tipX * 0.9).toFixed(1)} ${(tipY + span * 0.06).toFixed(1)}, ` +
    `${(-shoulderWidth * 0.42 + swayPx * 0.8).toFixed(1)} ${acuminateTipY.toFixed(1)} ` +
    `C ${(-bellyWidth + swayPx * 0.45).toFixed(1)} ${upperShoulderY.toFixed(1)}, ` +
    `${(-neckWidth + swayPx * 0.25).toFixed(1)} ${lowerBellyY.toFixed(1)}, ` +
    `0 ${baseY.toFixed(1)} Z`
  );
}

/**
 * Builds the delicate central botanical midrib vein running up the heart of a lotus petal.
 */
export function buildOrganicLotusVeinPath({
  innerR,
  outerR,
  maxHalfWidth,
  unfold,
  curlSway,
  harmonicLift,
}: OrganicPetalParams): string {
  const u = Math.max(0, Math.min(1.18, unfold));
  const openCurve = smootherStep(0, 1, Math.min(1, u));
  const overBloom = Math.max(0, u - 1);

  const baseY = -(innerR * (0.76 + openCurve * 0.28));
  const reach = innerR + (outerR - innerR) * (0.48 + openCurve * 0.52 + harmonicLift * 0.36 + overBloom * 0.12);
  const veinEndY = -(innerR + (reach - innerR) * (0.68 + openCurve * 0.16));
  const midY = (baseY + veinEndY) * 0.5;
  const swayPx = curlSway * maxHalfWidth * 0.14;

  return `M 0 ${baseY.toFixed(1)} Q ${(swayPx * 0.55).toFixed(1)} ${midY.toFixed(1)}, ${(swayPx * 0.95).toFixed(1)} ${veinEndY.toFixed(1)}`;
}

/**
 * Draws a single organic unfolding lotus petal directly onto a 2D Canvas context
 * (used by ChakraLotusVisualizer & Canvas Sacred Studio).
 */
export function traceOrganicLotusPetalCanvas(
  ctx: CanvasRenderingContext2D,
  params: OrganicPetalParams
): { tipX: number; tipY: number; baseY: number } {
  const { innerR, outerR, maxHalfWidth, unfold, curlSway, harmonicLift } = params;
  const u = Math.max(0, Math.min(1.18, unfold));
  const openCurve = smootherStep(0, 1, Math.min(1, u));
  const overBloom = Math.max(0, u - 1);

  const baseY = -(innerR * (0.72 + openCurve * 0.28));
  const reach = innerR + (outerR - innerR) * (0.48 + openCurve * 0.52 + harmonicLift * 0.36 + overBloom * 0.12);
  const tipY = -reach;

  const bellyWidth = maxHalfWidth * (0.36 + openCurve * 0.64 + overBloom * 0.14);
  const shoulderWidth = bellyWidth * (0.44 + openCurve * 0.38);
  const neckWidth = bellyWidth * (0.24 + openCurve * 0.16);

  const span = reach - Math.abs(baseY);
  const lowerBellyY = baseY - span * (0.26 + openCurve * 0.08);
  const upperShoulderY = baseY - span * (0.68 - openCurve * 0.06);
  const acuminateTipY = baseY - span * (0.88 + openCurve * 0.04);

  const swayPx = curlSway * maxHalfWidth * 0.16;
  const tipX = swayPx * 1.15;

  ctx.beginPath();
  ctx.moveTo(0, baseY);
  ctx.bezierCurveTo(
    neckWidth + swayPx * 0.25,
    lowerBellyY,
    bellyWidth + swayPx * 0.45,
    upperShoulderY,
    shoulderWidth * 0.42 + swayPx * 0.8,
    acuminateTipY
  );
  ctx.quadraticCurveTo(
    shoulderWidth * 0.18 + tipX * 0.9,
    tipY + span * 0.06,
    tipX,
    tipY
  );
  ctx.quadraticCurveTo(
    -shoulderWidth * 0.18 + tipX * 0.9,
    tipY + span * 0.06,
    -shoulderWidth * 0.42 + swayPx * 0.8,
    acuminateTipY
  );
  ctx.bezierCurveTo(
    -bellyWidth + swayPx * 0.45,
    upperShoulderY,
    -neckWidth + swayPx * 0.25,
    lowerBellyY,
    0,
    baseY
  );
  ctx.closePath();

  return { tipX, tipY, baseY };
}
