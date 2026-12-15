import fs from 'node:fs';

const LANGS = ['en', 'es', 'fr', 'de', 'pt', 'it', 'ru', 'zh-cn', 'zh-tw', 'ja', 'ko', 'ar', 'hi', 'tr', 'nl', 'pl'];
const ALLOW_SAME = new Set([
  'FAQ',
  'Lab',
  'Labs',
  'Simulations',
  'Simulation',
  'Contact',
  'Privacy Policy',
  'Sitemap',
  'HTML5',
  'Modules',
  'Pause',
  'Online',
  'Disciplines',
]);
const ALLOW_EMPTY = new Set(['laboratoriesSuffix']);

// Parse key-value pairs per language block from TypeScript source files
function extractLangBlocks(filePath) {
  const src = fs.readFileSync(filePath, 'utf8');
  const lines = src.split(/\r?\n/);
  const blocks = {};
  let current = null;
  let depth = 0;

  for (const line of lines) {
    const startMatch = line.match(/^(?:const\s+([a-zA-Z0-9]+)\s*:\s*\w+\s*=\s*\{|\s*(?:'([a-z-]+)'|([a-z]+)):\s*\{)\s*$/);
    if (!current && startMatch) {
      const raw = startMatch[1] || startMatch[2] || startMatch[3];
      const norm = raw === 'zhCn' ? 'zh-cn' : raw === 'zhTw' ? 'zh-tw' : raw;
      if (LANGS.includes(norm)) {
        current = norm;
        blocks[current] = {};
        depth = 1;
        continue;
      }
    }
    if (current) {
      for (const ch of line) {
        if (ch === '{') depth++;
        if (ch === '}') depth--;
      }
      const kv = line.match(/^\s*(?:'([^']+)'|([a-zA-Z0-9_]+))\s*:\s*'([^']*)'\s*,?\s*$/);
      if (kv && depth === 1) {
        const key = kv[1] || kv[2];
        blocks[current][key] = kv[3];
      }
      if (depth <= 0) {
        current = null;
      }
    }
  }
  return blocks;
}

const files = [
  { name: 'ui.ts', path: 'src/i18n/ui.ts' },
  { name: 'subcategories.ts', path: 'src/i18n/subcategories.ts' },
  { name: 'pages-content.ts', path: 'src/i18n/pages-content.ts' },
];

let totalMissing = 0;
let totalEmpty = 0;
let totalIdentical = 0;

console.log('\n=== LETUSSIMULATION.COM — TRANSLATION COMPLETENESS AUDIT (16 LANGUAGES) ===\n');

for (const f of files) {
  const blocks = extractLangBlocks(f.path);
  const enKeys = Object.keys(blocks.en || {});
  console.log(`File: ${f.name} (${enKeys.length} English keys)`);

  for (const lang of LANGS) {
    if (!blocks[lang]) {
      console.log(`  [CRITICAL] Missing language block: ${lang}`);
      totalMissing += enKeys.length;
      continue;
    }
    if (lang === 'en') continue;
    const missing = enKeys.filter((k) => !(k in blocks[lang]));
    const empty = enKeys.filter((k) => blocks[lang][k] === '' && !ALLOW_EMPTY.has(k));
    const identical = enKeys.filter(
      (k) => blocks[lang][k] === blocks.en[k] && blocks.en[k].length > 3 && !ALLOW_SAME.has(blocks.en[k]),
    );
    totalMissing += missing.length;
    totalEmpty += empty.length;
    totalIdentical += identical.length;

    if (missing.length || empty.length) {
      console.log(`  [ERROR] ${lang}: missing=${missing.length} (${missing.join(',')}) empty=${empty.length}`);
    } else if (identical.length) {
      console.log(`  [WARN]  ${lang}: 0 missing, 0 empty, ${identical.length} identical-to-EN (${identical.slice(0, 4).join(', ')})`);
    } else {
      console.log(`  [PASS]  ${lang}: 100% translated (${enKeys.length}/${enKeys.length})`);
    }
  }
  console.log('');
}

console.log(`Summary: missing=${totalMissing}, empty=${totalEmpty}, identicalWarnings=${totalIdentical}`);
if (totalMissing > 0 || totalEmpty > 0) process.exit(1);
