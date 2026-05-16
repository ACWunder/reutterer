import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Werkstatt',
  description:
    'Die Geigenbauwerkstatt von Gerlinde Reutterer im Werkstättenhof Mollardgasse, 1060 Wien — gebaut 1908 vom Architekten Josef Richter zur Förderung von Handwerk und Gewerbe.',
};

export default function Page() {
  return (
    <>
      <section className="pt-[120px] sm:pt-[160px] pb-12 bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-7">
                Werkstatt
              </p>
              <h1 className="font-serif font-light text-[44px] sm:text-[72px] md:text-[92px] leading-[1.02] text-ink tracking-tight">
                {site.atelier.headline}
              </h1>
              <div className="mt-9 max-w-xl space-y-5 text-[17px] leading-[1.75] text-ebony/85">
                {site.atelier.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal delay={0.1}>
              <address className="not-italic font-mono text-[11px] uppercase tracking-widest2 text-ink space-y-2">
                <p>Mollardgasse 85A / Eingang 104</p>
                <p>1060 Wien · Mariahilf</p>
                <p className="text-ash">Geschäftszeit nach Vereinbarung</p>
              </address>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-canvasSoft">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-12 gap-10 items-center">
          <Reveal className="md:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden bg-ebony">
              <Image
                src="/atelier/werkbank.jpg"
                alt="Blick in die Werkstatt von Gerlinde Reutterer mit hängenden Geigen und Werkbank"
                fill
                sizes="(min-width: 768px) 56vw, 90vw"
                className="object-cover"
                priority
              />
            </div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-widest2 text-ash">
              Blick in das Geigenbauatelier
            </p>
          </Reveal>
          <Reveal className="md:col-span-5" delay={0.15}>
            <SectionLabel
              eyebrow="Atelier"
              title="Nordlicht, Werkbank, Werkzeug."
            />
            <p className="mt-7 text-[16px] leading-[1.75] text-ebony/85">
              Die Werkstatt liegt im obersten Geschoß des Werkstättenhofs. Über der Werkbank
              hängen die Instrumente, die gerade in Arbeit sind — Violinen, Violen und
              Violoncelli. Im Hintergrund stehen die historischen Werkzeuge, die seit
              Generationen unverändert gebraucht werden.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-12 gap-10 items-center">
          <Reveal className="md:col-span-5">
            <SectionLabel
              eyebrow="1908"
              title="Werkstättenhof Mollardgasse."
            />
            <p className="mt-7 text-[16px] leading-[1.75] text-ebony/85">
              Das Gebäude wurde im Auftrag des Kaiser-Franz-Josef-Jubiläumsfonds errichtet —
              vom Wiener Architekten Josef Richter, ausdrücklich zur Unterstützung von
              Handwerk und Gewerbe. Bis heute beherbergt es Ateliers, Werkstätten und
              kleine Manufakturen, darunter das Geigenbauatelier seit 1993.
            </p>
            <p className="mt-4 text-[16px] leading-[1.75] text-ebony/85">
              Erreichbar mit der U4 oder den Straßenbahnlinien 6 und 18 bis Station
              Margaretengürtel.
            </p>
          </Reveal>
          <Reveal className="md:col-span-7" delay={0.15}>
            <div className="relative aspect-[16/10] overflow-hidden bg-ebony">
              <Image
                src="/atelier/werkstaettenhof.jpg"
                alt="Werkstättenhof Mollardgasse — historisches Atelierhaus an der Wienzeile"
                fill
                sizes="(min-width: 768px) 56vw, 90vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-widest2 text-ash">
              Werkstättenhof des Kaiser-Franz-Josef-Jubiläumsfonds
            </p>
          </Reveal>
        </div>
      </section>

      {/* Archiv-Snippet */}
      <section className="bg-ebony text-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32">
          <Reveal>
            <SectionLabel
              eyebrow="Archiv"
              title="Stationen außerhalb der Werkbank."
              intro="Projekte, Ausstellungen und Lehraufenthalte, die das Atelier in den letzten zwei Jahrzehnten begleitet haben."
              light
            />
          </Reveal>
          <div className="mt-16 grid md:grid-cols-2 gap-x-12 gap-y-10 border-t border-canvas/15 pt-12">
            {[
              { year: '2020 – 25', title: '„Besuch aus China" — Film von Paul Rosdy', body: 'Der Film erzählt vom Wiener Geiger Ferdinand Adler im chinesischen Exil. Er beginnt mit der Instandsetzung von Adlers Violine in unserem Atelier 2020 — heute im Jüdischen Museum Wien.' },
              { year: '2013 – 23', title: 'Villarica, Chile · Escuela Papageno', body: 'Geigenbaukurs und Aufbau einer Werkstatt an der Musikschule des österreichischen Sängers Christian Boesch. Über die Jahre wuchs das Programm bis zum Neubau eigener Instrumente.' },
              { year: '2019', title: '„Erste Hilfe für Streicher"', body: 'Hands-on-Seminar für 15 Musiklehrer:innen des Musikschulmanagement Niederösterreich — kleinere Schäden diagnostizieren und beheben.' },
              { year: '2012', title: 'IVS Kongress Rochester (USA)', body: 'Vierzigster Internationaler Kongress der International Viola Society an der Eastman School of Music, mit Ausstellung und Vorträgen.' },
              { year: '2008 / 09', title: 'Restauration Esterházy-Cello', body: 'Aufwendige Restauration eines Violoncellos aus der Fürstlich Esterházyschen Hofkapelle.' },
              { year: '2007', title: 'Klanggestalten Berlin', body: 'Internationale Geigenbauer-Ausstellung mit Beteiligung Reutterers.' },
            ].map((a, i) => (
              <Reveal key={a.year + a.title} delay={i * 0.06}>
                <p className="font-mono text-[11px] uppercase tracking-widest2 text-ember mb-3">
                  {a.year}
                </p>
                <h3 className="font-serif font-light text-[22px] leading-snug text-canvas">{a.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-canvas/80 max-w-lg">{a.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 text-center">
          <Reveal>
            <h2 className="font-serif font-light text-[34px] sm:text-[52px] leading-[1.05] tracking-tight">
              Werkstatt besuchen?
            </h2>
            <p className="mt-7 text-[15px] leading-[1.7] text-ebony/80 max-w-xl mx-auto">
              Termine im Atelier nach Vereinbarung — am besten telefonisch oder per E-Mail.
            </p>
            <div className="mt-11 flex flex-wrap justify-center gap-x-10 gap-y-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-3 border-b border-ink/40 pb-1 text-[12px] uppercase tracking-widest2 text-ink hover:border-shellac hover:text-shellac transition-colors"
              >
                Kontakt &amp; Anfahrt <span>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
