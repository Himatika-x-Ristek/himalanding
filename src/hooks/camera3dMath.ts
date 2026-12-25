import { clamp } from './parallaxMath';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface CameraPose {
  position: Vec3;
  target: Vec3;
}

export function smoothstep01(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

/**
 * Quadratic Bezier interpolation through 3 control points:
 * t = 0 -> p0, t = 0.5 -> midpoint biased toward p1, t = 1 -> p2.
 */
function bezier3(p0: Vec3, p1: Vec3, p2: Vec3, t: number): Vec3 {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
    z: u * u * p0.z + 2 * u * t * p1.z + t * t * p2.z,
  };
}

const POS_START: Vec3 = { x: 4.8, y: 4.5, z: 34.5 };
const POS_MID: Vec3 = { x: -16.0, y: 17.0, z: 42.0 };
const POS_END: Vec3 = { x: 10.5, y: 42.5, z: 58.0 };

const TGT_START: Vec3 = { x: -4.8, y: 9.8, z: 0.5 };
const TGT_MID: Vec3 = { x: 1.5, y: 6.8, z: -3.0 };
const TGT_END: Vec3 = { x: -4.0, y: 3.5, z: -7.5 };

/**
 * Computes a curved 3-chapter 3D camera trajectory across Kampus 1 UTY:
 * - Beat 1 (0.0): Low-angle architectural entrance facing the black "UTY" portico & waving flag.
 * - Beat 2 (0.5): Sweeping lateral arc across the symmetrical 3-story wings & terracotta roofs.
 * - Beat 3 (1.0): Full aerial masterplan revealing front lawn, courtyard, red rotunda & white mosque dome.
 */
export function computeCampusCameraPose(
  scrollProgress: number,
  pointerX: number,
  pointerY: number,
  droneOverride: boolean,
  reducedMotion: boolean,
  ambientTimeSec = 0
): CameraPose {
  const effectiveScroll = droneOverride ? 1 : reducedMotion ? 0 : clamp(scrollProgress, 0, 1);
  const t = smoothstep01(effectiveScroll);

  const px = reducedMotion ? 0 : clamp(pointerX, -1, 1);
  const py = reducedMotion ? 0 : clamp(pointerY, -1, 1);
  const swayScale = 1 - t * 0.35;

  // Subtle living camera breath when idle (disabled on reducedMotion)
  const breathX = reducedMotion ? 0 : Math.sin(ambientTimeSec * 0.55) * 0.22 * swayScale;
  const breathY = reducedMotion ? 0 : Math.cos(ambientTimeSec * 0.42) * 0.09 * swayScale;

  const basePos = bezier3(POS_START, POS_MID, POS_END, t);
  const baseTgt = bezier3(TGT_START, TGT_MID, TGT_END, t);

  return {
    position: {
      x: basePos.x + px * 3.8 * swayScale + breathX,
      y: basePos.y + py * -1.3 * swayScale + breathY,
      z: basePos.z + Math.abs(px) * -0.5,
    },
    target: {
      x: baseTgt.x + px * -0.9 * swayScale,
      y: baseTgt.y + py * 0.45 * swayScale,
      z: baseTgt.z,
    },
  };
}
