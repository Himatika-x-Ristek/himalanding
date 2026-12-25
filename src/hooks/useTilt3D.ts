import { useCallback, useRef } from 'react';
import { computeTiltAngles } from './parallaxMath';

/**
 * Lightweight 3D tilt handler for interactive cards.
 * Disabled automatically on touch devices (pointer: coarse) and reduced motion.
 */
export function useTilt3D<T extends HTMLElement>(maxDeg = 5) {
  const ref = useRef<T | null>(null);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<T>) => {
      const el = ref.current;
      if (!el || e.pointerType === 'touch') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const rect = el.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width;
      const normY = (e.clientY - rect.top) / rect.height;
      const { rotateX, rotateY } = computeTiltAngles(normX, normY, maxDeg, false);

      el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -4px, 0)`;
    },
    [maxDeg]
  );

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}
