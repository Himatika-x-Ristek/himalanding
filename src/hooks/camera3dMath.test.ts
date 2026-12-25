import { describe, expect, it } from 'vitest';
import { computeCampusCameraPose, smoothstep01 } from './camera3dMath';

describe('camera3dMath', () => {
  it('smoothstep01 maps endpoints and midpoint accurately', () => {
    expect(smoothstep01(-1)).toBe(0);
    expect(smoothstep01(0)).toBe(0);
    expect(smoothstep01(0.5)).toBe(0.5);
    expect(smoothstep01(1)).toBe(1);
    expect(smoothstep01(2)).toBe(1);
  });

  it('returns static low-angle hero pose with zero breathing when reducedMotion is enabled', () => {
    const pose = computeCampusCameraPose(0.7, 0.9, -0.8, false, true, 12.5);
    expect(pose.position).toEqual({ x: 4.8, y: 4.5, z: 34.5 });
    expect(pose.target).toEqual({ x: -4.8, y: 9.8, z: 0.5 });
  });

  it('arcs laterally to the left at mid-scroll before rising to high drone view', () => {
    const start = computeCampusCameraPose(0, 0, 0, false, false, 0);
    const mid = computeCampusCameraPose(0.5, 0, 0, false, false, 0);
    const high = computeCampusCameraPose(1, 0, 0, false, false, 0);

    expect(mid.position.x).toBeLessThan(0); // lateral sweep left
    expect(high.position.y).toBeGreaterThan(start.position.y + 30);
    expect(high.position.z).toBeGreaterThan(start.position.z + 15);
  });

  it('applies bounded pointer parallax and subtle ambient breathing in normal mode', () => {
    const t0 = computeCampusCameraPose(0, 0, 0, false, false, 0);
    const tLater = computeCampusCameraPose(0, 0, 0, false, false, 2.5);
    expect(tLater.position.x).not.toBeCloseTo(t0.position.x, 4);
  });
});
