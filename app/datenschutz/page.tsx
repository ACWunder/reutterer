import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Datenschutz' };

export default function Datenschutz() {
  return (
    <section className="pt-36 sm:pt-48 pb-32 bg-canvas">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8 space-y-10">
        <h1 className="font-serif font-light text-[44px] sm:text-[60px] leading-tight text-ink tracking-tight">
          Datenschutz
        </h1>
        <div className="space-y-7 text-[16px] leading-[1.75] text-ebony/85">
          <p>
            Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir
            verarbeiten Ihre Daten ausschließlich auf Grundlage der gesetzlichen
            Bestimmungen (DSGVO, DSG, TKG 2003). Die folgenden Hinweise informieren
            über die wichtigsten Aspekte der Datenverarbeitung im Rahmen dieser Website.
          </p>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-ash mb-2">Website</p>
            <p>
              Unsere Website verzichtet auf den Einsatz von Cookies; es werden keine
              Nutzerdaten erhoben oder gespeichert.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-ash mb-2">Kontakt mit uns</p>
            <p>
              Wenn Sie per E-Mail oder über das Kontaktformular Kontakt mit uns aufnehmen,
              werden Ihre angegebenen Daten zwecks Bearbeitung der Anfrage und für den Fall
              von Anschlussfragen sechs Monate bei uns gespeichert. Diese Daten geben wir
              nicht ohne Ihre Einwilligung weiter.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-ash mb-2">Ihre Rechte</p>
            <p>
              Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung, Löschung,
              Einschränkung, Datenübertragbarkeit, Widerruf und Widerspruch zu. Wenn Sie
              glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt
              oder Ihre datenschutzrechtlichen Ansprüche sonst in einer Weise verletzt
              worden sind, können Sie sich direkt an uns wenden:{' '}
              <a href={`mailto:${site.emailPrivacy}`} className="underline hover:text-shellac">
                {site.emailPrivacy}
              </a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
