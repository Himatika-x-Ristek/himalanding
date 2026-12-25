import { himatikaData } from '../data/himatikaData';
import { useInViewReveal, useSubtlePhotoParallax } from '../hooks/useInViewReveal';
import { DraftText } from './DraftText';

export function GallerySection() {
  const { gallery, achievements } = himatikaData;
  const reveal = useInViewReveal<HTMLDivElement>(0.1);
  const leftTrackRef = useSubtlePhotoParallax<HTMLDivElement>(18);
  const rightTrackRef = useSubtlePhotoParallax<HTMLDivElement>(-18);

  return (
    <section id="galeri" className="bg-[var(--surface-page)] py-20 sm:py-28">
      <div
        ref={reveal.ref}
        className={`reveal-block mx-auto max-w-7xl px-5 sm:px-8 ${
          reveal.visible ? 'is-visible' : ''
        }`}
      >
        <div className="border-t border-slate-900/15 pt-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-bold text-[#15325c]">Dokumentasi & Publikasi</p>
              <h2 className="heading-editorial mt-2 text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl">
                Arsip Kegiatan & Poster Resmi
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-slate-600 lg:col-span-7 lg:self-end">
              Kumpulan publikasi acara, kolaborasi komunitas teknologi, serta dokumentasi aktivitas
              HIMATIKA UTY Kabinet Renaisance.
            </p>
          </div>
        </div>

        {/* Clean Uncropped Editorial Poster & Activity Showcase */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.slice(0, 4).map((item, idx) => (
            <figure
              key={item.id}
              ref={idx % 2 === 0 ? (idx === 0 ? leftTrackRef : undefined) : idx === 1 ? rightTrackRef : undefined}
              className="group"
            >
              <div className="overflow-hidden rounded-sm border border-slate-900/10 bg-slate-900">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 border-t border-slate-900/10 pt-2.5">
                <p className="text-[11px] font-bold tracking-wider text-[#15325c] uppercase">
                  {item.tag}
                </p>
                <p className="mt-0.5 text-sm font-bold text-slate-950">{item.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Academic Honor Ledger Table */}
        <div className="mt-24 border-t border-slate-900/15 pt-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h3 className="text-xl font-extrabold text-slate-950">Arsip Prestasi & Karya</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Catatan pencapaian kompetisi teknologi dan kontribusi mahasiswa Informatika UTY.
              </p>
            </div>

            <div className="divide-y divide-slate-900/12 border-y border-slate-900/12 lg:col-span-8">
              {achievements.map((item) => (
                <div
                  key={item.id}
                  className="grid gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="text-xs font-bold tabular-nums text-[#15325c] sm:col-span-2">
                    <DraftText value={item.year} />
                  </div>
                  <div className="text-sm font-bold text-slate-900 sm:col-span-5">
                    <DraftText value={item.title} />
                  </div>
                  <div className="text-xs leading-relaxed text-slate-600 sm:col-span-5">
                    <DraftText value={item.detail} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
