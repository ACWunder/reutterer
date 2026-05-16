import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';

export const metadata: Metadata = {
  title: 'Barockinstrumente',
  description:
    'Neubau barocker Streichinstrumente und Rückbau alter Meisterinstrumente in ihre ursprüngliche barocke oder klassische Bauweise — für die historische Aufführungspraxis.',
};

export default function Page() {
  return (
    <>
      <section className="pt-[120px] sm:pt-[160px] pb-12 bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-7">
                Barock
              </p>
              <h1 className="font-serif font-light text-[44px] sm:text-[72px] md:text-[92px] leading-[1.02] text-ink tracking-tight">
                Instrumente für die <span className="italic text-shellac">historische Aufführungspraxis</span>.
              </h1>
              <p className="mt-9 max-w-xl text-[17px] leading-[1.75] text-ebony/85">
                Die Interpretation barocker Musik in historischer Aufführungspraxis muss
                auch die Bauweise von Streichinstrumenten ihrer Zeit berücksichtigen.
                Wir bauen Barockinstrumente neu und passen alte Meisterinstrumente auf
                Wunsch in ihre ursprüngliche barocke oder klassische Bauweise zurück.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden bg-ebony">
                <Image
                  src="/atelier/barock.png"
                  alt="Barocke Streichinstrumente aus dem Atelier Reutterer"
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
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-2 gap-x-14 gap-y-16">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-5">01 · Neubau</p>
            <h2 className="font-serif font-light text-[34px] leading-tight text-ink">
              Neubau barocker Streichinstrumente.
            </h2>
            <p className="mt-6 text-[16px] leading-[1.75] text-ebony/85">
              Wir bauen Barockvioline, Barockbratsche und Barockcello nach historischen
              Vorlagen — etwa nach der Pariser Bratsche von Ludovicus Guersan (1770) oder
              nach venezianischen Cello-Modellen um 1700 in 7/8-Größe. Die Modelle aus
              unserer regulären Auswahl eignen sich oft auch für klassische oder barocke
              Montierung — das Gagliano-Modell etwa wird in beiden Versionen gebaut.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-5">02 · Umbau · Rückbau</p>
            <h2 className="font-serif font-light text-[34px] leading-tight text-ink">
              Rückbau in ursprüngliche Bauweise.
            </h2>
            <p className="mt-6 text-[16px] leading-[1.75] text-ebony/85">
              Der Umbau eines Instruments aus dem 17. oder 18. Jahrhundert erfolgt
              idealerweise im Rahmen einer ohnehin notwendigen Reparatur. Der meist nicht
              mehr originale Bassbalken kann an seine ursprüngliche, zierlichere Ausführung
              angenähert werden. Veränderungen an Halsneigung und -überstand sowie der
              Austausch von Griffbrett, Steg und Stimmstock lassen sich auch am
              geschlossenen Instrument vornehmen.
            </p>
            <p className="mt-4 text-[16px] leading-[1.75] text-ebony/85">
              Auch für die Aufführung der Wiener Klassik können Streichinstrumente an die
              Bauweise dieser Zeit angepasst werden („klassische Bauweise").
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink text-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 text-center">
          <Reveal>
            <h2 className="font-serif font-light text-[34px] sm:text-[52px] leading-[1.05] tracking-tight">
              Barockes Projekt im Kopf?
            </h2>
            <p className="mt-7 text-[15px] leading-[1.7] text-canvas/75 max-w-xl mx-auto">
              Wir besprechen Neubau und Rückbau gerne im Atelier — sowohl mit Blick
              auf das Instrument als auch auf die Praxis, in der es gespielt wird.
            </p>
            <div className="mt-11 flex flex-wrap justify-center gap-x-10 gap-y-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-3 border-b border-canvas/50 pb-1 text-[12px] uppercase tracking-widest2 hover:border-ember hover:text-ember transition-colors"
              >
                Termin anfragen <span>→</span>
              </Link>
              <Link
                href="/neubau"
                className="text-[12px] uppercase tracking-widest2 text-canvas/70 hover:text-ember transition-colors"
              >
                Zu den Modellen
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
