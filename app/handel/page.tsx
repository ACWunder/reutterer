import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';

export const metadata: Metadata = {
  title: 'Handel & Expertise',
  description:
    'Vermittlung alter Meisterinstrumente und -bögen, persönliche Beratung, mündliche Auskünfte, Wertbestätigungen und Echtheitszertifikate.',
};

export default function Page() {
  const expertise = [
    {
      key: 'auskunft',
      title: 'Mündliche Auskunft',
      body:
        'Vor einer unverbindlichen Auskunft zu einem Instrument, das Sie besitzen oder verkaufen wollen, bitten wir um die Zusendung von Fotos per E-Mail. Wir antworten dann, ob sich eine Begutachtung lohnt. Für die anschließende Sichtung berechnen wir 60 Euro pro angefangener halber Stunde.',
    },
    {
      key: 'wertbestaetigung',
      title: 'Wertbestätigung',
      body:
        'Für Versicherungszwecke oder ähnliche Anlässe erstellen wir Wertbestätigungen, die den Wert und den Erhaltungszustand eines Instruments oder Bogens beschreiben. Diese lassen sich nach einigen Jahren unkompliziert aktualisieren. Für Instrumente, die durch uns verkauft wurden, ist die Erstellung kostenlos.',
    },
    {
      key: 'expertise',
      title: 'Echtheits-Zertifikat',
      body:
        'Auf Wunsch fertigen wir für Ihr Instrument ein Zertifikat an, das Echtheit und Erhaltungszustand bestätigt. Dazu nehmen wir eine fotografische Dokumentation auf, die dem Zertifikat beigelegt wird.',
    },
  ];

  return (
    <>
      <section className="pt-[120px] sm:pt-[160px] pb-12 bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-7">
                Handel & Expertise
              </p>
              <h1 className="font-serif font-light text-[44px] sm:text-[72px] md:text-[92px] leading-[1.02] text-ink tracking-tight">
                Mit dem Instrument <span className="italic text-shellac">durchgegangen</span>.
              </h1>
              <p className="mt-9 max-w-xl text-[17px] leading-[1.75] text-ebony/85">
                Käuferinnen, Käufer und Verkaufende eines Streichinstruments oder Bogens
                profitieren von der langjährigen internationalen Erfahrung von
                Geigenbaumeisterin Gerlinde Reutterer. Eine umfassende persönliche
                Beratung — von Expertise und Wertbestimmung bis zu Versicherungsfragen —
                ist uns ein großes Anliegen.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden bg-ebony">
                <Image
                  src="/atelier/handel.png"
                  alt="Instrumente und Bögen aus dem aktuellen Verkaufsbestand"
                  fill
                  sizes="(min-width: 768px) 36vw, 90vw"
                  className="object-cover tone-warm-strong"
                  priority
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-canvasSoft">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32">
          <Reveal>
            <SectionLabel
              eyebrow="Drei Dienste"
              title="Wertbestimmung und Expertise."
              intro="Was wir an Begutachtungen, Bestätigungen und Zertifikaten anbieten — kurz erläutert."
            />
          </Reveal>
          <div className="mt-16 grid md:grid-cols-3 gap-x-10 gap-y-12 border-t border-hairline pt-12">
            {expertise.map((e, i) => (
              <Reveal key={e.key} delay={i * 0.08}>
                <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-5">
                  0{i + 1}
                </p>
                <h3 className="font-serif font-light text-[24px] sm:text-[28px] leading-tight text-ink">
                  {e.title}
                </h3>
                <p className="mt-5 text-[15px] leading-[1.7] text-ebony/85">
                  {e.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-12 gap-14 items-center">
          <Reveal className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-ember mb-7">
              Vermittlung
            </p>
            <h2 className="font-serif font-light text-[34px] sm:text-[48px] leading-[1.05] tracking-tight">
              Aktueller Bestand an Meisterinstrumenten.
            </h2>
            <p className="mt-7 max-w-xl text-[16px] leading-[1.75] text-canvas/85">
              Für einen vollständigen Überblick über unser wechselndes Angebot an
              Violinen, Bratschen, Violoncelli und Bögen kontaktieren Sie uns gerne
              direkt. Eine Auswahl ist auf der Seite <span className="italic">Instrumente</span> einsehbar.
            </p>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
              <Link
                href="/instrumente"
                className="inline-flex items-center gap-3 border-b border-canvas/50 pb-1 text-[12px] uppercase tracking-widest2 hover:border-ember hover:text-ember transition-colors"
              >
                Zum Angebot <span>→</span>
              </Link>
              <Link
                href="/kontakt"
                className="text-[12px] uppercase tracking-widest2 text-canvas/70 hover:text-ember transition-colors"
              >
                Direkt kontaktieren
              </Link>
            </div>
          </Reveal>
          <Reveal className="md:col-span-7" delay={0.1}>
            <div className="relative aspect-[16/10] overflow-hidden bg-ebony">
              <Image
                src="/atelier/boegen.png"
                alt="Auswahl von Meisterbögen aus dem aktuellen Bestand"
                fill
                sizes="(min-width: 768px) 60vw, 90vw"
                className="object-cover tone-warm-strong"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
