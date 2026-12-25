import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { himatikaData } from '../data/himatikaData';
import { DraftText } from './DraftText';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const { about, organization } = himatikaData;
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrubHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const visiContainerRef = useRef<HTMLDivElement | null>(null);
  const visiTrackRef = useRef<HTMLDivElement | null>(null);
  const visiProgressRef = useRef<HTMLDivElement | null>(null);

  const statementWords = `${about.title} — ${about.history}`.split(' ');

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Word-by-word scroll scrub on Oxford two-tone statement (no pin)
      if (scrubHeadingRef.current) {
        const words = scrubHeadingRef.current.querySelectorAll('.about-word');
        if (words.length > 0) {
          gsap.fromTo(
            words,
            { color: '#94a3b8' },
            {
              color: '#0f172a',
              stagger: 0.04,
              ease: 'none',
              scrollTrigger: {
                trigger: scrubHeadingRef.current,
                start: 'top 82%',
                end: 'bottom 44%',
                scrub: 0.7,
              },
            },
          );
        }
      }
    });

    // 2. Desktop-only horizontal scroll pin for Visi & Misi
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const container = visiContainerRef.current;
      const track = visiTrackRef.current;
      if (!container || !track) return;

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 0.9,
          start: 'top top',
          end: () => `+=${Math.max(getDistance() + 240, 480)}`,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to({}, { duration: 0.1 })
        .to(track, {
          x: () => -getDistance(),
          ease: 'none',
          duration: 1,
        })
        .to({}, { duration: 0.08 });

      if (visiProgressRef.current) {
        gsap.fromTo(
          visiProgressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top top',
              end: () => `+=${Math.max(getDistance() + 240, 480)}`,
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          },
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="tentang" ref={sectionRef} className="relative z-30 bg-white">
      {/* Oxford Pure-White Architectural Grid Section */}
      <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:px-10">
        {/* Ultra-faint architectural vertical column guides */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 inset-x-5 hidden grid-cols-12 sm:inset-x-8 lg:inset-x-10 lg:grid"
        >
          <div className="col-span-4 border-r border-slate-900/[0.05]" />
          <div className="col-span-4 border-r border-slate-900/[0.05]" />
          <div className="col-span-4" />
        </div>

        {/* Row 1: Two-Tone Editorial Statement (Oxford About Us) */}
        <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4 lg:pt-20">
            <p className="text-xs font-bold tracking-[0.14em] text-slate-900 uppercase">
              2025/2026 <span className="font-medium text-slate-400">KABINET RENAISANCE</span>
            </p>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs font-medium text-slate-500">Tentang kami</p>
            <h2
              ref={scrubHeadingRef}
              className="heading-editorial mt-3 max-w-3xl text-2xl font-semibold leading-[1.32] tracking-[-0.02em] text-slate-950 sm:text-3xl lg:text-[2.05rem]"
            >
              {statementWords.map((word, idx) => (
                <span key={`${word}-${idx}`} className="about-word mr-[0.25em] inline-block">
                  {word}
                </span>
              ))}
            </h2>
          </div>
        </div>

        {/* Row 2: Oxford "At a Glance" + Clean Off-White Metric Tiles */}
        <div className="relative mt-16 grid items-end gap-8 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h3 className="heading-editorial text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-slate-950 sm:text-4xl">
              HIMATIKA
              <span className="block">Sekilas</span>
            </h3>
            <a
              href="#divisi"
              className="mt-6 inline-flex min-h-[42px] items-center gap-3 rounded-lg bg-[#0d1f3c] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#15325c]"
            >
              <span>Kenali Kami</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white text-[#0d1f3c]">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex min-h-[210px] flex-col justify-between rounded-2xl bg-[#f8f9fb] p-6 transition-colors hover:bg-[#f2f4f8]"
              >
                <p className="border-b border-slate-900/[0.06] pb-3 text-sm italic text-[#b09352]">
                  {stat.label}
                </p>
                <div className="pt-8">
                  <p className="text-3xl font-semibold tracking-tight text-slate-950 tabular-nums sm:text-4xl">
                    <DraftText value={stat.value} />
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{stat.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Visi & Misi — Desktop Horizontal Scroll Pin / Mobile Vertical Stack */}
      <div
        id="visi-misi"
        ref={visiContainerRef}
        className="relative overflow-hidden border-t border-slate-900/10 bg-[#f8f9fb]"
      >
        <div
          ref={visiTrackRef}
          className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:mx-0 lg:h-dvh lg:w-max lg:max-w-none lg:flex-row lg:flex-nowrap lg:items-center lg:gap-[8vw] lg:px-[7vw] lg:py-0"
        >
          {/* Lead Panel: Visi */}
          <div className="lg:w-[50vw] lg:max-w-2xl lg:shrink-0">
            <p className="text-xs font-bold tracking-[0.2em] text-[#0d1f3c] uppercase">
              Visi Organisasi
            </p>
            <h3 className="heading-editorial mt-4 text-2xl font-bold leading-[1.24] text-slate-950 sm:text-3xl lg:text-[2.4rem]">
              “{about.vision}”
            </h3>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-500">
              Landasan gerak {organization.cabinetName} ({organization.cabinetPeriod}) dalam
              mewadahi mahasiswa Program Studi S1 Informatika UTY.
            </p>
          </div>

          {/* 3 Editorial Mission Panels */}
          {about.missions.map((mission, idx) => (
            <article
              key={mission.title}
              className="border-t border-slate-900/15 pt-6 lg:w-[32vw] lg:max-w-md lg:shrink-0 lg:border-t-0 lg:border-l lg:border-slate-900/12 lg:pl-8 lg:pt-0"
            >
              <p className="text-xs font-bold tabular-nums tracking-[0.2em] text-[#b09352] uppercase">
                Misi 0{idx + 1}
              </p>
              <h4 className="heading-editorial mt-3 text-2xl font-bold leading-tight text-slate-950 lg:text-3xl">
                {mission.title}
              </h4>
              <p className="mt-4 text-base leading-[1.75] text-slate-600">{mission.desc}</p>
            </article>
          ))}
        </div>

        {/* Desktop horizontal scrub progress hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[3px] bg-slate-900/10 lg:block"
        >
          <div
            ref={visiProgressRef}
            className="h-full origin-left bg-[#0d1f3c]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </section>
  );
}
