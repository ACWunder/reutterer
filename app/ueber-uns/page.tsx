import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Über uns',
  description:
    'Gerlinde Reutterer, Geigenbaumeisterin in Wien. Ausgebildet in Mittenwald, Cremona, Boston und Amsterdam — eigene Werkstatt im Werkstättenhof Mollardgasse seit 1993.',
};

export default function Page() {
  return (
    <>
      <section className="pt-[120px] sm:pt-[160px] pb-24 bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-7">
                Über uns
              </p>
              <h1 className="font-serif font-light text-[44px] sm:text-[72px] md:text-[92px] leading-[1.02] text-ink tracking-tight">
                Gerlinde<br /><span className="italic text-shellac">Reutterer</span>.
              </h1>
              <p className="mt-9 max-w-xl text-[17px] leading-[1.75] text-ebony/85">
                Geigenbaumeisterin, ausgebildet in Mittenwald, Cremona, Boston und Amsterdam,
                eigene Werkstatt im Werkstättenhof Mollardgasse seit 1993. Neubau, Restauration
                und Vermittlung von Streichinstrumenten — moderne ebenso wie barock montierte.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal delay={0.1}>
              <ul className="space-y-3 font-mono text-[11px] uppercase tracking-widest2 text-ink">
                <li className="flex items-center gap-3"><span className="w-5 h-px bg-shellac" /> Geigenbauschule Mittenwald 1980 – 83</li>
                <li className="flex items-center gap-3"><span className="w-5 h-px bg-shellac" /> Cremona · Greg T. Alf</li>
                <li className="flex items-center gap-3"><span className="w-5 h-px bg-shellac" /> Boston · Carleen M. Hutchins</li>
                <li className="flex items-center gap-3"><span className="w-5 h-px bg-shellac" /> Amsterdam · Andreas Post 1985 – 90</li>
                <li className="flex items-center gap-3"><span className="w-5 h-px bg-shellac" /> Meisterprüfung Innsbruck 1991</li>
                <li className="flex items-center gap-3"><span className="w-5 h-px bg-shellac" /> Werkstatt Wien seit 1993</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-canvasSoft">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-12 gap-14 items-start">
          <Reveal className="md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-ebony">
              <Image
                src="/atelier/gerlinde.png"
                alt="Gerlinde Reutterer bei der Arbeit an einem Violoncello im Atelier"
                fill
                sizes="(min-width: 768px) 36vw, 90vw"
                className="object-cover object-left"
              />
            </div>
          </Reveal>
          <Reveal className="md:col-span-7" delay={0.1}>
            <SectionLabel
              eyebrow="Biografie"
              title="Vom Vaterhaus in die eigene Werkstatt."
            />
            <div className="mt-8 space-y-5 text-[17px] leading-[1.75] text-ebony/85">
              {site.principal.biography.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32">
          <Reveal>
            <SectionLabel
              eyebrow="Werdegang"
              title="Fünf Stationen."
            />
          </Reveal>
          <div className="mt-16 grid md:grid-cols-5 gap-x-10 gap-y-12 border-t border-hairline pt-12">
            {site.timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.07}>
                <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-4">
                  {t.year}
                </p>
                <h3 className="font-serif font-light text-[20px] text-ink leading-snug">
                  {t.title}
                </h3>
                <p className="mt-4 text-[14px] leading-[1.7] text-ebony/80">
                  {t.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dietrich Reutterer */}
      <section className="bg-ebony text-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-12 gap-14 items-center">
          <Reveal className="md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink">
              <Image
                src="/atelier/dietrich.png"
                alt="Dietrich Reutterer († 2011), Geigenbaumeister und Vater von Gerlinde Reutterer"
                fill
                sizes="(min-width: 768px) 36vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal className="md:col-span-7" delay={0.1}>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-ember mb-7">
              In Erinnerung · 1937 — 2011
            </p>
            <h2 className="font-serif font-light text-[36px] sm:text-[52px] leading-[1.02] tracking-tight text-canvas">
              Dietrich Reutterer.
            </h2>
            <div className="mt-7 space-y-5 text-[17px] leading-[1.75] text-canvas/85 max-w-2xl">
              <p>
                Geigenbaumeister, Werkstattleiter bei Hamma &amp; Co. in Stuttgart, später eigene
                Werkstatt in Salzburg und Hallein. Ausbildung in Mittenwald gemeinsam mit
                Peter Paul Prier († 2024), seinem späteren Schwager.
              </p>
              <p>
                Über die Jahrzehnte galt er nicht nur als gefragter Geigenbauer, sondern auch
                als geschätzter Experte alter italienischer Instrumente. Seine Werkstatt war
                die erste Schule für Gerlinde Reutterer.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 pt-4 font-mono text-[11px] uppercase tracking-widest2 text-canvas">
                <li>1955 – 58 · Geigenbauschule Mittenwald</li>
                <li>1960 – 69 · Hamma &amp; Co., Stuttgart</li>
                <li>1971 – 77 · Werkstatt Salzburg</li>
                <li>1978 – 98 · Werkstatt Hallein</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Referenzen */}
      <section className="bg-canvasSoft">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-12 gap-14">
          <Reveal className="md:col-span-5">
            <SectionLabel
              eyebrow="Referenzen"
              title="Drei Jahrzehnte Wiener Klangkörper."
              intro="Neben der Betreuung individueller Musikerinnen und Musiker haben wir in den letzten dreißig Jahren unter anderem für folgende Institutionen gearbeitet:"
            />
          </Reveal>
          <Reveal className="md:col-span-7" delay={0.1}>
            <ul className="grid sm:grid-cols-2 divide-y divide-hairline border-t border-hairline">
              {site.references.map((r) => (
                <li key={r} className="py-4 font-serif text-[17px] leading-snug text-ink sm:even:border-l sm:even:border-hairline sm:even:pl-6 sm:odd:pr-6">
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 text-center">
          <Reveal>
            <h2 className="font-serif font-light text-[34px] sm:text-[52px] leading-[1.05] tracking-tight">
              Termin im Atelier?
            </h2>
            <p className="mt-7 text-[15px] leading-[1.7] text-canvas/75 max-w-xl mx-auto">
              Der Werkstättenhof Mollardgasse liegt im 6. Bezirk an der Wienzeile —
              direkt erreichbar mit U4 oder Linie 6 und 18.
            </p>
            <div className="mt-11 flex flex-wrap justify-center gap-x-10 gap-y-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-3 border-b border-canvas/50 pb-1 text-[12px] uppercase tracking-widest2 hover:border-ember hover:text-ember transition-colors"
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
