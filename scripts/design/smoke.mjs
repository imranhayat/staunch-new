// Loads design/artifact/project/components/bundle.js in headless Chromium (file://, React 18 UMD) and reports what
// window.Staunch exposes. Used by build-bundle.mjs to write the @ds-bundle header, and as a smoke test.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { chromium } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const cache = join(root, 'design/.cache/react18');
const project = join(root, 'design/artifact/project');

async function ensureReact18() {
  mkdirSync(cache, { recursive: true });
  const files = {
    'react.js': 'https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js',
    'react-dom.js': 'https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js',
  };
  for (const [name, url] of Object.entries(files)) {
    const path = join(cache, name);
    if (existsSync(path)) continue;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`could not fetch ${url}: ${res.status}`);
    writeFileSync(path, Buffer.from(await res.arrayBuffer()));
  }
}

/** Returns { names, pages, conflicts, errors } read from a page that loads the built bundle. */
export async function inspectBundle() {
  await ensureReact18();
  const html = `<!doctype html><html data-theme="light"><head><meta charset="utf-8">
<link rel="stylesheet" href="file://${project}/tokens.css"><link rel="stylesheet" href="file://${project}/components/bundle.css"></head>
<body><div id="root"></div>
<script>window.__STAUNCH_ASSETS__='file://${project}/site-assets/'</script>
<script src="file://${cache}/react.js"></script><script src="file://${cache}/react-dom.js"></script>
<script src="file://${project}/components/bundle.js"></script></body></html>`;
  const pagePath = join(root, 'design/.cache/smoke.html');
  writeFileSync(pagePath, html);
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.goto(`file://${pagePath}`);
    const info = await page.evaluate(() => {
      const S = window.Staunch ?? {};
      const names = Object.keys(S).filter((k) => !['Pages', 'Showcase', '__conflicts'].includes(k));
      return {
        names,
        pages: Object.keys(S.Pages ?? {}),
        sections: Object.keys(S.Showcase ?? {}),
        conflicts: S.__conflicts ?? [],
      };
    });
    return { ...info, errors };
  } finally {
    await browser.close();
  }
}

/** Renders every showcase section once and returns { Section: ['Button', ...] }: the `ds-c-*` hooks found in its DOM. */
export async function hookCoverage() {
  await ensureReact18();
  const pagePath = join(root, 'design/.cache/smoke.html');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
    await page.goto(`file://${pagePath}`);
    return await page.evaluate(async () => {
      const found = {};
      const host = document.getElementById('root');
      for (const name of Object.keys(window.Staunch.Showcase)) {
        const root = window.ReactDOM.createRoot(host);
        root.render(window.React.createElement(window.Staunch.Showcase[name]));
        await new Promise((r) => setTimeout(r, 120));
        const hooks = new Set();
        for (const el of document.querySelectorAll('[class*="ds-c-"]'))
          for (const c of el.classList) if (c.startsWith('ds-c-')) hooks.add(c.slice(5));
        found[name] = [...hooks];
        root.unmount();
      }
      return found;
    });
  } finally {
    await browser.close();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const r = await inspectBundle();
  console.log(
    JSON.stringify(
      { components: r.names.length, pages: r.pages, conflicts: r.conflicts, errors: r.errors },
      null,
      2,
    ),
  );
  process.exit(r.errors.length || r.names.length === 0 ? 1 : 0);
}
