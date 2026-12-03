import type { APIRoute } from 'astro';
import { LOCALES, LOCALE_META, homePath } from '@/i18n/utils';

/** Sitemap con las dos versiones de la página enlazadas entre sí (hreflang). */
export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const alternates = LOCALES.map(
    (locale) => `    <xhtml:link rel="alternate" hreflang="${LOCALE_META[locale].htmlLang}" href="${url(homePath(locale))}"/>`,
  ).join('\n');
  const entries = LOCALES.map(
    (locale) => `  <url>
    <loc>${url(homePath(locale))}</loc>
${alternates}
    <changefreq>monthly</changefreq>
  </url>`,
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
