import { describe, expect, it } from 'vitest';
import {
  clamp,
  computeHeroBeats,
  computePinnedProgress,
  computeScrollProgress,
  computeTiltAngles,
  lerp,
} from './parallaxMath';

describe('parallaxMath', () => {
  it('clamps out-of-bounds values cleanly', () => {
    expect(clamp(-5, 0, 1)).toBe(0);
    expect(clamp(3, 0, 1)).toBe(1);
    expect(clamp(0.4, 0, 1)).toBe(0.4);
  });

  it('interpolates smoothly via lerp', () => {
    expect(lerp(0, 10, 0.5)).toBe(5);
    expect(lerp(10, 10, 0.2)).toBe(10);
  });

  it('returns neutral tilt when reducedMotion is true', () => {
    expect(computeTiltAngles(1, 0, 6, true)).toEqual({ rotateX: 0, rotateY: 0 });
  });

  it('computes bounded 3D tilt angles from pointer coordinates', () => {
    expect(computeTiltAngles(0.5, 0.5, 5, false)).toEqual({ rotateX: 0, rotateY: 0 });
    expect(computeTiltAngles(1, 0, 5, false)).toEqual({ rotateX: 5, rotateY: 5 });
    expect(computeTiltAngles(0, 1, 5, false)).toEqual({ rotateX: -5, rotateY: -5 });
  });

  it('returns 0 scroll progress when reducedMotion is true or height invalid', () => {
    expect(computeScrollProgress(400, 800, true)).toBe(0);
    expect(computeScrollProgress(400, 0, false)).toBe(0);
    expect(computeScrollProgress(400, 800, false)).toBe(0.5);
  });

  it('computes pinned track progress from sticky bounding rect top', () => {
    expect(computePinnedProgress(0, 2500, 1000, false)).toBe(0);
    expect(computePinnedProgress(-750, 2500, 1000, false)).toBe(0.5);
    expect(computePinnedProgress(-1500, 2500, 1000, false)).toBe(1);
    expect(computePinnedProgress(-750, 2500, 1000, true)).toBe(0);
  });

  it('sequences 3 non-overlapping hero story beats cleanly', () => {
    const b1 = computeHeroBeats(0, false);
    expect(b1.b1Opacity).toBe(1);
    expect(b1.b2Opacity).toBe(0);
    expect(b1.activeChapter).toBe(1);

    const b2 = computeHeroBeats(0.52, false);
    expect(b2.b1Opacity).toBe(0);
    expect(b2.b2Opacity).toBe(1);
    expect(b2.b3Opacity).toBe(0);
    expect(b2.activeChapter).toBe(2);

    const b3 = computeHeroBeats(0.95, false);
    expect(b3.b2Opacity).toBe(0);
    expect(b3.b3Opacity).toBe(1);
    expect(b3.activeChapter).toBe(3);
  });
});
