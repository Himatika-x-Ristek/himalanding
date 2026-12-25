import { useEffect, type RefObject } from 'react';
import { clamp, computeHeroBeats, computePinnedProgress, lerp } from './parallaxMath';

/**
 * Drives GPU-only CSS custom properties for the 250vh pinned Hero track:
 * --p-scroll (0..1), --p-mx, --p-my, and 3 story-beat opacity/translate variables.
 */
export function useParallaxScroll(
  trackRef: RefObject<HTMLElement | null>,
  onChapterChange?: (chapter: 1 | 2 | 3) => void
) {
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let reduced = motionQuery.matches;
    let targetScroll = 0;
    let currentScroll = 0;
    let targetMx = 0;
    let currentMx = 0;
    let targetMy = 0;
    let currentMy = 0;
    let lastChapter: 1 | 2 | 3 = 1;
    let rafId = 0;

    const applyVars = (s: number, mx: number, my: number) => {
      const beats = computeHeroBeats(s, reduced);
      el.style.setProperty('--p-scroll', s.toFixed(4));
      el.style.setProperty('--p-mx', mx.toFixed(4));
      el.style.setProperty('--p-my', my.toFixed(4));
      el.style.setProperty('--b1-op', String(beats.b1Opacity));
      el.style.setProperty('--b1-y', `${beats.b1OffsetY}px`);
      el.style.setProperty('--b2-op', String(beats.b2Opacity));
      el.style.setProperty('--b2-y', `${beats.b2OffsetY}px`);
      el.style.setProperty('--b3-op', String(beats.b3Opacity));
      el.style.setProperty('--b3-y', `${beats.b3OffsetY}px`);

      if (beats.activeChapter !== lastChapter) {
        lastChapter = beats.activeChapter;
        onChapterChange?.(lastChapter);
      }
    };

    const resetNeutral = () => {
      targetScroll = 0;
      currentScroll = 0;
      targetMx = 0;
      currentMx = 0;
      targetMy = 0;
      currentMy = 0;
      applyVars(0, 0, 0);
    };

    const tick = () => {
      if (reduced) {
        resetNeutral();
        rafId = 0;
        return;
      }

      currentScroll = lerp(currentScroll, targetScroll, 0.11);
      currentMx = lerp(currentMx, targetMx, 0.08);
      currentMy = lerp(currentMy, targetMy, 0.08);

      applyVars(currentScroll, currentMx, currentMy);

      const settled =
        Math.abs(targetScroll - currentScroll) < 0.0004 &&
        Math.abs(targetMx - currentMx) < 0.0004 &&
        Math.abs(targetMy - currentMy) < 0.0004;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId && !reduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      targetScroll = computePinnedProgress(rect.top, el.offsetHeight, window.innerHeight, reduced);
      scheduleTick();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reduced || coarsePointer) return;
      targetMx = clamp((e.clientX / window.innerWidth - 0.5) * 2, -1, 1);
      targetMy = clamp((e.clientY / window.innerHeight - 0.5) * 2, -1, 1);
      scheduleTick();
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
      if (reduced) resetNeutral();
    };

    resetNeutral();
    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });
    if (!coarsePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [trackRef, onChapterChange]);
}
