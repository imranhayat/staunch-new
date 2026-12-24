// Builds the component bundle for the Design System artifact.
// 1. Vite library build (IIFE, React as a global, unminified so it stays readable).
// 2. Strips every custom property that tokens.json owns out of bundle.css, so the artifact's tokens.css wins.
// Usage: node scripts/design/export-tokens.mjs && node scripts/design/build-bundle.mjs
import { execFileSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import postcss from 'postcss';

import { inspectBundle } from './smoke.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const outDir = join(root, 'design/artifact/project/components');
const tokenNames = new Set(
  JSON.parse(readFileSync(join(root, 'design/.sync/token-names.json'), 'utf8')).map(
    (n) => `--${n}`,
  ),
);

execFileSync(
  'npx',
  ['vite', 'build', '-c', 'scripts/design/vite.bundle.config.ts', '--logLevel', 'error'],
  {
    cwd: root,
    stdio: 'inherit',
  },
);

const buildDir = join(root, 'design/.build');
const ast = postcss.parse(readFileSync(join(buildDir, 'bundle.css'), 'utf8'));
let stripped = 0;
ast.walkDecls((decl) => {
  if (tokenNames.has(decl.prop)) {
    decl.remove();
    stripped += 1;
  }
});
// Fonts come from tokens.json (type.fonts), so the app's @font-face rules (absolute /fonts/ URLs) go too.
ast.walkAtRules('font-face', (rule) => rule.remove());
// Drop rules and at-rules the strip left empty, innermost first.
let removed = true;
while (removed) {
  removed = false;
  ast.walk((node) => {
    if (
      (node.type === 'rule' || node.type === 'atrule') &&
      node.nodes?.length === 0 &&
      node.name !== 'layer'
    ) {
      node.remove();
      removed = true;
    }
  });
}

// CSS references static files by absolute path (`url(/icons/x.svg)`); inside the artifact they live in site-assets/.
const ASSET_DIRS = 'images|logos|icons|videos';
const cssOut = ast
  .toString()
  .replace(new RegExp(`url\\((['"]?)/(${ASSET_DIRS})/`, 'g'), 'url($1../site-assets/$2/');

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'bundle.css'), cssOut);
const js = readFileSync(join(buildDir, 'bundle.js'), 'utf8');
writeFileSync(join(outDir, 'bundle.js'), js);

// Copy every static file the bundle refers to (`images/x.webp` strings in the JS, `site-assets/...` in the CSS).
const siteAssets = join(outDir, '..', 'site-assets');
rmSync(siteAssets, { recursive: true, force: true });
const refs = new Set([
  ...(js.match(
    new RegExp(`(?:${ASSET_DIRS})/[\\w%@.+()-]+(?:/[\\w%@.+()-]+)*\\.[a-z0-9]{2,5}`, 'gi'),
  ) ?? []),
  ...[...cssOut.matchAll(new RegExp(`site-assets/((?:${ASSET_DIRS})/[^'")]+)`, 'g'))].map(
    (m) => m[1],
  ),
]);
// Some images are built from a folder constant (`${IMAGES}/hero.webp`), so a folder named in the code is copied whole.
const dirRefs = new Set(
  [
    ...js.matchAll(
      new RegExp(`(?<![\\w/.-])((?:${ASSET_DIRS})(?:/[\\w-]+)+)/?(?=\\$\\{|['"\`])`, 'g'),
    ),
  ].map((m) => m[1]),
);
// site-assets/ mirrors public/{images,logos,icons,videos} whole: it is the one place pictures live, and every page
// reads them from here. `used` is the subset the bundle refers to; the canvas (512-file cap) only carries that subset.
let copied = 0;
const missing = [];
const walk = (rel) =>
  readdirSync(join(root, 'public', rel), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(`${rel}/${e.name}`) : [`${rel}/${e.name}`],
  );
const used = new Set();
// Flags are picked by a code at run time and Open Graph cards are never drawn on a page: they stay out of the canvas.
const CANVAS_SKIP = /^images\/(country-flags|og)(\/|$)/;
const markUsed = (ref) => {
  if (CANVAS_SKIP.test(ref)) return;
  if (existsSync(join(root, 'public', ref))) used.add(ref);
  else missing.push(ref);
};
for (const ref of refs) markUsed(ref);
for (const dir of dirRefs) {
  if (existsSync(join(root, 'public', dir)) && statSync(join(root, 'public', dir)).isDirectory()) {
    for (const file of walk(dir)) markUsed(file);
  }
}
for (const dir of ASSET_DIRS.split('|')) {
  for (const file of walk(dir)) {
    const dest = join(siteAssets, file);
    mkdirSync(dirname(dest), { recursive: true });
    cpSync(join(root, 'public', file), dest);
    copied += 1;
  }
}
mkdirSync(join(root, 'design/.sync'), { recursive: true });
writeFileSync(
  join(root, 'design/.sync/used-assets.json'),
  `${JSON.stringify([...used].sort(), null, 2)}\n`,
);

// Read the real export list from the built bundle (also a smoke test: any console error fails the build).
const probe = await inspectBundle();
const components = probe.names; // build-docs.mjs narrows the header list to the documented ones
rmSync(buildDir, { recursive: true, force: true });
console.log(
  `stripped ${stripped} token declarations; bundle.js ${(js.length / 1024).toFixed(0)} KB; ` +
    `${components.length} components, ${probe.pages.length} pages; ${copied} assets copied (${used.size} used by the pages), ${missing.length} refs not in public/`,
);
if (missing.length) console.log('not found:', missing.slice(0, 15).join(', '));
if (probe.conflicts.length) console.log('name conflicts:', probe.conflicts.join(', '));
if (probe.errors.length) {
  console.error('bundle errors:', probe.errors.join(' | '));
  process.exit(1);
}
