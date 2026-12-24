// Renders every Staunch.Pages.* at 1440 and 390 and every Staunch.Showcase.* section in headless Chromium (file://),
// reports console/page errors and empty renders. Optional: --shots <dir> saves a PNG per page.
// Usage: node scripts/design/render-check.mjs [--shots dir] [--only Name,Name]
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { chromium } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const project = join(root, 'design/artifact/project');
const cache = join(root, 'design/.cache/react18');
const args = process.argv.slice(2);
const shots = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : null;
const only = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null;
if (shots) mkdirSync(shots, { recursive: true });

const html = `<!doctype html><html data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="file://${project}/tokens.css"><link rel="stylesheet" href="file://${project}/components/bundle.css"><link rel="stylesheet" href="file://${project}/overrides.css"></head>
<body><div id="root"></div><script>window.__STAUNCH_ASSETS__='file://${project}/site-assets/'</script>
<script src="file://${cache}/react.js"></script><script src="file://${cache}/react-dom.js"></script>
<script src="file://${project}/components/bundle.js"></script></body></html>`;
const pagePath = join(root, 'design/.cache/render.html');
writeFileSync(pagePath, html);

const browser = await chromium.launch();
const results = [];

async function check(kind, name, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message.split('\n')[0]));
  page.on('console', (m) => {
    if (
      m.type() === 'error' &&
      !/Failed to load resource|net::ERR|URL scheme "file"|blocked by CORS/.test(m.text())
    )
      errors.push(m.text().split('\n')[0]);
  });
  await page.goto(`file://${pagePath}`);
  await page.evaluate(
    ([k, n]) => {
      const C = k === 'page' ? window.Staunch.Pages[n] : window.Staunch.Showcase[n];
      const el = window.React.createElement(C);
      window.ReactDOM.createRoot(document.getElementById('root')).render(el);
    },
    [kind, name],
  );
  await page.waitForTimeout(kind === 'page' ? 1500 : 400);
  const info = await page.evaluate(() => ({
    h: document.getElementById('root').scrollHeight,
    w: document.documentElement.scrollWidth,
    text: document.getElementById('root').innerText.length,
  }));
  if (shots && kind === 'page')
    await page.screenshot({ path: join(shots, `${name}-${width}.png`), fullPage: false });
  await page.close();
  results.push({ kind, name, width, ...info, overflowX: info.w > width + 1, errors });
}

const names = await (async () => {
  const page = await browser.newPage();
  await page.goto(`file://${pagePath}`);
  const r = await page.evaluate(() => ({
    pages: Object.keys(window.Staunch.Pages),
    sections: Object.keys(window.Staunch.Showcase),
  }));
  await page.close();
  return r;
})();

for (const n of names.pages.filter((x) => !only || only.includes(x))) {
  await check('page', n, 1440);
  await check('page', n, 390);
}
for (const n of names.sections.filter((x) => !only || only.includes(x)))
  await check('section', n, 1100);
await browser.close();

// A page with an empty <main> is only the navbar and footer (about 1000px): every real page is taller than 1500px.
const bad = results.filter(
  (r) => r.errors.length || r.h < (r.kind === 'page' ? 1500 : 40) || r.overflowX,
);
for (const r of bad)
  console.log(
    `${r.kind} ${r.name}@${r.width}: h=${r.h} overflowX=${r.overflowX} ${r.errors.slice(0, 2).join(' | ')}`,
  );
console.log(`${results.length} renders, ${bad.length} with problems`);
process.exit(bad.length ? 1 : 0);
