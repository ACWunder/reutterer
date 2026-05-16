import Link from 'next/link';
import Image from 'next/image';
import Hero from '@/components/Hero';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';
import { site, serviceTeasers, faqs } from '@/lib/site';
import { models, galleryViolins, galleryCellos } from '@/lib/instruments';

export default function Home() {
  const featuredModels = [
    models.find((m) => m.slug === 'gofriller')!,
    models.find((m) => m.slug === 'stradivari-davidov')!,
    models.find((m) => m.slug === 'guersan')!,
  ];

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <Hero />
      <div id="nach-hero" />

      {/* Einleitung */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-36 grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-7">
              Werkstatt seit 1993
            </p>
            <h2 className="font-serif font-light text-[36px] sm:text-[52px] md:text-[64px] leading-[1.02] text-ink tracking-tight">
              Ein Instrument ist ein <em className="not-italic italic text-shellac">Gegenüber</em>, kein Werkzeug.
            </h2>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7 space-y-6 text-[17px] leading-[1.75] text-ebony/85" delay={0.15}>
            <p>
              Eine gute Violine, Bratsche oder ein gutes Violoncello antwortet — auf
              die Hand, die sie hält, auf den Raum, in dem sie steht, auf die Musik,
              die ihr abverlangt wird. Bauen, restaurieren und vermitteln heißt in
              unserem Atelier: das Antwortverhalten eines Instruments verstehen
              und es schützen.
            </p>
            <p>
              Jede unserer Arbeiten beginnt mit der Hand am Holz und dem Ohr am Instrument.
              Skizze, Modellauswahl, Lackrezept, Restaurierungs­strategie — all das
              entsteht in direkter Absprache mit den Musikerinnen und Musikern, die
              das Instrument später spielen werden.
            </p>
            <ul className="grid grid-cols-2 gap-y-3 pt-4 font-mono text-[12px] uppercase tracking-widest2 text-ink">
              {[
                'Eigene Werkstatt',
                'Persönliche Beratung',
                'Modelle alter Meister',
                'Moderne & barocke Bauweise',
              ].map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <span className="w-5 h-px bg-shellac" /> {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Sechs Felder */}
      <section className="bg-canvasSoft">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32">
          <Reveal>
            <SectionLabel
              eyebrow="Sechs Felder"
              title="Was hier unter den Händen entsteht."
              intro="Vom Neubau über Reparaturen bis zu Expertisen und Barockumbauten — die Bandbreite unseres Ateliers."
            />
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
            {serviceTeasers.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06} className="group">
                <Link href={`/${s.slug}`} className="block">
                  <div className="flex items-baseline justify-between mb-5 font-mono text-[11px] uppercase tracking-widest2">
                    <span className="text-shellac">0{i + 1}</span>
                    <span className="text-ash group-hover:text-shellac transition-colors">
                      Mehr lesen
                    </span>
                  </div>
                  <h3 className="font-serif font-light text-[28px] sm:text-[34px] leading-tight text-ink group-hover:text-shellac transition-colors duration-500">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.7] text-ebony/80 max-w-md">
                    {s.teaser}
                  </p>
                  <span className="mt-6 block h-px w-full bg-hairline group-hover:bg-shellac transition-colors duration-500" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Modelle — drei Featured */}
      <section className="bg-ink text-canvas py-24 sm:py-36">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionLabel
              eyebrow="Neubau · Modelle"
              title="Nach Vorlagen alter Meister."
              intro="Wir bauen Violinen, Bratschen und Violoncelli meist nach historischen Vorlagen — Gofriller, Guarneri, Testore, Stradivari. Jedes Instrument ist ein Einzelstück."
              light
            />
          </Reveal>
          <Reveal delay={0.15}>
            <Link
              href="/neubau"
              className="hidden sm:inline-flex items-center gap-3 border-b border-canvas/40 pb-1 text-[12px] uppercase tracking-widest2 text-canvas hover:border-ember hover:text-ember transition-colors"
            >
              Alle Modelle
              <span>→</span>
            </Link>
          </Reveal>
        </div>

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid md:grid-cols-3 gap-x-6 gap-y-10">
          {featuredModels.map((m) => (
            <Reveal key={m.slug} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-ebony">
                <Image
                  src={m.image}
                  alt={`${m.title} — ${m.source}`}
                  fill
                  sizes="(min-width: 768px) 30vw, 90vw"
                  className="object-cover tone-warm-strong transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-widest2 text-ember">
                {m.kind === 'violine' ? 'Violine' : m.kind === 'viola' ? 'Viola' : 'Violoncello'}
              </p>
              <h3 className="mt-2 font-serif font-light text-[24px] leading-snug text-canvas">{m.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-canvas/70 italic">{m.source}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Über Gerlinde Reutterer */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-36 grid md:grid-cols-12 gap-12 sm:gap-20 items-center">
          <Reveal className="md:col-span-7 order-2 md:order-1">
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-7">
              Atelierinhaberin
            </p>
            <h2 className="font-serif font-light text-[42px] sm:text-[60px] leading-[1.02] text-ink tracking-tight">
              Gerlinde <span className="italic text-shellac">Reutterer</span>.
            </h2>
            <div className="mt-7 space-y-5 text-[17px] leading-[1.75] text-ebony/85 max-w-xl">
              {site.principal.biography.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <Link
              href="/ueber-uns"
              className="mt-10 inline-flex items-center gap-3 border-b border-ink/40 pb-1 text-[12px] uppercase tracking-widest2 text-ink hover:border-shellac hover:text-shellac transition-colors"
            >
              Werdegang und Referenzen <span>→</span>
            </Link>
          </Reveal>
          <Reveal className="md:col-span-5 order-1 md:order-2" delay={0.15}>
            <div className="relative aspect-[4/5] overflow-hidden bg-ebony">
              <Image
                src="/atelier/werkbank.jpg"
                alt="Werkbank im Geigenbauatelier mit hängenden Violinen und Cello vor Sprossenfenstern"
                fill
                sizes="(min-width: 768px) 36vw, 90vw"
                className="object-cover"
                priority
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Werdegang als Timeline */}
      <section className="bg-canvasSoft">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32">
          <Reveal>
            <SectionLabel
              eyebrow="Werdegang"
              title="Mittenwald, Cremona, Boston, Amsterdam — Wien."
              intro="Stationen einer fast vierzigjährigen Ausbildung und Arbeit am Streichinstrument."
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

      {/* Instrumente-Teaser */}
      <section className="bg-ebony text-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-12 gap-14">
          <Reveal className="md:col-span-5">
            <SectionLabel
              eyebrow="Verkauf"
              title="Aktueller Bestand an alten Meisterinstrumenten."
              intro="Eine kuratierte Auswahl an Violinen, Violen, Violoncelli und Bögen — modern oder barock montiert."
              light
            />
            <Link
              href="/instrumente"
              className="mt-10 inline-flex items-center gap-3 border-b border-canvas/40 pb-1 text-[12px] uppercase tracking-widest2 text-canvas hover:border-ember hover:text-ember transition-colors"
            >
              Zum aktuellen Angebot <span>→</span>
            </Link>
          </Reveal>
          <Reveal className="md:col-span-7" delay={0.15}>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[galleryViolins[0], galleryCellos[0], galleryViolins[2], galleryCellos[3], galleryViolins[1], galleryCellos[5]].map((img, i) => (
                <div key={i} className="relative aspect-[3/4] overflow-hidden bg-ink">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 16vw, 33vw"
                    className="object-cover tone-warm"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Referenzen */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-12 gap-14">
          <Reveal className="md:col-span-5">
            <SectionLabel
              eyebrow="Referenzen"
              title="Mit wem wir arbeiten."
              intro="Musikerinnen und Musiker aus den Wiener Klangkörpern bilden den Kreis unserer Stammkundschaft. Neben der individuellen Betreuung haben wir in den letzten drei Jahrzehnten unter anderem für diese Häuser gearbeitet:"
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

      {/* FAQ */}
      <section className="bg-canvasSoft">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-36 grid md:grid-cols-12 gap-14">
          <Reveal className="md:col-span-4">
            <SectionLabel
              eyebrow="Häufige Fragen"
              title="Bevor das Telefon klingelt."
              intro="Was hier nicht beantwortet ist, klären wir gerne im persönlichen Gespräch."
            />
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <div className="divide-y divide-hairline">
                {faqs.map((f, i) => (
                  <details key={i} className="group py-6">
                    <summary className="cursor-pointer list-none flex items-start justify-between gap-6">
                      <h3 className="font-serif font-light text-[22px] sm:text-[26px] leading-snug text-ink">
                        {f.q}
                      </h3>
                      <span className="mt-2 text-ash group-open:rotate-45 transition-transform duration-500 text-2xl leading-none select-none">+</span>
                    </summary>
                    <p className="pt-5 pr-10 text-[16px] leading-[1.7] text-ebony/85 max-w-3xl">{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-32 text-center">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-ember mb-7">Anfrage</p>
            <h2 className="font-serif font-light text-[40px] sm:text-[64px] md:text-[80px] leading-[1.02] tracking-tight">
              Welches Instrument<br />suchen Sie?
            </h2>
            <p className="mt-7 max-w-xl mx-auto text-[16px] leading-[1.7] text-canvas/75">
              Termine im Atelier nach Vereinbarung. Schicken Sie uns gerne Fotos vorab —
              dann antworten wir, ob sich eine Begutachtung lohnt.
            </p>
            <div className="mt-11 flex flex-wrap justify-center gap-x-10 gap-y-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-3 border-b border-canvas/50 pb-1 text-[12px] uppercase tracking-widest2 hover:border-ember hover:text-ember transition-colors"
              >
                Termin anfragen <span>→</span>
              </Link>
              <a
                href={`tel:${site.phones[0].href}`}
                className="text-[12px] uppercase tracking-widest2 text-canvas/70 hover:text-ember transition-colors"
              >
                {site.phones[0].number}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </>
  );
}
