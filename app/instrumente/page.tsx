import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';
import { violins, violas, cellos, bows, galleryViolins, galleryViolas, galleryCellos, type SaleItem } from '@/lib/instruments';

export const metadata: Metadata = {
  title: 'Instrumente zum Verkauf',
  description:
    'Aktuelles Angebot an Violinen, Bratschen, Violoncelli und Streichbögen aus dem Atelier Reutterer in Wien — moderne und barock montierte Instrumente.',
};

function groupBy(items: SaleItem[]) {
  const map = new Map<string, SaleItem[]>();
  for (const it of items) {
    if (!map.has(it.group)) map.set(it.group, []);
    map.get(it.group)!.push(it);
  }
  return Array.from(map.entries());
}

interface CategoryProps {
  anchor: string;
  title: string;
  description: string;
  gallery: { src: string; alt: string }[];
  items: SaleItem[];
  index: number;
}

function Category({ anchor, title, description, gallery, items, index }: CategoryProps) {
  return (
    <section id={anchor} className={index % 2 === 0 ? 'bg-canvas' : 'bg-canvasSoft'}>
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 sm:py-28">
        <Reveal>
          <div className="flex items-baseline justify-between gap-6 mb-12">
            <h2 className="font-serif font-light text-[40px] sm:text-[58px] leading-[1.02] text-ink tracking-tight">
              {title}
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-widest2 text-shellac shrink-0">
              0{index + 1}
            </span>
          </div>
          <p className="max-w-2xl text-[16px] leading-[1.75] text-ebony/85 mb-12">
            {description}
          </p>
        </Reveal>

        {gallery.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-14">
            {gallery.map((img, i) => (
              <Reveal key={img.src} delay={i * 0.05}>
                <div className="relative aspect-[3/4] overflow-hidden bg-ebony">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 22vw, 45vw"
                    className="object-cover tone-warm-strong"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={0.1}>
          <div className="space-y-10 border-t border-hairline pt-10">
            {groupBy(items).map(([group, list]) => (
              <div key={group}>
                <h3 className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-5">
                  {group}
                </h3>
                <ul className="divide-y divide-hairline">
                  {list.map((it) => (
                    <li key={it.title + (it.detail ?? '')} className="py-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                      <span className="font-serif text-[18px] leading-snug text-ink">{it.title}</span>
                      {it.detail && (
                        <span className="text-[14px] text-ash italic">{it.detail}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <section className="pt-[120px] sm:pt-[160px] pb-12 bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-8">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-7">
                Verkauf
              </p>
              <h1 className="font-serif font-light text-[44px] sm:text-[72px] md:text-[92px] leading-[1.02] text-ink tracking-tight">
                Instrumente <span className="italic text-shellac">zum Verkauf</span>.
              </h1>
              <p className="mt-9 max-w-2xl text-[17px] leading-[1.75] text-ebony/85">
                Eine kuratierte Auswahl unseres wechselnden Bestands — Violinen, Bratschen,
                Violoncelli und Streichbögen, modern oder barock montiert. Für einen
                vollständigen Überblick sowie aktuelle Preise kontaktieren Sie uns gerne direkt.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-4">
            <Reveal delay={0.1}>
              <ul className="space-y-3 text-[11px] uppercase tracking-widest2 font-mono">
                <li><a href="#violinen" className="text-ink hover:text-shellac transition-colors">→ Violinen</a></li>
                <li><a href="#violen"   className="text-ink hover:text-shellac transition-colors">→ Violen</a></li>
                <li><a href="#celli"    className="text-ink hover:text-shellac transition-colors">→ Violoncelli</a></li>
                <li><a href="#boegen"   className="text-ink hover:text-shellac transition-colors">→ Streichbögen</a></li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <Category
        anchor="violinen"
        title="Violinen."
        description="Moderne und barock montierte Geigen — vom mittelitalienischen Modell bis zur Wiener Bauweise. Auswahl wechselt regelmäßig."
        gallery={galleryViolins}
        items={violins}
        index={0}
      />

      <Category
        anchor="violen"
        title="Violen."
        description="Bratschen aus verschiedenen Schulen — Mittenwald, Wien, Neapel, Paris. Inklusive Barockbratschen aus eigener Hand nach Guersan-Vorlage."
        gallery={galleryViolas}
        items={violas}
        index={1}
      />

      <Category
        anchor="celli"
        title="Violoncelli."
        description="Pariser, deutsche und österreichische Meistercelli, dazu Instrumente unserer eigenen Werkstatt. Modern und barock montiert."
        gallery={galleryCellos}
        items={cellos}
        index={2}
      />

      <Category
        anchor="boegen"
        title="Streichbögen."
        description="Modernes und klassisch-barockes Repertoire für Violine, Bratsche und Violoncello — mit den jeweiligen Gewichten."
        gallery={[]}
        items={bows}
        index={3}
      />

      <section className="bg-ink text-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 text-center">
          <Reveal>
            <h2 className="font-serif font-light text-[34px] sm:text-[52px] leading-[1.05] tracking-tight">
              Probespiel im Atelier?
            </h2>
            <p className="mt-7 text-[15px] leading-[1.7] text-canvas/75 max-w-xl mx-auto">
              Vereinbaren Sie gerne einen Termin — wir bereiten eine Auswahl
              passender Instrumente und Bögen vor.
            </p>
            <div className="mt-11 flex flex-wrap justify-center gap-x-10 gap-y-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-3 border-b border-canvas/50 pb-1 text-[12px] uppercase tracking-widest2 hover:border-ember hover:text-ember transition-colors"
              >
                Termin vereinbaren <span>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
