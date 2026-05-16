import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';
import { models } from '@/lib/instruments';

export const metadata: Metadata = {
  title: 'Neubau',
  description:
    'Neubau von Streichinstrumenten im Atelier Reutterer: Violinen, Bratschen und Violoncelli in reiner Handarbeit nach Vorlagen alter italienischer Meister.',
};

export default function Page() {
  const violinen = models.filter((m) => m.kind === 'violine');
  const violen   = models.filter((m) => m.kind === 'viola');
  const celli    = models.filter((m) => m.kind === 'cello');

  return (
    <>
      <section className="pt-[120px] sm:pt-[160px] pb-12 bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-7">
                Neubau
              </p>
              <h1 className="font-serif font-light text-[44px] sm:text-[72px] md:text-[92px] leading-[1.02] text-ink tracking-tight">
                Streichinstrumente,<br />in reiner <span className="italic text-shellac">Handarbeit</span>.
              </h1>
              <p className="mt-9 max-w-xl text-[17px] leading-[1.75] text-ebony/85">
                Pro Jahr entstehen in unserem Atelier zwei bis drei neue Meisterinstrumente.
                Jedes ist ein Einzelstück mit individuell gewählter Vorlage, eigenem Klang
                und auf den Spieler oder die Spielerin zugeschnittenen Spieleigenschaften.
                Den Entstehungsprozess begleitet der direkte Austausch mit den Musiker:innen,
                die das Instrument später bespielen werden.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden bg-ebony">
                <Image
                  src="/atelier/neubau-1.png"
                  alt="Neue Violine in unserem Atelier — Decke, Boden und Schnecke"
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

      {/* Modellauswahl */}
      <section className="bg-canvasSoft">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32">
          <Reveal>
            <SectionLabel
              eyebrow="Modellauswahl"
              title="Vorlagen alter italienischer Meister."
              intro="Die Wahl der Vorlage entscheidet wesentlich über Klang und Spieleigenschaften. Diese Modelle bauen wir regelmäßig — andere auf Anfrage."
            />
          </Reveal>

          <div className="mt-16 space-y-20">
            {[
              { title: 'Violinen', items: violinen },
              { title: 'Violen', items: violen },
              { title: 'Violoncelli', items: celli },
            ].map((group, gi) => (
              <div key={group.title}>
                <Reveal>
                  <h3 className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-8">
                    {group.title}
                  </h3>
                </Reveal>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
                  {group.items.map((m, i) => (
                    <Reveal key={m.slug} delay={i * 0.06}>
                      <div className="relative aspect-[3/4] overflow-hidden bg-ebony">
                        <Image
                          src={m.image}
                          alt={`${m.title} — Modellfoto`}
                          fill
                          sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 90vw"
                          className="object-cover tone-warm-strong"
                          loading={gi === 0 && i < 3 ? 'eager' : 'lazy'}
                        />
                      </div>
                      <h4 className="mt-5 font-serif font-light text-[22px] leading-snug text-ink">{m.title}</h4>
                      <p className="mt-2 text-[13px] leading-[1.5] text-ash italic">{m.source}</p>
                      <p className="mt-3 text-[14px] leading-[1.65] text-ebony/80">{m.body}</p>
                      <p className="mt-4 font-mono text-[11px] uppercase tracking-widest2 text-shellac">
                        {m.available}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Werkstatt-Atmosphäre */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-12 gap-14 items-center">
          <Reveal className="md:col-span-6">
            <SectionLabel
              eyebrow="Prozess"
              title="Vom Holz bis zum ersten Strich."
            />
            <div className="mt-8 space-y-5 text-[16px] leading-[1.75] text-ebony/85 max-w-xl">
              <p>
                Wir wählen für jedes neue Instrument die Decken- und Bodenhölzer mit
                Bedacht — meist europäische Fichte für die Decke, geriegelter Ahorn für
                Boden, Zargen und Hals. Die Wölbungen werden mit dem Hobel und der Hand
                herausgearbeitet, die Stärken in Millimetern abgestimmt.
              </p>
              <p>
                Für Bratschen verwenden wir häufig ein kleines altfranzösisches Modell,
                das ebenso als Barockinstrument geeignet ist. Die Lackierung erfolgt
                nach klassischen Schellack- oder Öllackrezepten — in dünnen, langsam
                aufgebauten Schichten, die das Holz nicht versiegeln, sondern atmen lassen.
              </p>
            </div>
          </Reveal>
          <Reveal className="md:col-span-6" delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden bg-ebony">
              <Image
                src="/atelier/neubau-2.png"
                alt="Neue Streichinstrumente — Detail aus der Werkstatt"
                fill
                sizes="(min-width: 768px) 50vw, 90vw"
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
              Ein neues Instrument im Sinn?
            </h2>
            <p className="mt-7 text-[15px] leading-[1.7] text-canvas/75 max-w-xl mx-auto">
              Beratungstermine zur Modellwahl, Klangvorstellung und Lieferzeit sind
              unverbindlich. Wir besprechen die Wahl direkt im Atelier.
            </p>
            <div className="mt-11 flex flex-wrap justify-center gap-x-10 gap-y-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-3 border-b border-canvas/50 pb-1 text-[12px] uppercase tracking-widest2 hover:border-ember hover:text-ember transition-colors"
              >
                Beratungstermin anfragen <span>→</span>
              </Link>
              <Link
                href="/barock"
                className="text-[12px] uppercase tracking-widest2 text-canvas/70 hover:text-ember transition-colors"
              >
                Barockinstrumente
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
