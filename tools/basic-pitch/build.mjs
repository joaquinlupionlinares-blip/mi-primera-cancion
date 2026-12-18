// Empaqueta Basic Pitch (Apache-2.0) y TensorFlow.js (Apache-2.0) en app/vendor/basic-pitch/.
import { build } from 'esbuild';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const out = path.join(root, 'app/vendor/basic-pitch');
mkdirSync(out, { recursive: true });
await build({
  entryPoints: [path.join(root, 'tools/basic-pitch/entry.js')],
  bundle: true, format: 'esm', minify: true, target: 'es2019',
  outfile: path.join(out, 'basic-pitch.js'),
  alias: { '@tensorflow/tfjs': path.join(root, 'tools/basic-pitch/tf-shim.js'), '@tonejs/midi': path.join(root, 'tools/basic-pitch/midi-stub.js') },
  define: { 'process.env.NODE_ENV': '"production"', global: 'globalThis' },
  logLevel: 'warning',
  legalComments: 'eof',
});
const bp = path.join(root, 'node_modules/@spotify/basic-pitch');
for (const f of ['model.json', 'group1-shard1of1.bin']) copyFileSync(path.join(bp, 'model', f), path.join(out, f));
copyFileSync(path.join(bp, 'LICENSE'), path.join(out, 'LICENSE-basic-pitch.txt'));
const ver = (p) => JSON.parse(readFileSync(path.join(root, 'node_modules', p, 'package.json'), 'utf8')).version;
writeFileSync(path.join(out, 'NOTICE.txt'), [
  'Contenido de esta carpeta (todo bajo Apache License 2.0, texto completo en LICENSE-basic-pitch.txt):',
  `- Basic Pitch ${ver('@spotify/basic-pitch')} (código y modelo), Copyright 2022 Spotify AB. https://github.com/spotify/basic-pitch-ts`,
  `- TensorFlow.js ${ver('@tensorflow/tfjs-core')} (núcleo, convertidor, motores WebGL y CPU), Copyright Google LLC. https://github.com/tensorflow/tfjs`,
  'Los avisos de copyright originales se conservan al final de basic-pitch.js.',
  '',
].join('\n'));
console.log('ok', out);
