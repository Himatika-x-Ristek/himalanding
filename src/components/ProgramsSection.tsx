import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { himatikaData } from '../data/himatikaData';
import { useInViewReveal } from '../hooks/useInViewReveal';
import { DraftText } from './DraftText';
import { PlaceholderMedia } from './PlaceholderMedia';

export function ProgramsSection() {
  const { programs } = himatikaData;
  const [activeId, setActiveId] = useState(programs[0].id);
  const reveal = useInViewReveal<HTMLDivElement>(0.1);

  const activeProgram = programs.find((p) => p.id === activeId) ?? programs[0];

  return (
    <section id="proker" className="bg-[#081a33] py-20 text-slate-100 sm:py-28">
      <div
        ref={reveal.ref}
        className={`reveal-block mx-auto max-w-7xl px-5 sm:px-8 ${
          reveal.visible ? 'is-visible' : ''
        }`}
      >
        <div className="border-t border-white/15 pt-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-amber-300">Agenda & Kegiatan</p>
              <h2 className="heading-editorial mt-2 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Program Kerja & Event Unggulan
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-slate-300 lg:col-span-7 lg:self-end">
              Rangkaian seminar teknologi, kolaborasi komunitas Jogja, media edukasi, hingga
              kaderisasi yang digerakkan oleh HIMATIKA UTY.
            </p>
          </div>
        </div>

        {/* Split Ledger: Vertical Program Index on Left + Uncropped Poster & Details on Right */}
        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div
            role="tablist"
            aria-label="Daftar Program Kerja HIMATIKA UTY"
            className="divide-y divide-white/12 border-y border-white/12 lg:col-span-5 lg:self-start"
          >
            {programs.map((program) => {
              const isActive = program.id === activeProgram.id;
              return (
                <button
                  key={program.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(program.id)}
                  className={`flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-4 px-3 py-4 text-left transition-colors ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div>
                    <span className="block text-base font-bold">{program.title}</span>
                    <span className="mt-0.5 block text-xs text-slate-400">{program.category}</span>
                  </div>
                  <span
                    className={`shrink-0 text-xs font-bold tracking-wider ${
                      isActive ? 'text-amber-300' : 'text-slate-500'
                    }`}
                  >
                    {program.divisionCode}
                  </span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="lg:col-span-7">
            <div key={activeProgram.id} className="grid items-start gap-7 sm:grid-cols-12">
              {/* Uncropped Poster Frame (4:5 portrait posters stay 100% readable) */}
              <div className="sm:col-span-5">
                {activeProgram.image ? (
                  <div className="overflow-hidden rounded-sm border border-white/12 bg-[#061326]">
                    <img
                      src={activeProgram.image}
                      alt={activeProgram.title}
                      className="aspect-[4/5] w-full object-contain"
                    />
                  </div>
                ) : (
                  <PlaceholderMedia
                    label={activeProgram.imagePlaceholderLabel}
                    aspectClass="aspect-[4/5]"
                    tone="dark"
                  />
                )}
              </div>

              {/* Event Metadata & Highlights */}
              <div className="sm:col-span-7">
                <p className="text-xs font-bold tracking-wider text-amber-300 uppercase">
                  {activeProgram.category} • Divisi {activeProgram.divisionCode}
                </p>

                <h3 className="heading-editorial mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                  {activeProgram.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeProgram.summary}
                </p>

                <div className="mt-5 border-y border-white/12 py-4">
                  <p className="text-xs text-slate-400">Jadwal & Lokasi</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    <DraftText value={activeProgram.schedulePlaceholder} tone="dark" />
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {activeProgram.highlights.map((item) => (
                    <li
                      key={item}
                      className="border-l-2 border-amber-400/60 pl-3 text-sm leading-relaxed text-slate-200"
                    >
                      <DraftText value={item} tone="dark" />
                    </li>
                  ))}
                </ul>

                {activeProgram.link && (
                  <a
                    href={activeProgram.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#eab308] px-5 text-xs font-bold text-slate-950 transition-colors hover:bg-[#facc15]"
                  >
                    <span>Kunjungi Portal Event</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
