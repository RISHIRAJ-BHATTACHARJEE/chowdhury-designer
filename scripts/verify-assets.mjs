import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const manifestPath = path.join(ROOT, 'src', 'data', 'asset-manifest.json');

if (!fs.existsSync(manifestPath)) {
  console.error('Missing src/data/asset-manifest.json. Run npm run assets:optimise first.');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
let failures = 0;

for (const item of manifest) {
  if (item.status === 'missing') {
    console.error(`MISSING original: ${item.id} (${item.expected})`);
    failures++;
    continue;
  }
  if (item.status === 'public') {
    const pubFile = path.join(ROOT, 'public', item.publicPath.replace(/^\//, ''));
    if (!fs.existsSync(pubFile)) {
      console.error(`MISSING public file: ${item.id} -> ${item.publicPath}`);
      failures++;
    }
    if (item.posterPath) {
      const posterFile = path.join(ROOT, 'public', item.posterPath.replace(/^\//, ''));
      if (!fs.existsSync(posterFile)) {
        console.error(`MISSING poster file: ${item.id} -> ${item.posterPath}`);
        failures++;
      }
    }
  }
}

if (failures > 0) {
  console.error(`Asset verification failed with ${failures} error(s).`);
  process.exit(1);
}

console.log(`Verified ${manifest.length} manifest entries (${manifest.filter((m) => m.status === 'public').length} public, ${manifest.filter((m) => m.status === 'archive').length} archive). All public files exist.`);
