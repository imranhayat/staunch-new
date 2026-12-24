// Works out which picture each page draws, and where, then writes:
//   design/artifact/project/asset-map.json   every file in site-assets/ with its hash, size and where it is used
//   design/artifact/project/ASSET-MAP.md     the same by page and section, for Claude and for people
//   design/artifact/project/components/Assets/{README.md,preview.html}   the "Assets" browser card of the design system
// Pages are rendered at 1440 (light and dark) and 390 so pictures that only show in one view are found too.
//   node scripts/design/build-asset-map.mjs
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { chromium } from 'playwright';

import { pageTitle } from './pages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const project = join(root, 'design/artifact/project');
const assetsDir = join(project, 'site-assets');
const cache = join(root, 'design/.cache/react18');
const harness = join(root, 'design/.cache/asset-map.html');

writeFileSync(
  harness,
  `<!doctype html><html data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="file://${project}/tokens.css"><link rel="stylesheet" href="file://${project}/components/bundle.css"><link rel="stylesheet" href="file://${project}/overrides.css"></head>
<body><div id="root"></div><script>window.__STAUNCH_ASSETS__='file://${assetsDir}/'</script>
<script src="file://${cache}/react.js"></script><script src="file://${cache}/react-dom.js"></script>
<script src="file://${project}/components/bundle.js"></script></body></html>`,
);

const walk = (dir, prefix = '') =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name), `${prefix}${e.name}/`) : [`${prefix}${e.name}`],
  );

// Runs in the page: every picture, video poster/source and CSS background/mask, with its section and alt text.
function collect(base) {
  const found = [];
  const section = (el) => {
    const inMain = !!el.closest('main');
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const tag = n.tagName.toLowerCase();
      if (inMain && tag === 'section' && n.id) return n.id;
      if (tag === 'header' || tag === 'footer' || tag === 'nav') return inMain ? tag : `shared:${tag}`;
    }
    return 'page';
  };
  const add = (url, el, how, alt) => {
    const at = url.indexOf('site-assets/');
    if (at < 0 || !url.startsWith(base.slice(0, 7))) return;
    const path = decodeURIComponent(url.slice(at + 'site-assets/'.length).split(/[?#]/)[0]);
    found.push({ path, section: section(el), how, alt: (alt || '').slice(0, 80) });
  };
  document.querySelectorAll('img').forEach((i) => add(i.currentSrc || i.src, i, 'img', i.alt));
  document.querySelectorAll('video').forEach((v) => {
    if (v.poster) add(v.poster, v, 'poster', v.getAttribute('aria-label'));
    v.querySelectorAll('source').forEach((s) => add(s.src, v, 'video'));
    if (v.currentSrc) add(v.currentSrc, v, 'video');
  });
  const urls = /url\("?([^")]+)"?\)/g;
  document.querySelectorAll('*').forEach((el) => {
    const cs = getComputedStyle(el);
    for (const prop of ['backgroundImage', 'maskImage', 'webkitMaskImage']) {
      for (const m of (cs[prop] || '').matchAll(urls)) add(m[1], el, 'css');
    }
  });
  return found;
}

const browser = await chromium.launch();
const probe = await browser.newPage();
await probe.goto(`file://${harness}`);
const keys = await probe.evaluate(() => Object.keys(window.Staunch.Pages));
await probe.close();

const PASSES = [
  { width: 1440, theme: 'light' },
  { width: 390, theme: 'light' },
  { width: 1440, theme: 'dark' },
];
const usage = new Map(); // path -> Map("page|section" -> {page, section, how, alts})
for (const key of keys) {
  for (const pass of PASSES) {
    const page = await browser.newPage({ viewport: { width: pass.width, height: 900 } });
    await page.goto(`file://${harness}`);
    await page.evaluate((theme) => (document.documentElement.dataset.theme = theme), pass.theme);
    await page.evaluate((k) => {
      window.ReactDOM.createRoot(document.getElementById('root')).render(
        window.React.createElement(window.Staunch.Pages[k]),
      );
    }, key);
    await page.waitForTimeout(1200);
    await page.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager')));
    await page.waitForTimeout(800);
    const found = await page.evaluate(collect, `file://${assetsDir}/`);
    for (const f of found) {
      const shared = f.section.startsWith('shared:');
      const sectionName = shared ? f.section.slice(7) : f.section;
      const id = `${shared ? 'shared' : key}|${sectionName}`;
      const entry = usage.get(f.path) ?? new Map();
      const row = entry.get(id) ?? {
        page: shared ? 'Shared (every page)' : pageTitle(key),
        section: sectionName,
        how: new Set(),
        alts: new Set(),
      };
      row.how.add(f.how);
      if (f.alt) row.alts.add(f.alt);
      entry.set(id, row);
      usage.set(f.path, entry);
    }
    await page.close();
  }
}
await browser.close();

// The app's own list of files its code refers to (build-bundle.mjs). A file that is in it but was not seen on any page
// is still used by the app: a menu, a hover state, a section that opens on click, or a whole folder read by name.
const declared = new Set(JSON.parse(readFileSync(join(root, 'design/.sync/used-assets.json'), 'utf8')));
const items = walk(assetsDir)
  .sort()
  .map((p) => {
    const bytes = readFileSync(join(assetsDir, p));
    const used = [...(usage.get(p)?.values() ?? [])].map((r) => ({
      page: r.page,
      section: r.section,
      how: [...r.how].join('+'),
      alt: [...r.alts][0] ?? '',
    }));
    return {
      p,
      sha: createHash('sha256').update(bytes).digest('hex'),
      size: statSync(join(assetsDir, p)).size,
      ref: declared.has(p),
      used,
    };
  });
writeFileSync(join(project, 'asset-map.json'), `${JSON.stringify(items)}\n`);

// ASSET-MAP.md: by page, then section.
const byPage = new Map();
for (const it of items)
  for (const u of it.used) {
    const sections = byPage.get(u.page) ?? new Map();
    const list = sections.get(u.section) ?? [];
    list.push(`\`${it.p}\`${u.alt ? ` — ${u.alt}` : ''}${u.how === 'css' ? ' (background)' : u.how === 'poster' ? ' (video poster)' : ''}`);
    sections.set(u.section, list);
    byPage.set(u.page, sections);
  }
const hidden = items.filter((i) => i.used.length === 0 && i.ref).map((i) => i.p);
const unused = items.filter((i) => i.used.length === 0 && !i.ref).map((i) => i.p);
const folders = (list) => [...new Set(list.map((p) => p.split('/').slice(0, 2).join('/')))].sort().join(', ');
const lines = [
  '<!-- generated by scripts/design/build-asset-map.mjs; do not edit -->',
  '# Asset map',
  '',
  'Which file in `site-assets/` each page draws, by page and section. To change a picture: find the section here, confirm the path with the designer, and replace the file at that same path. A file under "Not used by the app" can be replaced or deleted without changing any page.',
  '',
  '`asset-map.json` has the same data for every file, with its size and SHA-256 (to tell whether an uploaded file is already in the folder).',
  '',
];
for (const [page, sections] of [...byPage].sort(([a], [b]) => (a.startsWith('Shared') ? -1 : b.startsWith('Shared') ? 1 : a.localeCompare(b)))) {
  lines.push(`## ${page}`, '');
  for (const [section, list] of sections) {
    lines.push(`### ${section}`, '', ...[...new Set(list)].map((l) => `- ${l}`), '');
  }
}
lines.push(
  '## In the app but not seen on a page at first view',
  '',
  `${hidden.length} files the app's code uses for menus, hover states, sections that open on click, or whole folders read by name. Replacing one changes the app, but this map cannot say where. Folders: ${folders(hidden)}.`,
  '',
  '## Not used by the app',
  '',
  `${unused.length} files nothing in the app refers to. They can be replaced or deleted without changing any page. Folders: ${folders(unused)}.`,
  '',
);
writeFileSync(join(project, 'ASSET-MAP.md'), `${lines.join('\n')}\n`);

console.log(
  `asset map: ${items.length} files; ${items.length - hidden.length - unused.length} seen on a page, ${hidden.length} used by the app but not seen at first view, ${unused.length} not used`,
);

// The "Assets" card of the design system: the browser, with the data inlined (a card is one self-contained page).
const entry = join(project, 'components/Assets');
mkdirSync(entry, { recursive: true });
const inline = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
const browser_js = readFileSync(join(root, 'scripts/design/asset-browser.js'), 'utf8');
const note = 'Every file in site-assets/ (806). Search, filter, click a file to copy its path, or browse a file from your computer to see whether it is already here.';
writeFileSync(
  join(entry, 'preview.html'),
  `<!-- @dsCard group="Foundations" height=760 subtitle="Assets" -->
<div id="ab-root"></div>
<script>window.__ASSETS__ = { base: '../../site-assets/', note: ${inline(note)}, items: ${inline(items)} };</script>
<script>
${browser_js}
</script>
`,
);
writeFileSync(
  join(entry, 'README.md'),
  `<!-- generated -->
# Assets

Browser for \`site-assets/\`, the one home of every picture, logo, icon and video of the app. Search by name, filter by folder or by use, click a file to see where pages use it, and use "Browse from files" to check whether a file from your computer is already in the folder (it compares the file's content, not just its name).

\`ASSET-MAP.md\` lists the same by page and section; \`asset-map.json\` has each file's size and SHA-256.
`,
);
