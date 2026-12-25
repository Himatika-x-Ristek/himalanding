import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { himatikaData, type DivisionItem } from '../data/himatikaData';
import { DraftText } from './DraftText';

gsap.registerPlugin(ScrollTrigger);

interface DivisionModalProps {
  division: DivisionItem;
  onClose: () => void;
}

function DivisionDetailModal({ division, onClose }: DivisionModalProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power2.out' });
      gsap.fromTo(
        sheetRef.current,
        { opacity: 0, y: 20, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: 'power3.out' },
      );
    });
    return () => ctx.revert();
  }, []);

  const totalCount = division.leaders.length + division.members.length;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="division-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={sheetRef}
        className="relative max-h-[88dvh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-9"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-900/10 pb-6">
          <div className="flex items-center gap-4">
            <img
              src={division.logo}
              alt={`Logo ${division.name}`}
              decoding="async"
              className="h-14 w-14 shrink-0 object-contain"
            />
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#0d1f3c] uppercase">
                Divisi {division.code} • {totalCount} Pengurus
              </p>
              <h3
                id="division-modal-title"
                className="heading-editorial mt-1 text-2xl font-bold text-slate-950 sm:text-3xl"
              >
                {division.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail divisi"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-900/10 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {division.summary}
        </p>

        {/* Pimpinan Divisi */}
        <div className="mt-7">
          <p className="text-xs font-bold tracking-[0.16em] text-slate-400 uppercase">
            Pimpinan Divisi
          </p>
          <div className="mt-3.5 grid gap-4 sm:grid-cols-2">
            {division.leaders.map((leader) => (
              <div
                key={leader.name}
                className="flex items-center gap-4 rounded-xl bg-[#f8f9fb] p-3.5"
              >
                <img
                  src={leader.photo}
                  alt={leader.name}
                  decoding="async"
                  className="h-16 w-14 shrink-0 rounded-lg bg-slate-200 object-cover object-top"
                />
                <div>
                  <p className="text-xs font-semibold text-[#b09352]">{leader.role}</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-950">{leader.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Anggota Divisi */}
        <div className="mt-8 border-t border-slate-900/10 pt-6">
          <p className="text-xs font-bold tracking-[0.16em] text-slate-400 uppercase">
            Anggota Divisi ({division.members.length})
          </p>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 md:grid-cols-4">
            {division.members.map((member) => (
              <figure key={member.name}>
                <div className="overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={member.photo}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2 text-xs font-semibold leading-snug text-slate-900">
                  {member.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function DivisionsSection() {
  const { leadership, divisions, organization, programs } = himatikaData;
  const [activeId, setActiveId] = useState(divisions[0].id);
  const [detailDivision, setDetailDivision] = useState<DivisionItem | null>(null);

  const listRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const activeDivision = divisions.find((d) => d.id === activeId) ?? divisions[0];
  const relatedPrograms = programs.filter((p) => p.divisionCode === activeDivision.code);

  // One-time subtle scroll entrance for left index rows
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const rows = listRef.current?.querySelectorAll('.div-tab-row');
      if (!rows || rows.length === 0) return;
      gsap.fromTo(
        rows,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.045,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: listRef.current,
            start: 'top 85%',
            once: true,
          },
        },
      );
    });
    return () => mm.revert();
  }, []);

  // Lightweight GSAP micro-transition when switching division tabs
  useLayoutEffect(() => {
    if (!panelRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.div-panel-logo',
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.26 },
      )
        .fromTo(
          '.div-panel-head',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.24, stagger: 0.03 },
          '-=0.2',
        )
        .fromTo(
          '.div-panel-rule',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.34, ease: 'power2.out' },
          '-=0.18',
        )
        .fromTo(
          '.div-leader-item',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.26, stagger: 0.06 },
          '-=0.22',
        );
    }, panelRef);

    return () => ctx.revert();
  }, [activeDivision.id]);

  return (
    <>
      <section id="divisi" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          {/* Header + Cabinet Leadership Ledger */}
          <div className="border-t border-slate-900/10 pt-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold tracking-[0.14em] text-[#0d1f3c] uppercase">
                  {leadership.anchorTitle}
                </p>
                <h2 className="heading-editorial mt-2 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
                  Struktur & Divisi Kepengurusan
                </h2>
              </div>

              <div className="grid gap-6 sm:grid-cols-3 lg:col-span-7">
                <div className="border-t border-slate-900/10 pt-3 lg:border-t-0 lg:pt-0">
                  <p className="text-xs font-medium text-slate-500">Periode Aktif</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    <DraftText value={organization.cabinetPeriod} />
                  </p>
                </div>
                <div className="border-t border-slate-900/10 pt-3 lg:border-t-0 lg:pt-0">
                  <p className="text-xs font-medium text-slate-500">Ketua Umum</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    <DraftText value={leadership.chairperson} />
                  </p>
                </div>
                <div className="border-t border-slate-900/10 pt-3 lg:border-t-0 lg:pt-0">
                  <p className="text-xs font-medium text-slate-500">Wakil Ketua Umum</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    <DraftText value={leadership.viceChairperson} />
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Balanced Split Index — Fits Cleanly in One Viewport */}
          <div className="mt-12 grid items-stretch gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-10">
            {/* Left: Vertical Hairline Division Selector */}
            <div
              ref={listRef}
              role="tablist"
              aria-label="Daftar Divisi HIMATIKA UTY"
              className="divide-y divide-slate-900/10 border-y border-slate-900/10 lg:col-span-5 lg:self-start"
            >
              {divisions.map((div) => {
                const isActive = div.id === activeDivision.id;
                const totalCount = div.leaders.length + div.members.length;
                return (
                  <button
                    key={div.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(div.id)}
                    className={`div-tab-row group flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-4 px-3.5 py-4 text-left transition-colors ${
                      isActive ? 'bg-[#f4f6f9]' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={div.logo}
                        alt={`Logo Divisi ${div.code}`}
                        loading="lazy"
                        decoding="async"
                        className="h-8 w-8 shrink-0 object-contain"
                      />
                      <div>
                        <span
                          className={`block text-[15px] font-bold transition-transform duration-200 ${
                            isActive
                              ? 'translate-x-0.5 text-slate-950'
                              : 'text-slate-700 group-hover:text-slate-950'
                          }`}
                        >
                          {div.name}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-500">
                          {div.code} • {totalCount} Pengurus
                        </span>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full transition-opacity ${
                        isActive ? 'bg-[#b09352] opacity-100' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Compact Division Overview Panel (Members Open in Detail Modal) */}
            <div role="tabpanel" className="lg:col-span-7">
              <div
                ref={panelRef}
                key={activeDivision.id}
                className="flex h-full flex-col justify-between rounded-2xl bg-[#f8f9fb] p-6 sm:p-9"
              >
                <div>
                  {/* Division Header with Official Logo */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <img
                      src={activeDivision.logo}
                      alt={`Logo ${activeDivision.name}`}
                      decoding="async"
                      className="div-panel-logo h-14 w-14 shrink-0 object-contain"
                    />
                    <div className="div-panel-head">
                      <p className="text-xs font-bold tracking-[0.16em] text-[#0d1f3c] uppercase">
                        Divisi {activeDivision.code}
                      </p>
                      <h3 className="heading-editorial mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                        {activeDivision.name}
                      </h3>
                    </div>
                  </div>

                  <p className="div-panel-head mt-4 max-w-2xl text-sm leading-[1.7] text-slate-600 sm:text-base">
                    {activeDivision.summary}
                  </p>

                  {/* Animated hairline rule */}
                  <div
                    aria-hidden="true"
                    className="div-panel-rule mt-6 h-px origin-left bg-slate-900/12"
                  />

                  {/* Focus Areas & Related Programs */}
                  <div className="div-panel-head grid gap-4 border-b border-slate-900/10 py-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-medium text-slate-500">Ruang Lingkup</p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {activeDivision.focusAreas.join(' · ')}
                      </p>
                    </div>
                    {relatedPrograms.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-slate-500">Program Terkait</p>
                        <p className="mt-1 text-sm font-semibold text-[#0d1f3c]">
                          {relatedPrograms.map((p) => p.title).join(', ')}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Pimpinan Divisi (Ketua & Wakil) */}
                  <div className="mt-6">
                    <p className="text-xs font-bold tracking-[0.16em] text-slate-400 uppercase">
                      Pimpinan Divisi
                    </p>
                    <div className="mt-3.5 grid gap-4 sm:grid-cols-2">
                      {activeDivision.leaders.map((leader) => (
                        <div
                          key={leader.name}
                          className="div-leader-item flex items-center gap-4 rounded-xl bg-white p-3.5"
                        >
                          <img
                            src={leader.photo}
                            alt={leader.name}
                            decoding="async"
                            className="h-14 w-12 shrink-0 rounded-lg bg-slate-200 object-cover object-top"
                          />
                          <div>
                            <p className="text-xs font-semibold text-[#b09352]">{leader.role}</p>
                            <p className="mt-0.5 text-sm font-bold text-slate-950">{leader.name}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action: Open Full Members Roster in Detail Modal */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-900/10 pt-5">
                  <p className="text-xs text-slate-500">
                    Terdiri dari{' '}
                    <span className="font-semibold text-slate-800">
                      {activeDivision.leaders.length} pimpinan
                    </span>{' '}
                    dan{' '}
                    <span className="font-semibold text-slate-800">
                      {activeDivision.members.length} anggota divisi
                    </span>
                    .
                  </p>

                  <button
                    type="button"
                    onClick={() => setDetailDivision(activeDivision)}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-3 rounded-lg bg-[#0d1f3c] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#15325c]"
                  >
                    <span>Lihat Detail Anggota ({activeDivision.members.length})</span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white text-[#0d1f3c]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {detailDivision && (
        <DivisionDetailModal
          division={detailDivision}
          onClose={() => setDetailDivision(null)}
        />
      )}
    </>
  );
}
