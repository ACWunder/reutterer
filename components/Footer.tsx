import Link from 'next/link';
import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-ink text-canvas mt-32">
      <div className="overflow-hidden border-b border-ebony py-7">
        <div className="flex w-max animate-marquee">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex shrink-0 items-center gap-12 pr-12">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="font-serif font-light italic text-[64px] sm:text-[96px] leading-none text-canvas/[0.12] whitespace-nowrap">
                  Geigenbau Reutterer · Wien
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-20 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4 space-y-5">
          <span className="font-serif font-light text-[28px] leading-none">
            Geigenbau <span className="italic text-shellac">Reutterer</span>
          </span>
          <p className="text-ashLight text-sm leading-relaxed max-w-sm">
            Geigenbauatelier in Wien. Geigenbaumeisterin Gerlinde Reutterer baut, restauriert
            und vermittelt Streichinstrumente — seit 1993 in der eigenen Werkstatt im
            Werkstättenhof Mollardgasse.
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="font-mono text-[11px] uppercase tracking-widest2 text-ashLight mb-3">
            Atelier
          </h3>
          <address className="not-italic text-sm text-canvas/85 leading-relaxed">
            {site.address.street}<br />
            {site.address.zip} {site.address.city}<br />
            <span className="text-ashLight">{site.address.note}</span>
          </address>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="font-mono text-[11px] uppercase tracking-widest2 text-ashLight mb-3">
            Kontakt
          </h3>
          <ul className="space-y-2 text-sm">
            {site.phones.map((p) => (
              <li key={p.number}>
                <a href={`tel:${p.href}`} className="text-canvas hover:text-ember transition-colors">
                  {p.number}
                </a>
              </li>
            ))}
            <li className="pt-1">
              <a href={`mailto:${site.email}`} className="text-canvas hover:text-ember transition-colors">
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <nav className="md:col-span-2 space-y-3" aria-label="Footer-Navigation">
          <h3 className="font-mono text-[11px] uppercase tracking-widest2 text-ashLight mb-3">
            Seiten
          </h3>
          {[
            ['/ueber-uns', 'Über uns'],
            ['/neubau', 'Neubau'],
            ['/reparatur', 'Reparatur'],
            ['/handel', 'Handel'],
            ['/instrumente', 'Instrumente'],
            ['/barock', 'Barock'],
            ['/werkstatt', 'Werkstatt'],
            ['/preisliste', 'Preisliste'],
            ['/kontakt', 'Kontakt'],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="block text-sm text-canvas/80 hover:text-ember transition-colors">
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="border-t border-ebony">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-[11px] font-mono text-ash">
          <div>© {new Date().getFullYear()} {site.legal} · Wien</div>
          <div className="flex gap-5">
            <Link href="/impressum" className="hover:text-ember transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-ember transition-colors">Datenschutz</Link>
            <Link href="/sitemap.xml" className="hover:text-ember transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
