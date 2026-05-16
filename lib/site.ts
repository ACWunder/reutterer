// Quelle der Wahrheit für alle statischen Inhalte.
// Faktische Daten — Adresse, Telefon, E-Mail, Werdegang, Referenzen — sind
// 1:1 aus reutterer.at übernommen. Marketing-Texte sind neu geschrieben.

export const site = {
  name: 'Geigenbauatelier Gerlinde Reutterer',
  legal: 'Geigenbau Gerlinde Reutterer',
  shortName: 'Reutterer',
  tagline: 'Streichinstrumente aus Wien.',
  description:
    'Geigenbauatelier in Wien — Neubau von Violinen, Bratschen und Violoncelli, Restaurationen, Handel mit alten Meisterinstrumenten, Bau und Rückbau barocker Streichinstrumente. Werkstatt im Werkstättenhof Mollardgasse, 1060 Wien. Geigenbaumeisterin Gerlinde Reutterer.',

  address: {
    street: 'Mollardgasse 85A/104',
    zip: '1060',
    city: 'Wien',
    country: 'AT',
    region: 'Mariahilf',
    note: 'Geschäftszeit nach Vereinbarung',
  },

  phones: [
    { label: 'Atelier', number: '+43 1 5964 984', href: '+4315964984' },
  ],

  email: 'geigenbau@reutterer.at',
  emailPrivacy: 'office@reutterer.at',

  registry: {
    note: 'Mitglied der Wirtschaftskammer Wien, Fachgruppe der Musikinstrumentenerzeuger.',
    chamberLink:
      'https://firmen.wko.at/Web/DetailsInfos.aspx?FirmaID=67d6f754-7593-4d90-9fab-a43b50a57adf',
  },

  hero: {
    eyebrow: 'Geigenbau in Wien · seit 1993',
    headlineLead: 'Streichinstrumente,',
    headlineEm: 'die antworten',
    headlineTail: 'wollen.',
    sub:
      'Neubau, Restauration und Handel — für Musikerinnen und Musiker, die ein Instrument suchen, das ihnen über Jahre antwortet. Werkstatt im Werkstättenhof Mollardgasse, gegründet 1993 von Geigenbaumeisterin Gerlinde Reutterer.',
  },

  principal: {
    name: 'Gerlinde Reutterer',
    role: 'Geigenbaumeisterin',
    portrait: '/atelier/gerlinde.png',
    biography: [
      'Aufgewachsen in der Werkstatt ihres Vaters Dietrich Reutterer, der den Beruf schon vor ihr in Mittenwald gelernt hatte. Was die Mehrzahl der Geigenbauerinnen und Geigenbauer nur als Lehrbuchwissen kennt, ist hier mit dem Aufwachsen mitgewachsen.',
      'Drei Jahre Geigenbauschule Mittenwald, ein Jahr in Cremona bei Greg T. Alf und in Boston bei der Streichinstrumenten-Akustikerin Carleen Hutchins, fünf Jahre als Restauratorin in Amsterdam bei Andreas Post — und 1991 die Meisterprüfung in Innsbruck.',
      'Seit 1993 eigene Werkstatt in Wien. Heute betreut sie Musiker:innen aus den großen Wiener Klangkörpern, baut zwei bis drei neue Instrumente im Jahr und kümmert sich um den Bestand alter Meisterinstrumente.',
    ],
  },

  // Werdegang als Timeline. Eckdaten 1:1 von reutterer.at /ueberuns.
  timeline: [
    { year: '1980 – 1983', title: 'Geigenbauschule Mittenwald', body: 'Drei Jahre Grundausbildung in der ältesten deutschsprachigen Geigenbauschule, nach einer kurzen Mitarbeit in der Werkstatt des Vaters Dietrich Reutterer in Hallein.' },
    { year: '1983 – 1984', title: 'Cremona und Boston', body: 'Studienaufenthalte bei Greg T. Alf in Cremona und bei der amerikanischen Streichinstrumenten-Forscherin Carleen M. Hutchins in Boston.' },
    { year: '1985 – 1990', title: 'Amsterdam', body: 'Fünf Jahre Assistenz als Restauratorin in der Werkstatt von Andreas Post — Spezialisierung auf alte Meisterinstrumente und barocke Bauweise.' },
    { year: '1991', title: 'Meisterprüfung', body: 'Ablegen der Geigenbaumeisterprüfung in Innsbruck.' },
    { year: '1993', title: 'Eröffnung der eigenen Werkstatt in Wien', body: 'Bezug des Ateliers im Werkstättenhof Mollardgasse, 1060 Wien — am gleichen Standort bis heute.' },
  ],

  // Atelier-Beschreibung — kurze sachliche Sätze, eigene Worte.
  atelier: {
    headline: 'Werkstättenhof Mollardgasse',
    paragraphs: [
      'Das Atelier liegt im 6. Wiener Gemeindebezirk, direkt an der Wienzeile. Der Werkstättenhof wurde 1908 im Auftrag des Kaiser-Franz-Josef-Jubiläumsfonds vom Architekten Josef Richter errichtet, ausdrücklich zur Förderung von Handwerk und Gewerbe.',
      'Seit 1993 steht hier die Werkbank von Gerlinde Reutterer. An der Decke hängen die Instrumente, die in Arbeit sind. Die großen Sprossenfenster gehen Richtung Hof — das gleichmäßige Nordlicht ist für die Beurteilung von Lack und Oberflächen das, was es immer war.',
    ],
  },

  // Referenz-Institutionen — wortwörtlich übernommen.
  references: [
    'Capella Leopoldina, Wien',
    'Concentus Musicus, Wien',
    'Esterházy Privatstiftung',
    'MUK – Musik und Kunst Privatuniversität der Stadt Wien',
    'Kroatisches Nationaltheater, Zagreb',
    'l’orfeo Barockorchester, Linz',
    'mdw – Universität für Musik und darstellende Kunst Wien',
    'Niederösterreichisches Tonkünstler-Orchester',
    'Technisches Museum Wien',
    'RSO – Radio-Symphonieorchester Wien',
    'Volksoper Wien',
    'Jüdisches Museum Wien',
    'Salzburg Museum',
    'Wiener Symphoniker',
  ],
};

// Service-Kacheln auf der Startseite — eigene Worte, kein Original-Marketing.
export const serviceTeasers = [
  {
    slug: 'neubau',
    title: 'Neubau',
    teaser:
      'Zwei bis drei neue Streichinstrumente entstehen pro Jahr in reiner Handarbeit — Violinen, Violen und Violoncelli nach Vorlagen alter italienischer Meister, jedes als Einzelstück.',
  },
  {
    slug: 'reparatur',
    title: 'Reparatur & Restoration',
    teaser:
      'Vom Bezugswechsel und der Neueinstellung von Steg und Stimmstock bis zur mehrmonatigen Restauration alter Meisterinstrumente: alle Arbeiten laufen im Haus.',
  },
  {
    slug: 'handel',
    title: 'Handel & Expertise',
    teaser:
      'Vermittlung alter Meisterinstrumente und -bögen mit persönlicher Beratung, mündliche Begutachtung, Wertbestätigung und Echtheits­zertifikate.',
  },
  {
    slug: 'instrumente',
    title: 'Instrumente zum Verkauf',
    teaser:
      'Aktueller Bestand an Violinen, Bratschen, Violoncelli und Streichbögen — moderne und barock montierte Instrumente, kuratiert ausgewählt.',
  },
  {
    slug: 'barock',
    title: 'Barockinstrumente',
    teaser:
      'Neubau barocker Streichinstrumente und behutsamer Rückbau alter Meisterinstrumente in ihre ursprüngliche Bauweise, für die historische Aufführungspraxis.',
  },
  {
    slug: 'ueber-uns',
    title: 'Über uns',
    teaser:
      'Gerlinde Reutterer, Geigenbaumeisterin — ausgebildet in Mittenwald, Cremona, Boston und Amsterdam, mit eigener Wiener Werkstatt seit 1993.',
  },
];

// FAQ — eigene Worte, Inhalte angelehnt an Reparatur- und Handelsangaben.
export const faqs = [
  {
    q: 'Wie lange dauert es vom Auftrag bis zum fertigen neuen Instrument?',
    a: 'Mehrere Monate — ein Meisterinstrument entsteht in reiner Handarbeit. Pro Jahr stellen wir zwei bis drei neue Streichinstrumente fertig, jedes ist ein Einzelstück mit eigenem Klang und individueller Ausführung. Termin und Modell besprechen wir vor Beginn ausführlich.',
  },
  {
    q: 'Was kostet eine Bogenbehaarung?',
    a: 'Geigen- und Bratschenbögen kosten € 105,–, Cellobögen € 115,–. Nach Terminvereinbarung sind beide meist innerhalb eines Tages erledigt. Eine ausführliche Preisliste findet sich auf der entsprechenden Seite.',
  },
  {
    q: 'Begutachten Sie auch Instrumente, die nicht von Ihnen verkauft wurden?',
    a: 'Ja. Vor einer mündlichen Auskunft bitten wir um Zusendung von Fotos per E-Mail — wir antworten dann, ob sich eine Begutachtung lohnt. Für die anschließende Sichtung berechnen wir € 60,– pro angefangener halber Stunde.',
  },
  {
    q: 'Bauen Sie auch Barockinstrumente oder nur moderne?',
    a: 'Beides. Wir bauen barocke Violinen, Violen und Violoncelli neu und passen alte Meisterinstrumente auf Wunsch in ihre ursprüngliche barocke oder klassische Bauweise zurück — meist im Rahmen einer ohnehin nötigen Reparatur.',
  },
  {
    q: 'Stellen Sie Wertbestätigungen für die Versicherung aus?',
    a: 'Ja. Wir erstellen Wertbestätigungen, die Wert und Erhaltungszustand des Instruments oder Bogens beschreiben, und können sie nach einigen Jahren unkompliziert aktualisieren. Für Instrumente, die durch uns verkauft wurden, ist das kostenlos.',
  },
];

// Preisliste — Zahlen 1:1 aus dem Original (öffentliche Geschäftsdaten).
export const priceList = {
  geigeViola: [
    { item: 'Bogenbehaarung', price: '€ 105,–' },
    { item: 'Daumenleder', price: '€ 40,–' },
    { item: 'Neuer Steg „Standard"', price: '€ 140,–' },
    { item: 'Neuer Steg „DeLuxe"', price: '€ 220,–' },
    { item: 'Neuer Stimmstock', price: '€ 110,–' },
    { item: 'Wirbel einpassen (Stk., zzgl. Material)', price: '€ 40,–' },
    { item: 'Griffbrett abrichten (im Service)', price: '€ 90,–' },
    { item: 'Griffbrett abrichten', price: '€ 120,–' },
    { item: 'Lack reinigen und Politur', price: '€ 80,–' },
    { item: 'Griffbrett + Obersattel neu', price: '€ 530,–' },
  ],
  cello: [
    { item: 'Bogenbehaarung', price: '€ 115,–' },
    { item: 'Daumenleder', price: '€ 40,–' },
    { item: 'Neuer Steg „Standard"', price: '€ 350,–' },
    { item: 'Neuer Steg „DeLuxe"', price: '€ 420,–' },
    { item: 'Neuer Stimmstock', price: '€ 180,–' },
    { item: 'Wirbel einpassen (Stk., zzgl. Material)', price: '€ 60,–' },
    { item: 'Griffbrett abrichten (im Service)', price: '€ 240,–' },
    { item: 'Griffbrett abrichten', price: '€ 280,–' },
    { item: 'Lack reinigen und Politur', price: '€ 180,–' },
    { item: 'Griffbrett + Obersattel neu', price: '€ 750,–' },
  ],
  allgemein: [
    { item: 'Wertbestätigung', price: '0,5 % vom Wert (mind. € 160,–)' },
    { item: 'Zertifikat (inkl. Fotos)', price: '2 % vom Wert (mind. € 400,–)' },
    { item: 'CITES-Bescheinigung', price: '€ 180,–' },
  ],
};
