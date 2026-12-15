import fs from 'node:fs';
import path from 'node:path';

const sims = JSON.parse(fs.readFileSync('src/data/simulations.json', 'utf8'));
const subcatsSrc = fs.readFileSync('src/i18n/subcategories.ts', 'utf8');
const subjectsSrc = fs.readFileSync('src/i18n/subjects.ts', 'utf8');

const tag = '<script src="/i18n/sim-i18n.js" defer></script>';
let injected = 0;
const missingSubjects = new Set();
const missingSubcategories = new Set();

for (const sim of sims) {
  if (sim.status !== 'available') continue;
  if (!subjectsSrc.includes(sim.subject)) missingSubjects.add(sim.subject);
  if (!subcatsSrc.includes(sim.category)) missingSubcategories.add(sim.category);

  const labFile = path.join('public', sim.simulationPath.replace(/^\//, ''));
  if (fs.existsSync(labFile)) {
    let html = fs.readFileSync(labFile, 'utf8');
    if (!html.includes('/i18n/sim-i18n.js')) {
      html = html.includes('</body>')
        ? html.replace('</body>', `  ${tag}\n</body>`)
        : `${html}\n${tag}\n`;
      fs.writeFileSync(labFile, html, 'utf8');
      injected++;
    }
  }
}

console.log('=== LETUSSIMULATION.COM — FUTURE SIMULATION I18N SYNC ===');
console.log(`Checked ${sims.length} simulations. Newly injected sim-i18n.js: ${injected}`);
console.log(`Missing subjects in src/i18n/subjects.ts: ${missingSubjects.size ? [...missingSubjects].join(', ') : 'None'}`);
console.log(`Missing subcategories in src/i18n/subcategories.ts: ${missingSubcategories.size ? [...missingSubcategories].join(', ') : 'None'}`);

if (missingSubjects.size || missingSubcategories.size) {
  process.exit(1);
}
