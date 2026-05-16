# Geigenbau Reutterer — Mockup

Next.js 14 / TypeScript / Tailwind / Framer Motion. Neugestaltete Mockup-Site für das Geigenbauatelier Gerlinde Reutterer, 1060 Wien.

## Entwicklung

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # Produktions-Build
```

## Struktur

- `app/` — Routen (App Router): Start, Über uns, Neubau, Reparatur, Handel, Instrumente, Barock, Werkstatt, Preisliste, Kontakt, Impressum, Datenschutz
- `components/` — Header, Footer, Hero, ScrollSketch (animierte Violinen-Strichzeichnung), Reveal, SectionLabel
- `lib/site.ts` — Atelier-Stammdaten, Hero-Copy, Werdegang, Referenzen, FAQ, Preisliste
- `lib/instruments.ts` — Modellauswahl Neubau, Verkaufslistings und Galerien
- `public/atelier/`, `public/modelle/`, `public/instrumente/` — Bilder

## Deployment

Auf Vercel:
- Framework Preset: **Next.js**
- Root Directory: **leer oder `./`** (das Repo ist die App)
