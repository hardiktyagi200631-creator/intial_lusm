import type { APIRoute } from 'astro';
import { getActiveCategories, getIndexableSimulations } from '../lib/simulations';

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
  const allEntries = [
    ...staticPaths.map((path) => ({ path, lastmod: buildDate })),
    ...categoryEntries,
    ...simEntries,
  ].filter((entry) => {
    if (seen.has(entry.path)) return false;
    seen.add(entry.path);
    return true;
  });

  const allUrls = allEntries.map(
    (entry) =>
      `  <url>\n    <loc>${baseUrl}${entry.path}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n  </url>`,
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
