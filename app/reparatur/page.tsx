import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';

export const metadata: Metadata = {
  title: 'Reparatur & Restoration',
  description:
    'Sämtliche Reparaturen und Restaurationen an Streichinstrumenten im Atelier Reutterer, Wien — von der Bogenbehaarung bis zur mehrmonatigen Restauration alter Meisterinstrumente.',
};

export default function Page() {
  return (
    <>
      <section className="pt-[120px] sm:pt-[160px] pb-12 bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-7">
                Reparatur · Restoration
              </p>
              <h1 className="font-serif font-light text-[44px] sm:text-[72px] md:text-[92px] leading-[1.02] text-ink tracking-tight">
                Alles für<br />das <span className="italic text-shellac">Antwortverhalten</span>.
              </h1>
              <p className="mt-9 max-w-xl text-[17px] leading-[1.75] text-ebony/85">
                Sämtliche Reparatur- und Wartungsarbeiten an Streichinstrumenten —
                vom Bezugswechsel über die Steg- und Stimmstock-Neueinstellung bis zur
                vollständigen Restauration eines alten Meisterinstruments. Was unter
                der Hand spielbar bleiben soll, geht durch unsere Hand.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden bg-ebony">
                <Image
                  src="/atelier/reparatur.png"
                  alt="Reparaturarbeit an einem Streichinstrument"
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

      {/* Service-Spalten */}
      <section className="bg-canvasSoft">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-2 gap-x-14 gap-y-16">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-5">01 · Service</p>
            <h2 className="font-serif font-light text-[34px] leading-tight text-ink">
              Pflege und Wartung.
            </h2>
            <p className="mt-6 text-[16px] leading-[1.75] text-ebony/85">
              Meisterinstrumente wollen regelmäßig gereinigt und gepflegt werden, damit
              das Lackbild erhalten bleibt. Eine Neueinstellung von Steg und Stimmstock
              kann die Klangqualität spürbar verändern; die Auswahl und Kombination der
              Saiten spielt dabei eine zentrale Rolle.
            </p>
            <p className="mt-4 text-[16px] leading-[1.75] text-ebony/85">
              Bogenbehaarungen führen wir nach Terminvereinbarung meist innerhalb eines
              Tages aus.
            </p>
            <Link
              href="/preisliste"
              className="mt-8 inline-flex items-center gap-3 border-b border-ink/40 pb-1 text-[12px] uppercase tracking-widest2 text-ink hover:border-shellac hover:text-shellac transition-colors"
            >
              Zur Preisliste <span>→</span>
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-5">02 · Restoration</p>
            <h2 className="font-serif font-light text-[34px] leading-tight text-ink">
              Umfassende Restaurationen.
            </h2>
            <p className="mt-6 text-[16px] leading-[1.75] text-ebony/85">
              Neben alltäglichen Reparaturen führen wir auch umfassende Restaurationen
              alter Meisterinstrumente durch. Die Wiederherstellung der Spielbarkeit
              erfordert dabei oft spezielle Restaurations­techniken — etwa die Annäherung
              eines nicht mehr originalen Bassbalkens an seine ursprüngliche Ausführung.
            </p>
            <p className="mt-4 text-[16px] leading-[1.75] text-ebony/85">
              Eine größere Restauration sollte idealerweise einige Monate im Voraus
              geplant werden, damit Trocknungs- und Lackschichten Zeit zum Setzen haben.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Bild voll */}
      <section className="bg-ebony">
        <div className="relative h-[42vh] min-h-[360px] w-full overflow-hidden">
          <Image
            src="/atelier/restoration.png"
            alt="Detailaufnahme einer Restaurationsarbeit am Streichinstrument"
            fill
            sizes="100vw"
            className="object-cover tone-warm-strong"
          />
        </div>
      </section>

      {/* Esterházy */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-12 gap-14 items-center">
          <Reveal className="md:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-7">
              2008 / 2009
            </p>
            <h2 className="font-serif font-light text-[34px] sm:text-[48px] leading-[1.05] text-ink tracking-tight">
              Restauration Esterházy-Cello.
            </h2>
            <p className="mt-7 max-w-xl text-[16px] leading-[1.75] text-ebony/85">
              Eine der umfangreichsten Arbeiten der letzten Jahre: die Restauration eines
              Violoncellos aus der Fürstlich Esterházyschen Hofkapelle. Das Instrument
              kehrt damit in spielbarem Zustand in den Kreis der historischen Instrumente
              des Hauses Esterházy zurück.
            </p>
          </Reveal>
          <Reveal className="md:col-span-5" delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden bg-ebony">
              <Image
                src="/atelier/esterhazy-cello.png"
                alt="Violoncello aus der Fürstlich Esterházyschen Hofkapelle nach der Restauration"
                fill
                sizes="(min-width: 768px) 36vw, 90vw"
                className="object-cover tone-warm-strong"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink text-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 text-center">
          <Reveal>
            <h2 className="font-serif font-light text-[34px] sm:text-[52px] leading-[1.05] tracking-tight">
              Reparatur planen?
            </h2>
            <p className="mt-7 text-[15px] leading-[1.7] text-canvas/75 max-w-xl mx-auto">
              Für kleinere Arbeiten meist innerhalb eines Tages — größere Restaurationen
              vereinbaren wir nach einer Begutachtung.
            </p>
            <div className="mt-11 flex flex-wrap justify-center gap-x-10 gap-y-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-3 border-b border-canvas/50 pb-1 text-[12px] uppercase tracking-widest2 hover:border-ember hover:text-ember transition-colors"
              >
                Termin vereinbaren <span>→</span>
              </Link>
              <Link
                href="/preisliste"
                className="text-[12px] uppercase tracking-widest2 text-canvas/70 hover:text-ember transition-colors"
              >
                Preise ansehen
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
