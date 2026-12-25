import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { himatikaData } from '../data/himatikaData';

const NAV_ITEMS = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Visi & Misi', href: '#visi-misi' },
  { label: 'Divisi', href: '#divisi' },
  { label: 'Program Kerja', href: '#proker' },
  { label: 'Galeri', href: '#galeri' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const { organization } = himatikaData;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/95 text-slate-950 backdrop-blur-md transition-[border-color] duration-200 ${
        scrolled || menuOpen ? 'border-b border-slate-900/10' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Crest */}
        <a
          href="#beranda"
          className="flex min-h-[44px] items-center gap-2.5 pr-2"
          aria-label="HIMATIKA UTY — Kembali ke atas"
        >
          {organization.logoUrl && (
            <img
              src={organization.logoUrl}
              alt="Logo HIMATIKA UTY"
              className="h-9 w-9 object-contain"
            />
          )}
          <div className="leading-none">
            <span className="block text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
              Informatika UTY
            </span>
            <span className="mt-0.5 block text-sm font-extrabold tracking-tight text-slate-950">
              HIMATIKA
            </span>
          </div>
        </a>

        {/* Clean Center Navigation */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center text-[13px] font-medium text-slate-700 transition-colors hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Compact Navy CTA (Oxford style) */}
        <div className="hidden items-center gap-4 md:flex">
          <span className="text-xs font-medium text-slate-400">{organization.cabinetName}</span>
          <a
            href="#kontak"
            className="inline-flex min-h-[38px] items-center rounded-lg bg-[#0d1f3c] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#15325c]"
          >
            Kontak Resmi
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-slate-900 hover:bg-slate-100 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi mobile"
          className="border-t border-slate-900/10 bg-white px-5 pb-6 pt-3 md:hidden"
        >
          <ul className="divide-y divide-slate-900/10">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center text-base font-semibold text-slate-900"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#kontak"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#0d1f3c] px-5 text-sm font-semibold text-white"
          >
            Kontak Resmi
          </a>
        </nav>
      )}
    </header>
  );
}
