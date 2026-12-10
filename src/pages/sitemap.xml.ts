import type { APIRoute } from 'astro';
import { getActiveCategories, getAvailableSimulations } from '../lib/simulations';

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() ?? 'https://letussimulation.com').replace(/\/$/, '');

  const staticPaths = [
    '/',
    '/about/',
    '/contact/',
    '/faq/',
    '/privacy-policy/',
    '/terms-and-conditions/',
    '/simulations/',
  ];

  const categoryPaths = getActiveCategories().map((cat) => `/simulations/${cat.slug}/`);
  const simPaths = getAvailableSimulations().map((sim) => `/simulations/${sim.slug}/`);

  const allUrls = [...staticPaths, ...categoryPaths, ...simPaths].map(
    (path) => `  <url>\n    <loc>${baseUrl}${path}</loc>\n  </url>`,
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
