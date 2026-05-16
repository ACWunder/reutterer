// Bestand an Modellen (Neubau-Vorlagen) und aktuelles Verkaufsangebot.
// Fakten und Modellbezeichnungen stammen aus reutterer.at, Beschreibungen
// sind sachlich neu formuliert.

export type ModelKind = 'violine' | 'viola' | 'cello';

export interface Model {
  slug: string;
  kind: ModelKind;
  title: string;
  source: string;
  available: string;
  body: string;
  image: string;
}

export const models: Model[] = [
  {
    slug: 'gofriller',
    kind: 'violine',
    title: 'Modell Gofriller',
    source: 'Vorlage: Matteo Gofriller, Venedig um 1700',
    available: 'verfügbar nach Absprache',
    body:
      'Venezianisches Modell mit voller Mitte und tragfähigem Bassbereich — eine Vorlage, die in unserer Werkstatt regelmäßig gebaut wird, weil sie kammermusikalisch genauso trägt wie im Orchester.',
    image: '/modelle/violine-gofriller.png',
  },
  {
    slug: 'guarneri-kreisler',
    kind: 'violine',
    title: 'Modell Guarneri del Gesù „Kreisler"',
    source: 'Vorlage: Josef Guarneri del Gesù, Cremona 1733',
    available: 'derzeit nicht verfügbar',
    body:
      'Nachbau der „Kreisler"-Guarneri, die Fritz Kreisler über Jahrzehnte als sein primäres Konzertinstrument spielte — fokussierter Klang mit dunklerer Färbung.',
    image: '/modelle/violine-guarneri-kreisler.png',
  },
  {
    slug: 'guarneri-degville',
    kind: 'violine',
    title: 'Modell Guarneri del Gesù „D’Egville"',
    source: 'Vorlage: del Gesù, Cremona 1735, gespielt von Yehudi Menuhin',
    available: 'derzeit nicht verfügbar',
    body:
      'Nach der „D’Egville"-Guarneri von 1735 — kräftiger Korpus mit breiter Verteilung im Tutti und einer Klarheit in den oberen Lagen, die Menuhin geschätzt hat.',
    image: '/modelle/violine-guarneri-degville.png',
  },
  {
    slug: 'testore',
    kind: 'violine',
    title: 'Modell Testore',
    source: 'Vorlage: Carlo Giuseppe Testore, Mailand',
    available: 'derzeit nicht verfügbar',
    body:
      'Mailänder Vorlage — etwas weniger gewölbt als die venezianischen Modelle, mit einem unmittelbaren Ansprache­verhalten in der mittleren Lage.',
    image: '/modelle/violine-testore.png',
  },
  {
    slug: 'gagliano',
    kind: 'violine',
    title: 'Modell Gagliano',
    source: 'Vorlage: Nicolò Gagliano, Neapel',
    available: 'verfügbar — derzeit klassisch montiert',
    body:
      'Neapolitanisches Modell, das sich besonders gut für klassische oder barocke Montierung eignet. Häufige Wahl für Musiker:innen, die zwischen historischer und moderner Aufführungspraxis pendeln.',
    image: '/modelle/violine-gagliano.png',
  },
  {
    slug: 'guersan',
    kind: 'viola',
    title: 'Violamodell Guersan',
    source: 'Vorlage: Ludovicus Guersan, Paris 1770',
    available: 'verfügbar nach Absprache',
    body:
      'Ein kleines altfranzösisches Bratschenmodell — passt für moderne ebenso wie für barocke Montierung. Wir wählen es oft für Spieler:innen, die ein griffiges, nicht zu großes Instrument suchen.',
    image: '/modelle/viola-guersan.png',
  },
  {
    slug: 'stradivari-davidov',
    kind: 'cello',
    title: 'Cellomodell Stradivari „Davidov"',
    source: 'Vorlage: Antonio Stradivari, Cremona 1712 — das „Davidov"-Cello',
    available: 'verfügbar nach Absprache',
    body:
      'Stradivari-Vorlage in voller Größe, nach dem berühmten „Davidov"-Cello — getragen, präsent, mit dem klassischen, weit reichenden Stradivari-Ton.',
    image: '/modelle/cello-stradivari-davidov.png',
  },
  {
    slug: 'venet-barock',
    kind: 'cello',
    title: 'Cellomodell „Venetianisches Barockcello"',
    source: 'Vorlage: venezianisches Modell um 1700, in 7/8-Größe',
    available: 'verfügbar nach Absprache',
    body:
      'Barockcello nach venezianischer Vorlage — etwas kleiner gehalten in 7/8, ideal für Continuo und kammermusikalische Besetzungen mit historischer Aufführungspraxis.',
    image: '/modelle/cello-venet-barock.png',
  },
  {
    slug: 'stoss',
    kind: 'cello',
    title: 'Cellomodell Martin Stoss',
    source: 'Vorlage: Martin Stoss, Wien 1833',
    available: 'verfügbar nach Absprache',
    body:
      'Wiener Vorlage von Martin Stoss, einem der wichtigsten Wiener Geigenbauer des 19. Jahrhunderts — etwas straffer in der Wölbung, mit dem für Wien typischen kräftig-klaren Ton.',
    image: '/modelle/cello-stoss.png',
  },
];

export interface SaleItem {
  title: string;
  detail?: string;
  group: string;
}

export const violins: SaleItem[] = [
  { group: 'Moderne Geigen', title: 'Anton Stefan Posch', detail: 'Wien um 1730' },
  { group: 'Moderne Geigen', title: 'A. P. Thoren', detail: 'Karlstad 1911' },
  { group: 'Moderne Geigen', title: 'Jacques Boquay', detail: 'Paris um 1700' },
  { group: 'Barockgeigen',   title: 'Edward Dickinson', detail: 'London um 1770' },
];

export const violas: SaleItem[] = [
  { group: 'Bratschen', title: 'Viola Mittenwald', detail: 'ca. 1790' },
  { group: 'Bratschen', title: 'Gerlinde Reutterer · Barockbratsche', detail: 'nach L. Guersan, Paris 1770 · Korpus 39,4 cm' },
  { group: 'Bratschen', title: 'Viola Jens Norskov', detail: 'Neapel' },
  { group: 'Bratschen', title: 'Viola ungarisch', detail: 'um 1850 · Korpus 40,5 cm' },
];

export const cellos: SaleItem[] = [
  { group: 'Violoncelli', title: 'Charles Adolphe & Charles Nicolas Gand', detail: 'Gand Frères, Paris 1865' },
  { group: 'Violoncelli', title: 'Léon Bernardel', detail: 'Paris 1920' },
  { group: 'Violoncelli', title: 'Dietrich Reutterer', detail: 'Hallein 1984' },
  { group: 'Violoncelli', title: 'Louis Guersan', detail: 'Paris 1761 · barock montiert' },
  { group: 'Violoncelli', title: 'Franz Schonger', detail: 'Erfurt um 1780' },
];

export const bows: SaleItem[] = [
  { group: 'Violinbögen modern', title: 'Paul Weidhaas', detail: '60,4 g' },
  { group: 'Violinbögen modern', title: 'H. R. Pfretzschner', detail: '58,8 g' },
  { group: 'Violinbögen modern', title: 'Gerhard Penzel · exquisit', detail: '61,8 g' },
  { group: 'Violinbögen modern', title: 'Eugène Cuniot-Eury', detail: '58,8 g' },
  { group: 'Violinbögen klassisch / barock', title: 'Bernhard Ritschard, Lübeck · klassisch', detail: '46,3 g' },
  { group: 'Violinbögen klassisch / barock', title: 'Französische Schule, ungestempelt · klassisch', detail: '48,6 g' },
  { group: 'Violinbögen klassisch / barock', title: 'Pecatte-Schule mit Letter v. Pierre Guillaume · klassisch', detail: '61,0 g' },
  { group: 'Violinbögen klassisch / barock', title: 'Rüdiger Pfau · barock', detail: '56,2 g' },
  { group: 'Violinbögen klassisch / barock', title: 'Rüdiger Pfau · frühbarock', detail: '50,6 g' },
  { group: 'Bratschenbögen modern', title: 'Andreas Grütter, Amsterdam', detail: '71,4 g' },
  { group: 'Bratschenbögen modern', title: 'W. E. Hill & Sons, London', detail: '68,8 g' },
  { group: 'Bratschenbögen klassisch / barock', title: 'Französische Schule, ungestempelt · klassisch', detail: '71,0 g' },
  { group: 'Bratschenbögen klassisch / barock', title: 'Bernhard Ritschard · Steckfrosch / frühbarock', detail: '48,8 g' },
  { group: 'Cellobögen', title: 'Roland G. Penzel · modern', detail: '80,4 g' },
  { group: 'Cellobögen', title: 'Hermann R. Pfretzschner' },
  { group: 'Cellobögen', title: 'Andreas Grütter, Amsterdam · klassisch', detail: '71,5 g' },
  { group: 'Cellobögen', title: 'Rüdiger Pfau · barock' },
];

// Galerien — Bilder, die wir den jeweiligen Kategorien zeigen.
export const galleryViolins  = [
  { src: '/instrumente/violine-posch-1.png', alt: 'Violine Anton Stefan Posch, Wien um 1730 — Wirbel und Schnecke' },
  { src: '/instrumente/violine-posch-2.png', alt: 'Violine Anton Stefan Posch — Decke und Boden' },
  { src: '/instrumente/violine-3.png',       alt: 'Violine aus dem aktuellen Verkaufsbestand — Decke' },
  { src: '/instrumente/violine-4.png',       alt: 'Violine aus dem aktuellen Verkaufsbestand — Schnecke' },
];

export const galleryViolas = [
  { src: '/instrumente/viola-mittenwald.png', alt: 'Viola Mittenwald, ca. 1790' },
  { src: '/modelle/viola-guersan.png',        alt: 'Barockbratsche nach Ludovicus Guersan, Paris 1770' },
  { src: '/instrumente/viola-leidolff.png',   alt: 'Viola Josef Ferdinand Leidolff, Wien 1754' },
];

export const galleryCellos = [
  { src: '/instrumente/cello-gand-1.png',    alt: 'Violoncello Gand Frères, Paris 1865 — Decke' },
  { src: '/instrumente/cello-gand-2.png',    alt: 'Violoncello Gand Frères, Paris 1865 — Boden' },
  { src: '/instrumente/cello-gand-3.png',    alt: 'Violoncello Gand Frères — Detail' },
  { src: '/instrumente/cello-reutterer-1.png', alt: 'Violoncello Dietrich Reutterer, Hallein 1984 — Decke' },
  { src: '/instrumente/cello-reutterer-2.png', alt: 'Violoncello Dietrich Reutterer — Detailaufnahme' },
  { src: '/instrumente/cello-bernardel.png', alt: 'Violoncello Léon Bernardel, Paris 1920' },
];
