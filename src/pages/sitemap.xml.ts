import type { APIRoute } from 'astro';
import { getActiveCategories, getIndexableSimulations } from '../lib/simulations';
import { LANGUAGES, localizePath } from '../i18n/languages';

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() ?? 'https://letussimulation.com').replace(/\/$/, '');
  const buildDate = new Date().toISOString().split('T')[0];

  const staticPaths = [
    '/',
    '/about/',
    '/contact/',
    '/faq/',
    '/privacy-policy/',
    '/terms-and-conditions/',
    '/simulations/',
  ];

  const categoryEntries = getActiveCategories().map((cat) => ({
    path: `/simulations/${cat.slug}/`,
    lastmod: buildDate,
  }));

  const simEntries = getIndexableSimulations().map((sim) => ({
    path: `/simulations/${sim.slug}/`,
    lastmod: sim.lastModified ?? buildDate,
  }));

  const seen = new Set<string>();
  const baseEntries = [
    ...staticPaths.map((path) => ({ path, lastmod: buildDate })),
    ...categoryEntries,
    ...simEntries,
  ].filter((entry) => {
    if (seen.has(entry.path)) return false;
    seen.add(entry.path);
    return true;
  });

  const urlBlocks: string[] = [];
  for (const entry of baseEntries) {
    const alternates = LANGUAGES.map(
      (l) =>
        `    <xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${baseUrl}${localizePath(entry.path, l.code)}" />`,
    );
    alternates.push(
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${localizePath(entry.path, 'en')}" />`,
    );
    const altXml = alternates.join('\n');

    for (const l of LANGUAGES) {
      const loc = `${baseUrl}${localizePath(entry.path, l.code)}`;
      urlBlocks.push(
        `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n${altXml}\n  </url>`,
      );
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlBlocks.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
