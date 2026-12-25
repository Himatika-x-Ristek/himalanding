export function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * factor;
}

export interface TiltResult {
  rotateX: number;
  rotateY: number;
}

export function computeTiltAngles(
  normX: number,
  normY: number,
  maxDeg: number,
  reducedMotion: boolean
): TiltResult {
  if (reducedMotion || maxDeg <= 0) {
    return { rotateX: 0, rotateY: 0 };
  }
  const x = clamp(normX, 0, 1) - 0.5;
  const y = clamp(normY, 0, 1) - 0.5;
  return {
    rotateX: Number((-y * 2 * maxDeg).toFixed(2)) || 0,
    rotateY: Number((x * 2 * maxDeg).toFixed(2)) || 0,
  };
}

export function computeScrollProgress(
  scrollY: number,
  sectionHeight: number,
  reducedMotion: boolean
): number {
  if (reducedMotion || sectionHeight <= 0) return 0;
  return clamp(scrollY / sectionHeight, 0, 1);
}

/**
 * Computes 0..1 progress across a pinned scroll track (`trackHeight > viewportHeight`).
 */
export function computePinnedProgress(
  rectTop: number,
  trackHeight: number,
  viewportHeight: number,
  reducedMotion: boolean
): number {
  if (reducedMotion) return 0;
  const travel = trackHeight - viewportHeight;
  if (travel <= 1) return 0;
  return clamp(-rectTop / travel, 0, 1) || 0;
}

export interface HeroBeatState {
  b1Opacity: number;
  b1OffsetY: number;
  b2Opacity: number;
  b2OffsetY: number;
  b3Opacity: number;
  b3OffsetY: number;
  activeChapter: 1 | 2 | 3;
}

function bandEnvelope(p: number, fadeInStart: number, fadeInEnd: number, fadeOutStart: number, fadeOutEnd: number): number {
  if (p <= fadeInStart || p >= fadeOutEnd) return 0;
  if (p < fadeInEnd) return (p - fadeInStart) / Math.max(0.001, fadeInEnd - fadeInStart);
  if (p > fadeOutStart) return 1 - (p - fadeOutStart) / Math.max(0.001, fadeOutEnd - fadeOutStart);
  return 1;
}

/**
 * Maps pinned progress 0..1 into smooth non-overlapping opacity & vertical drift
 * for the 3 pinned Hero chapters.
 */
export function computeHeroBeats(progress: number, reducedMotion: boolean): HeroBeatState {
  if (reducedMotion) {
    return {
      b1Opacity: 1,
      b1OffsetY: 0,
      b2Opacity: 0,
      b2OffsetY: 0,
      b3Opacity: 0,
      b3OffsetY: 0,
      activeChapter: 1,
    };
  }

  const p = clamp(progress, 0, 1);

  // Beat 1: visible immediately at p=0, fades out 0.22..0.34
  const b1Opacity = p <= 0.22 ? 1 : p >= 0.34 ? 0 : 1 - (p - 0.22) / 0.12;
  const b1OffsetY = -clamp(p / 0.34, 0, 1) * 28;

  // Beat 2: fades in 0.36..0.45, holds 0.45..0.60, fades out 0.60..0.70
  const b2Opacity = bandEnvelope(p, 0.36, 0.45, 0.60, 0.70);
  const b2OffsetY = (0.52 - clamp(p, 0.36, 0.70)) * 60;

  // Beat 3: fades in 0.72..0.82, stays visible to 1.0
  const b3Opacity = p <= 0.72 ? 0 : p >= 0.82 ? 1 : (p - 0.72) / 0.10;
  const b3OffsetY = (1 - b3Opacity) * 22;

  const activeChapter: 1 | 2 | 3 = p < 0.35 ? 1 : p < 0.71 ? 2 : 3;

  return {
    b1Opacity: Number(b1Opacity.toFixed(3)),
    b1OffsetY: Number(b1OffsetY.toFixed(2)),
    b2Opacity: Number(b2Opacity.toFixed(3)),
    b2OffsetY: Number(b2OffsetY.toFixed(2)),
    b3Opacity: Number(b3Opacity.toFixed(3)),
    b3OffsetY: Number(b3OffsetY.toFixed(2)),
    activeChapter,
  };
}
