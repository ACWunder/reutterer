import type { Metadata } from 'next';
import Reveal from '@/components/Reveal';
import ContactForm from './contact-form';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Kontakt',
  description: `Kontakt zum Geigenbauatelier Reutterer in Wien. ${site.address.street}, ${site.address.zip} ${site.address.city}. Telefon ${site.phones[0].number}.`,
};

export default function KontaktPage() {
  return (
    <>
      <section className="pt-36 sm:pt-48 pb-20 sm:pb-28 bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-8">
              Kontakt
            </p>
            <h1 className="font-serif font-light text-[52px] sm:text-[88px] md:text-[112px] leading-[0.98] tracking-tight text-ink">
              Rufen Sie an,<br />schreiben Sie.
            </h1>
          </Reveal>
          <Reveal className="md:col-span-5 md:pt-16" delay={0.15}>
            <p className="text-[17px] leading-[1.75] text-ebony/85">
              Bei Anfragen zu einem konkreten Instrument helfen Fotos vorab — Decke, Boden,
              Schnecke und Etikett. So können wir schon vor dem Termin sagen, ob sich eine
              Begutachtung lohnt. Termine im Atelier nach Vereinbarung.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-canvasSoft">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-12 gap-14">
          <div className="md:col-span-5 space-y-14">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-5">
                Telefon
              </p>
              <ul className="space-y-4">
                {site.phones.map((p) => (
                  <li key={p.number}>
                    <span className="font-mono text-[11px] uppercase tracking-widest2 text-ash block mb-1">
                      {p.label}
                    </span>
                    <a
                      href={`tel:${p.href}`}
                      className="font-serif font-light text-[28px] sm:text-[32px] leading-none text-ink hover:text-shellac transition-colors"
                    >
                      {p.number}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-5">
                E-Mail
              </p>
              <a
                href={`mailto:${site.email}`}
                className="font-serif font-light text-[24px] sm:text-[28px] leading-none text-ink hover:text-shellac transition-colors"
              >
                {site.email}
              </a>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-5">
                Atelier
              </p>
              <address className="not-italic font-serif text-[22px] leading-snug text-ink">
                {site.address.street}<br />
                {site.address.zip} {site.address.city}
              </address>
              <p className="mt-3 text-[14px] text-ash">{site.address.note}</p>
            </Reveal>

            <Reveal delay={0.25}>
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-5">
                Anfahrt
              </p>
              <p className="text-[15px] leading-[1.7] text-ebony/85 max-w-md">
                U4 oder Straßenbahnlinien 6 / 18 bis Station <em>Margaretengürtel</em>.
                Der Werkstättenhof liegt an der Wienzeile, Eingang Stiege 104.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-20 sm:py-28">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-ember mb-5">
              Karte
            </p>
            <h2 className="font-serif font-light text-[32px] sm:text-[48px] leading-[1.05] text-canvas max-w-2xl">
              {site.address.street}, {site.address.zip} {site.address.city}.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="mt-12">
            <div className="aspect-[16/9] overflow-hidden border border-ebony">
              <iframe
                title={`Karte: ${site.address.street}, ${site.address.zip} ${site.address.city}`}
                src="https://www.openstreetmap.org/export/embed.html?bbox=16.345%2C48.187%2C16.365%2C48.197&layer=mapnik&marker=48.1925%2C16.3554"
                className="w-full h-full border-0 grayscale-[0.5] opacity-90"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
