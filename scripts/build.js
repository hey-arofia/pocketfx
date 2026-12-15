import { build } from 'esbuild';
import { mkdirSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const dist = join(root, 'dist');
const docsAssets = join(root, 'docs', 'assets');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
mkdirSync(docsAssets, { recursive: true });

const effects = readdirSync(src).filter((f) => /^fx-.*\.js$/.test(f)).sort();

const options = {
  bundle: true,
  minify: true,
  format: 'esm',
  target: 'es2020',
  legalComments: 'none',
  logLevel: 'warning'
};

await Promise.all(effects.map((f) => build({
  ...options,
  entryPoints: [join(src, f)],
  outfile: join(dist, f.replace(/\.js$/, '.min.js'))
})));

await build({
  ...options,
  entryPoints: [join(src, 'index.js')],
  outfile: join(dist, 'pocketfx.min.js')
});

await build({
  ...options,
  entryPoints: [join(src, 'index.js')],
  outfile: join(docsAssets, 'pocketfx.min.js')
});

console.log('Built ' + effects.length + ' effects, dist/pocketfx.min.js and docs/assets/pocketfx.min.js');
