import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const LIMIT = 1536;
const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const files = readdirSync(dist).filter((f) => /^fx-.*\.min\.js$/.test(f)).sort();

if (!files.length) {
  console.error('No dist/fx-*.min.js files found. Run npm run build first.');
  process.exit(1);
}

const row = (name, raw, gz, ok) => name.padEnd(24) + String(raw).padStart(8) + String(gz).padStart(8) + (ok ? 'ok' : 'FAIL').padStart(8);

console.log('File'.padEnd(24) + 'Raw'.padStart(8) + 'Gzip'.padStart(8) + 'Budget'.padStart(8));

let failed = false;
let biggest = 0;

for (const f of files) {
  const buf = readFileSync(join(dist, f));
  const gz = gzipSync(buf, { level: 9 }).length;
  const ok = gz <= LIMIT;
  if (!ok) failed = true;
  if (gz > biggest) biggest = gz;
  console.log(row(f, buf.length, gz, ok));
}

if (failed) {
  console.error('Size budget exceeded: every effect must be at or below ' + LIMIT + ' bytes gzipped.');
  process.exit(1);
}

console.log('\nAll ' + files.length + ' effects pass. Largest: ' + biggest + ' bytes gzipped (limit ' + LIMIT + ').');
