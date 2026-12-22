import type { APIRoute } from 'astro';
import { getActiveCategories, getIndexableSimulations } from '../lib/simulations';
import { LANGUAGES, localizePath } from '../i18n/languages';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() ?? 'https://letussimulation.com').replace(/\/$/, '');
  const buildDate = new Date().toISOString().split('T')[0];

  const coreEntries = [
    { path: '/', lastmod: buildDate, priority: '1.0' },
    { path: '/simulations/', lastmod: buildDate, priority: '0.9' },
  ];

  const categoryEntries = getActiveCategories().map((cat) => ({
    path: `/simulations/${cat.slug}/`,
    lastmod: buildDate,
    priority: '0.8',
  }));

  const simEntries = getIndexableSimulations().map((sim) => ({
    path: `/simulations/${sim.slug}/`,
    lastmod: sim.lastModified ?? buildDate,
    priority: '0.8',
  }));

  const infoEntries = [
    '/about/',
    '/contact/',
    '/faq/',
    '/privacy-policy/',
    '/terms-and-conditions/',
  ].map((path) => ({ path, lastmod: buildDate, priority: '0.5' }));

  const seen = new Set<string>();
  const baseEntries = [
    ...coreEntries,
    ...categoryEntries,
    ...simEntries,
    ...infoEntries,
  ].filter((entry) => {
    if (!entry.path.startsWith('/') || entry.path.includes('?') || seen.has(entry.path)) {
      return false;
    }
    seen.add(entry.path);
    return true;
  });

  const urlBlocks: string[] = [];
  for (const l of LANGUAGES) {
    for (const entry of baseEntries) {
      const loc = escapeXml(`${baseUrl}${localizePath(entry.path, l.code)}`);
      urlBlocks.push(
        `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>\n    <priority>${entry.priority}</priority>\n  </url>`,
      );
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlBlocks.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
