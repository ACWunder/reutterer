import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.reutterer.at';
  const now = new Date();
  return [
    { url: `${base}/`,            lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/ueber-uns`,   lastModified: now, changeFrequency: 'yearly',  priority: 0.85 },
    { url: `${base}/neubau`,      lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/reparatur`,   lastModified: now, changeFrequency: 'yearly',  priority: 0.85 },
    { url: `${base}/handel`,      lastModified: now, changeFrequency: 'yearly',  priority: 0.85 },
    { url: `${base}/instrumente`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/barock`,      lastModified: now, changeFrequency: 'yearly',  priority: 0.8 },
    { url: `${base}/werkstatt`,   lastModified: now, changeFrequency: 'yearly',  priority: 0.7 },
    { url: `${base}/preisliste`,  lastModified: now, changeFrequency: 'yearly',  priority: 0.7 },
    { url: `${base}/kontakt`,     lastModified: now, changeFrequency: 'yearly',  priority: 0.8 },
    { url: `${base}/impressum`,   lastModified: now, changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${base}/datenschutz`, lastModified: now, changeFrequency: 'yearly',  priority: 0.3 },
  ];
}
