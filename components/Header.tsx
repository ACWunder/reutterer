'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { site } from '@/lib/site';

const nav = [
  { href: '/ueber-uns',   label: 'Über uns' },
  { href: '/neubau',      label: 'Neubau' },
  { href: '/reparatur',   label: 'Reparatur' },
  { href: '/handel',      label: 'Handel' },
  { href: '/instrumente', label: 'Instrumente' },
  { href: '/barock',      label: 'Barock' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-canvas/95 backdrop-blur-md border-b border-hairline">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 flex items-center justify-between h-[68px] sm:h-[76px]">
        <Link href="/" className="flex items-center gap-3" aria-label="Zur Startseite">
          <span className="font-serif font-light text-[20px] sm:text-[24px] leading-none tracking-tight">
            Geigenbau <span className="italic text-shellac">Reutterer</span>
          </span>
          <span className="hidden md:block text-[10px] uppercase tracking-widest2 text-ash">Wien</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Hauptnavigation">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-[11px] uppercase tracking-widest2 text-ink hover:text-shellac transition-colors duration-300"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <a
          href={`tel:${site.phones[0].href}`}
          className="hidden lg:inline-flex items-center gap-2 text-[11px] uppercase tracking-widest2 text-ink hover:text-shellac transition-colors"
          aria-label={`Atelier anrufen ${site.phones[0].number}`}
        >
          <PhoneIcon />
          <span>{site.phones[0].number}</span>
        </a>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 -mr-2 text-ink"
          aria-label="Menü öffnen"
          aria-expanded={mobileOpen}
        >
          <span className="block w-6 h-px bg-current mb-1.5" />
          <span className="block w-6 h-px bg-current mb-1.5" />
          <span className="block w-4 h-px bg-current" />
        </button>
      </div>

      <div
        className={[
          'lg:hidden fixed inset-0 top-[68px] bg-canvas transition-opacity duration-500 overflow-y-auto',
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        ].join(' ')}
        aria-hidden={!mobileOpen}
      >
        <nav className="flex flex-col px-6 pt-10 pb-16 gap-6" aria-label="Mobile Navigation">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setMobileOpen(false)}
              className="font-serif font-light text-[30px] leading-none text-ink"
            >
              {n.label}
            </Link>
          ))}
          <a
            href={`tel:${site.phones[0].href}`}
            className="mt-8 inline-flex items-center gap-2 text-[12px] uppercase tracking-widest2 text-shellac"
          >
            <PhoneIcon />
            {site.phones[0].number}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="text-[12px] uppercase tracking-widest2 text-ash"
          >
            {site.email}
          </a>
        </nav>
      </div>
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}
