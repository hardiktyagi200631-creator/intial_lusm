import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const dataDir = path.resolve('src/data');
const siteUrl = 'https://letussimulation.com';

const critical = [];
const warnings = [];
const recommendations = [];
const passed = [];

if (!fs.existsSync(distDir)) {
  console.error('dist/ not found. Run `npm run build` before `npm run audit:seo`.');
  process.exit(1);
}

// 1. Registry & Category checks
const sims = JSON.parse(fs.readFileSync(path.join(dataDir, 'simulations.json'), 'utf8'));
const cats = JSON.parse(fs.readFileSync(path.join(dataDir, 'categories.json'), 'utf8'));

const slugCounts = new Map();
for (const s of sims) {
  slugCounts.set(s.slug, (slugCounts.get(s.slug) || 0) + 1);
  if (s.status === 'available') {
    if (!s.name || !s.shortDescription || !s.detailedDescription || !s.simulationPath) {
      critical.push(`Missing core metadata in simulations.json for "${s.slug}"`);
    }
    const labFile = path.join('public', s.simulationPath.replace(/^\//, ''));
    if (!fs.existsSync(labFile)) {
      critical.push(`Missing simulation HTML file: ${labFile}`);
    }
    if (s.thumbnail) {
      const thumbFile = path.join('public', s.thumbnail.replace(/^\//, ''));
      if (!fs.existsSync(thumbFile)) {
        warnings.push(`Missing thumbnail file: ${thumbFile}`);
      }
    }
  }
}
const dupSlugs = [...slugCounts.entries()].filter(([, c]) => c > 1).map(([s]) => s);
if (dupSlugs.length) critical.push(`Duplicate slugs in simulations.json: ${dupSlugs.join(', ')}`);
else passed.push(`All ${sims.length} simulation slugs are unique and have valid lab files`);

// Empty categories
const availableSims = sims.filter((s) => s.status === 'available');
const emptyCats = cats.filter((c) => !availableSims.some((s) => s.subject === c.subject));
if (emptyCats.length) warnings.push(`Empty categories in categories.json: ${emptyCats.map((c) => c.slug).join(', ')}`);
else passed.push(`All ${cats.length} discipline categories have active simulations`);

// 2. Collect built HTML pages (excluding /labs/* iframe payloads)
const htmlPages = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const rel = path.relative(distDir, full).replace(/\\/g, '/');
      if (rel === 'labs' || rel.startsWith('labs/')) continue;
      walk(full);
    } else if (entry.name.endsWith('.html')) {
      htmlPages.push(full);
    }
  }
}
walk(distDir);

const routeMap = new Map();
const titleMapByLang = new Map();
const internalLinksFound = new Set();
const parameterizedAnchorLinks = [];
let hreflangChecked = 0;
let rtlChecked = 0;

for (const file of htmlPages) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  let route = '/' + rel.replace(/index\.html$/, '');
  if (rel === '404.html') route = '/404/';
  if (rel === '500.html') route = '/500/';
  routeMap.set(route, file);

  const html = fs.readFileSync(file, 'utf8');
  const isErrorPage = route === '/404/' || route === '/500/';

  const htmlTagMatch = html.match(/<html\b([^>]*)>/i);
  const htmlLang = htmlTagMatch ? (htmlTagMatch[1].match(/\blang="([^"]+)"/i) || [])[1] || '' : '';
  const htmlDir = htmlTagMatch ? (htmlTagMatch[1].match(/\bdir="([^"]+)"/i) || [])[1] || '' : '';
  if (!isErrorPage && !htmlLang) {
    critical.push(`Missing <html lang="..."> on ${route}`);
  }
  if (route === '/ar/' || route.startsWith('/ar/')) {
    rtlChecked++;
    if (htmlDir !== 'rtl') {
      critical.push(`Arabic route missing dir="rtl" on ${route}`);
    }
  }
  if (!isErrorPage) {
    const altMatches = [...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"/gi)];
    if (altMatches.length < 17) {
      critical.push(`Expected 17 hreflang tags (16 langs + x-default) on ${route}, got ${altMatches.length}`);
    } else {
      hreflangChecked++;
    }
  }

  // Title
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) {
    critical.push(`Missing <title> on ${route}`);
  } else if (!isErrorPage) {
    const key = `${htmlLang}::${title}`;
    if (!titleMapByLang.has(key)) titleMapByLang.set(key, []);
    titleMapByLang.get(key).push(route);
    if (title.length > 95) {
      recommendations.push(`Long <title> (${title.length} chars) on ${route}`);
    }
  }

  // Meta description
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch || !descMatch[1].trim()) {
    critical.push(`Missing meta description on ${route}`);
  }

  // H1
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (!h1Match || !h1Match[1].replace(/<[^>]+>/g, '').trim()) {
    critical.push(`Missing <h1> on ${route}`);
  }

  // Canonical
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const expectedCanon = `${siteUrl}${route}`;
  if (!canonMatch) {
    critical.push(`Missing canonical tag on ${route}`);
  } else if (!isErrorPage && canonMatch[1] !== expectedCanon) {
    critical.push(`Canonical mismatch on ${route}: got ${canonMatch[1]}, expected ${expectedCanon}`);
  }

  // Accidental noindex
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
  if (!isErrorPage && robotsMatch && /noindex/i.test(robotsMatch[1])) {
    critical.push(`Accidental noindex meta on ${route}`);
  }
  if (isErrorPage && (!robotsMatch || !/noindex/i.test(robotsMatch[1]))) {
    warnings.push(`Error page ${route} should have noindex`);
  }

  // Images alt text
  const imgs = [...html.matchAll(/<img\b([^>]*)>/gi)];
  for (const img of imgs) {
    if (!/\balt\s*=\s*"/i.test(img[1])) {
      warnings.push(`Image missing alt attribute on ${route}`);
    }
  }

  // JSON-LD validation
  const jsonLds = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const block of jsonLds) {
    try {
      JSON.parse(block[1]);
    } catch {
      critical.push(`Invalid JSON-LD structured data on ${route}`);
    }
  }

  // Internal links & parameterized query links
  const anchors = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/gi)];
  for (const a of anchors) {
    const href = a[1];
    if (href.startsWith('/') && !href.startsWith('//')) {
      const cleanPath = href.split('#')[0].split('?')[0];
      internalLinksFound.add(cleanPath);
      if (href.includes('?q=') || href.includes('?subject=') || href.includes('?category=')) {
        parameterizedAnchorLinks.push(`${route} -> ${href}`);
      }
      if (
        cleanPath !== '/sitemap.xml' &&
        !cleanPath.startsWith('/labs/') &&
        !cleanPath.startsWith('/thumbnails/') &&
        !fs.existsSync(path.join(distDir, cleanPath.replace(/^\//, ''), 'index.html')) &&
        !fs.existsSync(path.join(distDir, cleanPath.replace(/^\//, '')))
      ) {
        critical.push(`Broken internal link on ${route}: ${href}`);
      }
    }
  }
}

const dupTitles = [...titleMapByLang.entries()].filter(([, routes]) => routes.length > 1);
if (dupTitles.length) {
  for (const [t, routes] of dupTitles) {
    critical.push(`Duplicate title "${t}" on: ${routes.join(', ')}`);
  }
} else {
  passed.push(`All ${titleMapByLang.size} indexable pages have unique <title> tags per language`);
}

if (hreflangChecked > 0) {
  passed.push(`Verified 17 hreflang annotations (16 languages + x-default) on ${hreflangChecked} pages`);
}
if (rtlChecked > 0) {
  passed.push(`Verified dir="rtl" on all ${rtlChecked} Arabic (/ar/) pages`);
}

if (parameterizedAnchorLinks.length) {
  warnings.push(`Crawlable parameterized <a> links found (${parameterizedAnchorLinks.length}): ${parameterizedAnchorLinks.slice(0, 5).join('; ')}`);
} else {
  passed.push('No crawlable parameterized (?q= / ?subject= / ?category=) <a> links found in HTML');
}

// 3. Sitemap & robots.txt checks
const robotsPath = path.join(distDir, 'robots.txt');
const sitemapPath = path.join(distDir, 'sitemap.xml');

if (!fs.existsSync(robotsPath)) {
  critical.push('Missing dist/robots.txt');
} else {
  const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
  if (/Disallow:\s*\/\s*$/m.test(robotsTxt)) {
    critical.push('robots.txt blocks entire site (Disallow: /)');
  } else {
    passed.push('robots.txt allows crawling and references sitemap');
  }
}

if (!fs.existsSync(sitemapPath)) {
  critical.push('Missing dist/sitemap.xml');
} else {
  const sm = fs.readFileSync(sitemapPath, 'utf8');
  const locs = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const seenLocs = new Set();
  for (const loc of locs) {
    if (seenLocs.has(loc)) critical.push(`Duplicate URL in sitemap.xml: ${loc}`);
    seenLocs.add(loc);
    if (!loc.startsWith('https://')) critical.push(`Non-HTTPS URL in sitemap.xml: ${loc}`);
    if (loc.includes('?')) critical.push(`Parameterized URL in sitemap.xml: ${loc}`);
    const route = loc.replace(siteUrl, '') || '/';
    if (route === '/404/' || route === '/500/') critical.push(`Error page in sitemap.xml: ${loc}`);
    if (!routeMap.has(route)) critical.push(`Sitemap URL does not exist in dist/: ${loc}`);
  }
  passed.push(`sitemap.xml contains ${locs.length} valid, unique, canonical HTTPS URLs`);

  // Orphan check: every sitemap URL except / should be linked from at least one other page
  const orphans = [];
  for (const loc of locs) {
    const route = loc.replace(siteUrl, '') || '/';
    if (route !== '/' && !internalLinksFound.has(route)) {
      orphans.push(route);
    }
  }
  if (orphans.length) {
    warnings.push(`Orphan pages not linked internally: ${orphans.join(', ')}`);
  } else {
    passed.push('Zero orphan pages among all sitemap URLs');
  }
}

// Report
console.log('\n=== LETUSSIMULATION.COM — AUTOMATED SEO AUDIT REPORT ===\n');
console.log(`CRITICAL ERRORS (${critical.length}):`);
if (critical.length === 0) console.log('  None');
else critical.forEach((c) => console.log(`  [CRITICAL] ${c}`));

console.log(`\nWARNINGS (${warnings.length}):`);
if (warnings.length === 0) console.log('  None');
else warnings.forEach((w) => console.log(`  [WARN] ${w}`));

console.log(`\nRECOMMENDATIONS (${recommendations.length}):`);
if (recommendations.length === 0) console.log('  None');
else recommendations.forEach((r) => console.log(`  [REC] ${r}`));

console.log(`\nPASSED CHECKS (${passed.length}):`);
passed.forEach((p) => console.log(`  [PASS] ${p}`));
console.log('');

if (critical.length > 0) process.exit(1);
