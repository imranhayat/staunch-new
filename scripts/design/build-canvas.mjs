// Generates a 1440 artboard per page for the Design canvas, merges them into canvas.json, and assembles
// the design-system copy the canvas loads from `ds/staunch/`.
//   node scripts/design/build-canvas.mjs [--base <live canvas.json>]
// Output: design/canvas/project/*.dc.html + canvas.json (the files designers edit), and
//         design/.cache/canvas-ds/ (generated copy of tokens, bundle, fonts and site-assets; never edited by hand).
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { chromium } from 'playwright';

import { PAGES, pageTitle } from './pages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const project = join(root, 'design/artifact/project');
const cache = join(root, 'design/.cache/react18');
const out = join(root, 'design/canvas/project');
const dsOut = join(root, 'design/.cache/canvas-ds');
const args = process.argv.slice(2);
const basePath = args.includes('--base')
  ? args[args.indexOf('--base') + 1]
  : join(out, 'canvas.json');

// 1. Pages, measured at 1440 so that artboard is as tall as the page.
const harness = join(root, 'design/.cache/canvas-measure.html');
writeFileSync(
  harness,
  `<!doctype html><html data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="file://${project}/tokens.css"><link rel="stylesheet" href="file://${project}/components/bundle.css"><link rel="stylesheet" href="file://${project}/overrides.css"></head>
<body><div id="root"></div><script>window.__STAUNCH_ASSETS__='file://${project}/site-assets/'</script>
<script src="file://${cache}/react.js"></script><script src="file://${cache}/react-dom.js"></script>
<script src="file://${project}/components/bundle.js"></script></body></html>`,
);
const browser = await chromium.launch();
const probe = await browser.newPage();
await probe.goto(`file://${harness}`);
const available = await probe.evaluate(() => Object.keys(window.Staunch.Pages));
await probe.close();
const studies = available.filter((n) => n.startsWith('CaseStudy_'));
const pages = [
  ...PAGES.filter(([key]) => available.includes(key)),
  ...studies.map((key) => [key, pageTitle(key)]),
];

async function measure(key, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(`file://${harness}`);
  await page.evaluate((k) => {
    window.ReactDOM.createRoot(document.getElementById('root')).render(
      window.React.createElement(window.Staunch.Pages[k]),
    );
  }, key);
  await page.waitForTimeout(1500);
  const h = await page.evaluate(() => Math.ceil(document.getElementById('root').scrollHeight));
  await page.close();
  return h;
}

// One 1440 artboard per page: the page itself.
const artboard = (key, title, height) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title} (1440)</title>
<script src="./support.js"></script>
<link rel="stylesheet" href="ds/staunch/tokens.css">
<link rel="stylesheet" href="ds/staunch/components/bundle.css">
<link rel="stylesheet" href="ds/staunch/overrides.css">
<script>window.__STAUNCH_ASSETS__ = 'ds/staunch/site-assets/'; window.__STAUNCH_WIDTH__ = 1440; document.documentElement.dataset.page = '${key}';</script>
<script src="ds/staunch/components/bundle.js"></script>
<script src="ds/staunch/canvas-nav.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>
body{margin:0}
</style>
</helmet>
<x-import component-from-global-scope="Staunch.Pages.${key}"></x-import>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":${Math.min(height, 1200)}}}'>
class Component extends DCLogic {
renderVals() {
return {};
}
}
</script>
</body>
</html>
`;

mkdirSync(out, { recursive: true });
const base = existsSync(basePath)
  ? JSON.parse(readFileSync(basePath, 'utf8'))
  : {
      v: 3,
      attachments: {},
      boards: {},
      order: [],
      pages: [],
      notes: {},
      launch: {},
      title: 'Design',
    };
// Drop the boards this script made earlier; anything else on the canvas (starter board, designers' boards) stays.
for (const name of Object.keys(base.boards)) {
  if (name.startsWith('Page-') || name === 'Assets.dc.html') delete base.boards[name];
}
base.order = base.order.filter((n) => !n.startsWith('Page-') && n !== 'Assets.dc.html');

let y = 2300;
const GAP = 160;
for (const [key, title] of pages) {
  const height = await measure(key, 1440);
  const desktop = `Page-${key}-1440.dc.html`;
  writeFileSync(join(out, desktop), artboard(key, title, height));
  // is_interactive: a designer can click and scroll in the artboard. expand "fill": it fills the window when opened.
  base.boards[desktop] = {
    x: 0,
    y,
    w: 1440,
    h: Math.min(height, 8000), // the canvas allows 40 to 8000 px; a taller page scrolls inside its artboard
    title: `${title} · 1440`,
    is_interactive: true,
    expand: 'fill',
  };
  base.order.push(desktop);
  y += height + GAP;
}
// The asset browser board: the pictures this canvas holds (the Design System has all of them, videos included).
const canvasPaths = new Set(
  JSON.parse(readFileSync(join(root, 'design/.sync/used-assets.json'), 'utf8')).filter(
    (f) => !f.startsWith('videos/'),
  ),
);
const assetItems = JSON.parse(readFileSync(join(project, 'asset-map.json'), 'utf8')).filter((i) =>
  canvasPaths.has(i.p),
);
const inline = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
writeFileSync(
  join(out, 'Assets.dc.html'),
  `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Assets</title>
<script src="./support.js"></script>
<script>window.__ASSETS__ = { base: 'ds/staunch/site-assets/', note: ${inline(`The ${assetItems.length} pictures this canvas holds (the Design System artifact has all 806, with videos). Click one to copy its path, or browse a file from your computer to see whether it is already here.`)}, items: ${inline(assetItems)} };</script>
<script>
${readFileSync(join(root, 'scripts/design/asset-browser.js'), 'utf8')}
</script>
</head>
<body>
<x-dc>
<helmet>
<style>
html,body{margin:0;background:#0b0b0e}
</style>
</helmet>
<div id="ab-root"></div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":1000}}'>
class Component extends DCLogic {
renderVals() {
return {};
}
}
</script>
</body>
</html>
`,
);
base.boards['Assets.dc.html'] = {
  x: 0,
  y: 1100,
  w: 1440,
  h: 1000,
  title: 'Assets browser',
  is_interactive: true,
  expand: 'fill',
};
base.order.push('Assets.dc.html');
await browser.close();

base.designSystems = [
  {
    title: 'Staunch',
    namespace: 'staunch',
    artifact: 'https://claude.ai/artifact/SJuwmLF4kJeL8KUG4ga8fK',
    version: process.env.DS_VERSION ?? base.designSystems?.[0]?.version ?? '',
    copiedAt: new Date().toISOString(),
  },
];
writeFileSync(join(out, 'canvas.json'), `${JSON.stringify(base, null, 2)}\n`);

// 2. The design-system copy the artboards load (`ds/staunch/...`).
rmSync(dsOut, { recursive: true, force: true });
mkdirSync(join(dsOut, 'components'), { recursive: true });
for (const f of ['tokens.json', 'tokens.css']) cpSync(join(project, f), join(dsOut, f));
for (const f of ['bundle.js', 'bundle.css'])
  cpSync(join(project, 'components', f), join(dsOut, 'components', f));
cpSync(join(project, 'fonts'), join(dsOut, 'fonts'), { recursive: true });
cpSync(join(project, 'overrides.css'), join(dsOut, 'overrides.css'));
// Link targets: the app's own routes, plus the "coming soon" paths and the 404 page (see app/routes.ts).
const placeholderSrc = readFileSync(join(root, 'app/shared/seo/placeholder-pages.ts'), 'utf8');
const navConfig = {
  routes: {
    '/': 'Landing',
    '/services/ai-development-services': 'AiServices',
    '/industries/healthtech': 'Healthtech',
    '/industries/edtech': 'Edtech',
    '/industries/proptech': 'Proptech',
    '/our-work': 'OurWork',
    '/privacy-policy': 'PrivacyPolicy',
  },
  coming: [...placeholderSrc.matchAll(/placeholder\(\s*'(\/[^']+)'/g)].map((m) => m[1]),
  keys: pages.map(([key]) => key),
};
writeFileSync(
  join(dsOut, 'canvas-nav.js'),
  readFileSync(join(root, 'scripts/design/canvas-nav.js'), 'utf8').replace(
    'var cfg = __NAV_CONFIG__;',
    `var cfg = ${JSON.stringify(navConfig)};`,
  ),
);
// The Design System keeps every file under public/. The canvas has a 512-file cap, so it carries the pictures the pages
// draw (design/.sync/used-assets.json, written by build-bundle.mjs) and no videos; pages fall back to their posters.
const used = JSON.parse(readFileSync(join(root, 'design/.sync/used-assets.json'), 'utf8')).filter(
  (f) => !f.startsWith('videos/'),
);
for (const file of used) {
  mkdirSync(dirname(join(dsOut, 'site-assets', file)), { recursive: true });
  cpSync(join(project, 'site-assets', file), join(dsOut, 'site-assets', file));
}
console.log(`${pages.length} pages at 1440; boards on canvas: ${Object.keys(base.boards).length}`);
