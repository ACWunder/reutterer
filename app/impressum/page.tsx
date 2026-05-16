import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Impressum' };

export default function Impressum() {
  return (
    <section className="pt-36 sm:pt-48 pb-32 bg-canvas">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8 space-y-10">
        <h1 className="font-serif font-light text-[44px] sm:text-[60px] leading-tight text-ink tracking-tight">
          Impressum
        </h1>
        <div className="space-y-7 text-[16px] leading-[1.75] text-ebony/85">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-ash mb-2">
              Diensteanbieter
            </p>
            <p className="text-ink">
              {site.legal}<br />
              Inhaberin: Gerlinde Reutterer, Geigenbaumeisterin<br />
              {site.address.street}<br />
              {site.address.zip} {site.address.city}, Österreich
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-ash mb-2">
              Kontakt
            </p>
            <p>
              Telefon: <a href={`tel:${site.phones[0].href}`} className="underline hover:text-shellac">{site.phones[0].number}</a><br />
              E-Mail: <a href={`mailto:${site.email}`} className="underline hover:text-shellac">{site.email}</a>
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-ash mb-2">
              Gewerbe
            </p>
            <p>Geigenbaumeisterin · Erzeugung und Reparatur von Streichinstrumenten</p>
            <p className="mt-2">{site.registry.note}</p>
            <p className="mt-2">
              <a href={site.registry.chamberLink} className="underline hover:text-shellac" rel="noopener" target="_blank">
                Eintrag im Firmen-A – WKO
              </a>
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-ash mb-2">
              Geschäftszeit
            </p>
            <p>{site.address.note}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-ash mb-2">
              Bildnachweise &amp; Inhalte
            </p>
            <p>
              Fotografien und Texte © Geigenbau Gerlinde Reutterer. Eine Verwendung außerhalb
              dieser Website nur nach schriftlicher Zustimmung.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
