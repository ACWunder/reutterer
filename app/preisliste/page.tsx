import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';
import { priceList } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Preisliste',
  description:
    'Preisliste für Reparaturarbeiten an Geigen, Violen und Violoncelli im Atelier Reutterer in Wien — von der Bogenbehaarung bis zur Wertbestätigung.',
};

interface Row { item: string; price: string }

function Table({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <Reveal>
      <h3 className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-5">{title}</h3>
      <table className="w-full border-t border-hairline">
        <tbody>
          {rows.map((r) => (
            <tr key={r.item} className="border-b border-hairline">
              <td className="py-4 pr-6 text-[16px] leading-snug text-ink">{r.item}</td>
              <td className="py-4 text-right font-mono text-[14px] text-ink whitespace-nowrap">{r.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Reveal>
  );
}

export default function Page() {
  return (
    <>
      <section className="pt-[120px] sm:pt-[160px] pb-12 bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-7">
              Preisliste
            </p>
            <h1 className="font-serif font-light text-[44px] sm:text-[72px] md:text-[92px] leading-[1.02] text-ink tracking-tight">
              Was die häufigsten Arbeiten kosten.
            </h1>
            <p className="mt-9 max-w-2xl text-[17px] leading-[1.75] text-ebony/85">
              Endpreise inklusive Umsatzsteuer. Für umfangreichere Restaurationen
              erstellen wir nach einer Begutachtung ein individuelles Angebot.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-canvasSoft">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-20 sm:py-28 grid md:grid-cols-2 gap-x-14 gap-y-16">
          <Table title="Geige · Viola" rows={priceList.geigeViola} />
          <Table title="Violoncello" rows={priceList.cello} />
          <div className="md:col-span-2">
            <Table title="Expertise & Bescheinigungen" rows={priceList.allgemein} />
          </div>
        </div>
      </section>

      <section className="bg-ink text-canvas">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 text-center">
          <Reveal>
            <h2 className="font-serif font-light text-[30px] sm:text-[44px] leading-[1.1] tracking-tight">
              Größere Arbeit geplant?
            </h2>
            <p className="mt-7 text-[15px] leading-[1.7] text-canvas/75 max-w-xl mx-auto">
              Schicken Sie uns Fotos Ihres Instruments per E-Mail — dann melden wir uns mit
              einer ersten Einschätzung und vereinbaren ggf. eine Begutachtung im Atelier.
            </p>
            <div className="mt-11 flex flex-wrap justify-center gap-x-10 gap-y-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-3 border-b border-canvas/50 pb-1 text-[12px] uppercase tracking-widest2 hover:border-ember hover:text-ember transition-colors"
              >
                Kontakt aufnehmen <span>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
