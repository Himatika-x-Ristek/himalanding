import { Suspense, lazy, useCallback, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { himatikaData } from '../data/himatikaData';
import { useParallaxScroll } from '../hooks/useParallaxScroll';

const UtyCampus3D = lazy(() =>
  import('./UtyCampus3D').then((m) => ({ default: m.UtyCampus3D }))
);

interface HeroChapter {
  id: 1 | 2 | 3;
  year: string;
  title: string;
  desc: string;
  scrollFraction: number;
}

const CHAPTERS: HeroChapter[] = [
  {
    id: 1,
    year: '2025/2026',
    title: 'Kabinet Renaisance — HIMATIKA UTY',
    desc: 'Wadah kolaborasi, riset, dan karya mahasiswa Informatika Universitas Teknologi Yogyakarta sejak 2007.',
    scrollFraction: 0.0,
  },
  {
    id: 2,
    year: '06 Divisi',
    title: '35 Pengurus Aktif Lintas Bidang',
    desc: 'BPH, Ristek, Kominfo, PSDM, Humas, dan BUMH yang bergerak sinergis mengembangkan potensi mahasiswa.',
    scrollFraction: 0.5,
  },
  {
    id: 3,
    year: 'Kampus 1',
    title: 'Universitas Teknologi Yogyakarta',
    desc: 'Berakar di Kampus 1 Jombor, Sleman — ruang tumbuh bersama di bawah Fakultas Sains & Teknologi UTY.',
    scrollFraction: 0.96,
  },
];

export function HeroParallax() {
  const trackRef = useRef<HTMLElement | null>(null);
  const [chapter, setChapter] = useState<1 | 2 | 3>(1);

  const handleChapterChange = useCallback((next: 1 | 2 | 3) => {
    setChapter(next);
  }, []);

  useParallaxScroll(trackRef, handleChapterChange);

  const scrollToChapter = useCallback((targetId: 1 | 2 | 3) => {
    const track = trackRef.current;
    if (!track) return;
    const item = CHAPTERS.find((c) => c.id === targetId);
    if (!item) return;

    const maxTravel = Math.max(0, track.offsetHeight - window.innerHeight);
    const targetY = track.offsetTop + maxTravel * item.scrollFraction;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }, []);

  const handlePrev = useCallback(() => {
    const next = (chapter === 1 ? 3 : chapter - 1) as 1 | 2 | 3;
    scrollToChapter(next);
  }, [chapter, scrollToChapter]);

  const handleNext = useCallback(() => {
    const next = (chapter === 3 ? 1 : chapter + 1) as 1 | 2 | 3;
    scrollToChapter(next);
  }, [chapter, scrollToChapter]);

  const { hero } = himatikaData;
  const activeChapter = CHAPTERS.find((c) => c.id === chapter) ?? CHAPTERS[0];

  return (
    <section
      id="beranda"
      ref={trackRef}
      className="relative h-[240vh] bg-white motion-reduce:h-dvh"
      style={
        {
          '--p-scroll': '0',
          '--p-mx': '0',
          '--p-my': '0',
          '--b1-op': '1',
          '--b1-y': '0px',
          '--b2-op': '0',
          '--b2-y': '24px',
          '--b3-op': '0',
          '--b3-y': '24px',
        } as React.CSSProperties
      }
    >
      {/* Sticky Pure-White Canvas with Framed Rounded Hero Viewport (Oxford Layout) */}
      <div className="sticky top-0 h-dvh w-full bg-white px-3 pb-4 pt-[72px] sm:px-5 sm:pb-5 lg:px-6">
        <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-[#c5d6e6] sm:rounded-[28px]">
          {/* Layer 0: Airy Soft-Daylight Architectural Sky */}
          <div
            aria-hidden="true"
            className="parallax-gpu pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #acc3da 0%, #ccdbe9 46%, #dfe9f1 78%, #d2dce6 100%)',
            }}
          />

          {/* Layer 1: Giant Crisp White Behind-Roof Display Wordmark (Oxford Style) */}
          <div
            aria-hidden="true"
            className="parallax-gpu pointer-events-none absolute inset-x-0 top-[5%] z-10 flex justify-center px-4 select-none sm:top-[3.5%] lg:top-[2%]"
            style={{
              opacity: 'calc(0.95 - var(--p-scroll) * 0.35)',
              transform:
                'translate3d(calc(var(--p-mx) * -14px), calc(var(--p-scroll) * 72px + var(--p-my) * -6px), 0)',
            }}
          >
            <h1
              className="text-center font-extrabold tracking-[-0.03em] text-white/90"
              style={{
                fontSize: 'clamp(3.6rem, 16.5vw, 15.2rem)',
                lineHeight: 0.9,
              }}
            >
              {hero.giantWordmark}
            </h1>
          </div>

          {/* Layer 2: Unobstructed Real-Time 3D Kampus 1 UTY (or preserved Option B Photo Cutout) */}
          <div className="pointer-events-none absolute inset-0 z-20">
            {hero.renderMode === '3d' ? (
              <Suspense fallback={null}>
                <UtyCampus3D
                  modelUrl="/models/uty-kampus1.glb?v=hq2"
                  fallbackImageUrl={hero.buildingCutoutImage}
                  stageElementRef={trackRef}
                />
              </Suspense>
            ) : (
              <div
                className="parallax-gpu absolute inset-x-0 bottom-0 flex items-end justify-center"
                style={{
                  transform:
                    'translate3d(calc(var(--p-mx) * 14px), calc(var(--p-scroll) * 24px + var(--p-my) * 6px), 0) scale(calc(1.02 + var(--p-scroll) * 0.06))',
                }}
              >
                <img
                  src={hero.buildingCutoutImage}
                  onError={(e) => {
                    e.currentTarget.src = hero.buildingFallbackImage;
                  }}
                  alt="Gedung Kampus 1 Universitas Teknologi Yogyakarta"
                  className="h-[74vh] w-full max-w-[1680px] object-cover object-bottom sm:h-[82vh]"
                />
              </div>
            )}

            {/* Subtle Bottom-Only Ground Vignette so Building Facade Stays 100% Clean */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(10, 18, 28, 0) 64%, rgba(10, 18, 28, 0.42) 84%, rgba(10, 18, 28, 0.78) 100%)',
              }}
            />
          </div>

          {/* Layer 3: Oxford Minimal Bottom Bar (Year | 2-Line Caption | < > Controls) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-7 lg:px-10">
            {/* Left: Year / Chapter Marker */}
            <div className="text-xs font-medium tracking-wide text-white/90 tabular-nums sm:w-32 sm:text-sm">
              {activeChapter.year}
            </div>

            {/* Center: Concise 2-Line Editorial Caption */}
            <div className="max-w-md text-left">
              <p className="text-sm font-semibold leading-snug text-white sm:text-[15px]">
                {activeChapter.title}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-white/85 sm:text-[13px]">
                {activeChapter.desc}
              </p>
            </div>

            {/* Right: Clean Square-Rounded < > Chapter Switcher (Oxford Style) */}
            <div className="pointer-events-auto flex items-center gap-2 sm:justify-end">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Sudut pandang sebelumnya"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-white text-slate-900 shadow-sm transition-colors hover:bg-slate-100"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Sudut pandang berikutnya"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-white text-slate-900 shadow-sm transition-colors hover:bg-slate-100"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
