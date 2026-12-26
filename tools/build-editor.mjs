import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
const { metafile } = await build({
  entryPoints: ['tools/editor.mjs'],
  outfile: 'public/vendor/editor.js',
  bundle: true,
  minify: true,
  metafile: true,
  format: 'iife',
  target: 'es2020',
});
const deps = new Set(
  Object.keys(metafile.inputs)
    .map((f) => f.match(/^node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1])
    .filter(Boolean)
);
const licenses = [...deps]
  .sort()
  .map((name) => name + '\n' + readFileSync(`node_modules/${name}/LICENSE`, 'utf8'));
writeFileSync('public/vendor/editor.LICENSE.txt', licenses.join('\n\n'), 'utf8');
