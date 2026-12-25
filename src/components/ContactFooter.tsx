import { ArrowUpRight } from 'lucide-react';
import { himatikaData } from '../data/himatikaData';
import { DraftText } from './DraftText';

export function ContactFooter() {
  const { organization, contact } = himatikaData;

  return (
    <footer id="kontak" className="bg-[#061326] text-slate-200">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 border-b border-white/12 pb-14 lg:grid-cols-12">
          {/* Column 1: Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              {organization.logoUrl && (
                <img
                  src={organization.logoUrl}
                  alt="Logo HIMATIKA UTY"
                  className="h-10 w-10 object-contain"
                />
              )}
              <div>
                <p className="text-lg font-extrabold tracking-tight text-white">
                  {organization.shortName}
                </p>
                <p className="text-xs font-medium text-amber-300">{organization.cabinetName}</p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {organization.fullName} — {organization.university}. {organization.faculty}.
            </p>

            {!organization.logoUrl && (
              <p className="mt-3 text-xs text-slate-400">
                <DraftText value={organization.logoPlaceholder} tone="dark" />
              </p>
            )}
          </div>

          {/* Column 2: Location & Direct Contact */}
          <div className="space-y-5 lg:col-span-4">
            <div>
              <h2 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                Kampus & Sekretariat
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {contact.campusAddress}
              </p>
              <p className="mt-1.5 text-xs text-slate-400">
                <DraftText value={contact.secretariatDetail} tone="dark" />
              </p>
            </div>

            <div className="grid gap-4 pt-1 sm:grid-cols-2">
              <div>
                <p className="text-xs text-slate-400">Surat Elektronik</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-1 inline-block text-sm font-semibold text-white hover:text-amber-300"
                >
                  {contact.email}
                </a>
              </div>
              <div>
                <p className="text-xs text-slate-400">Narahubung</p>
                <p className="mt-1 text-xs text-slate-300">
                  <DraftText value={contact.contactPerson} tone="dark" />
                </p>
              </div>
            </div>
          </div>

          {/* Column 3: Official Channels */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              Kanal Resmi
            </h2>
            <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
              {contact.socials.map((social) => (
                <li key={social.label}>
                  {social.url ? (
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-[44px] items-center justify-between text-sm text-slate-200 transition-colors hover:text-amber-300"
                    >
                      <span>{social.label}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-white">
                        {social.handle}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                      </span>
                    </a>
                  ) : (
                    <div className="flex min-h-[44px] items-center justify-between gap-3 text-xs text-slate-400">
                      <span>{social.label}</span>
                      <DraftText value={social.handle} tone="dark" />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {organization.shortName} — {organization.university}
          </p>
          <p>Didirikan {organization.foundedDate}</p>
        </div>
      </div>
    </footer>
  );
}
