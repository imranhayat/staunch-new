// Writes design/new-pages/project/: the starter boards for the "new pages" canvas (pages designers draw from scratch).
// Three pages (Web app, Mobile app, Custom software) at 1440 / 768 / 320, a guide board, README.md and canvas.json.
// It never overwrites a file that already exists (a designer's work survives a re-run) unless --reset (everything, positions too) or --docs (guide, library, README) is given.
// The design system copy (project/ds/staunch/**) is not kept in the mirror: publish it from design/.cache/canvas-ds.
// Usage: node scripts/design/build-new-pages.mjs   (after npm run design:build)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { GUIDE, PAGES, SECTION_GROUPS, snippet } from './new-pages-content.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const reset = process.argv.includes('--reset');
const docsOnly = process.argv.includes('--docs');
const DOC_FILES = ['Guide.dc.html', 'Sections-Library.dc.html', 'README.md'];
const FENCE = '```';
const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const project = join(root, 'design/new-pages/project');
mkdirSync(project, { recursive: true });

const WIDTHS = [1440, 768, 320];
const BOARD_HEIGHT = 6000;
const GUIDE_HEIGHT = 3000;
const ROWS_Y = GUIDE_HEIGHT + 120;
const LIBRARY = { h: 8000, w: 1440, x: 2808, y: 0 };
const ROW_GAP = 120;
const COL_X = { 1440: 0, 768: 1520, 320: 2368 };
const DS_ARTIFACT = 'https://claude.ai/artifact/SJuwmLF4kJeL8KUG4ga8fK';

const head = (title, width, key) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title} (${width})</title>
<script src="./support.js"></script>
<link rel="stylesheet" href="ds/staunch/tokens.css">
<link rel="stylesheet" href="ds/staunch/components/bundle.css">
<link rel="stylesheet" href="ds/staunch/overrides.css">
<script>window.__STAUNCH_ASSETS__ = 'ds/staunch/site-assets/'; window.__STAUNCH_WIDTH__ = ${width}; document.documentElement.dataset.page = '${key}';</script>
<script src="ds/staunch/components/bundle.js"></script>
<script src="ds/staunch/canvas-nav.js"></script>
</head>`;

const foot = (
  width,
  height,
) => `<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${width},"height":${height}}}'>
class Component extends DCLogic {
renderVals() {
return {};
}
}
</script>
</body>
</html>
`;

const xdc = (body, width, height) => `<x-dc>
<helmet>
<style>
body{margin:0}
</style>
</helmet>
${body}
</x-dc>
${foot(width, height)}`;

/** A page board: the real navbar and footer around an empty main, where the designer stacks sections. */
const pageBoard = (key, title, width) => `${head(title, width, key)}
<body>
${xdc(
  `<div data-site="staunch" class="font-body" style="position: relative; min-height: 100vh; background: var(--color-black); color: var(--color-white)">
<x-import component-from-global-scope="Staunch.Sections.SiteNavbar"></x-import>
<main id="main">
<div style="padding: 160px 24px 120px">
<h1 style="margin: 0 auto; max-width: 1240px; font-size: 48px; line-height: 1.1">${title}</h1>
<p style="margin: 16px auto 0; max-width: 1240px; opacity: 0.7">Placeholder: delete this block and add sections (see the Guide board).</p>
</div>
</main>
<x-import component-from-global-scope="Staunch.Sections.SiteFooter"></x-import>
</div>`,
  width,
  1200,
)}`;

const GUIDE_STYLE = {
  code: 'margin: 0; padding: 16px 20px; border-radius: 8px; background: var(--color-neutral-2200); color: var(--color-white); font: 14px/22px "DM Mono", monospace; white-space: pre-wrap',
  h2: 'margin: 24px 0 0; font-size: 24px; line-height: 32px',
  li: 'margin: 0 0 6px; font-size: 16px; line-height: 24px',
  p: 'margin: 0; font-size: 16px; line-height: 26px',
};
const guideBlock = (block) => {
  if (typeof block === 'string') return `<p style="${GUIDE_STYLE.p}">${esc(block)}</p>`;
  if (block.code) return `<pre style="${GUIDE_STYLE.code}">${esc(block.code)}</pre>`;
  const items = block.list.map((item) => `<li style="${GUIDE_STYLE.li}">${esc(item)}</li>`);
  return `<ul style="margin: 0; padding-left: 24px">${items.join('')}</ul>`;
};
const allSections = SECTION_GROUPS.flatMap(([group, list]) =>
  list.map(([name, text, options = {}]) => ({ group, name, options, text })),
);
const guideTable = allSections
  .map(
    ({ group, name, text }) =>
      `<tr><td style="padding: 6px 16px 6px 0; font: 14px/20px 'DM Mono', monospace; white-space: nowrap">${name}</td><td style="padding: 6px 16px 6px 0; font-size: 14px; color: var(--color-neutral-1100)">${esc(group)}</td><td style="padding: 6px 0; font-size: 14px; line-height: 20px">${esc(text)}</td></tr>`,
  )
  .join('\n');
const guideBoard = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Guide</title>
<script src="./support.js"></script>
<link rel="stylesheet" href="ds/staunch/tokens.css">
</head>
<body>
${xdc(
  `<div style="box-sizing: border-box; width: 1440px; padding: 64px; font-family: Inter, sans-serif; color: var(--color-neutral-2200); background: var(--color-white); display: flex; flex-direction: column; gap: 14px">
<h1 style="margin: 0; font-size: 40px; line-height: 48px">How to build the new pages from existing sections</h1>
${GUIDE.map(([heading, blocks]) => `<h2 style="${GUIDE_STYLE.h2}">${esc(heading)}</h2>\n${blocks.map(guideBlock).join('\n')}`).join('\n')}
<h2 style="${GUIDE_STYLE.h2}">All sections</h2>
<table style="border-collapse: collapse; text-align: left"><tbody>
${guideTable}
</tbody></table>
</div>`,
  1440,
  GUIDE_HEIGHT,
)}`;

const libraryLabel = ({
  group,
  name,
  text,
  render,
}) => `<div style="position: relative; z-index: 5; box-sizing: border-box; padding: 20px 64px; background: var(--color-primary); color: var(--color-white); font-family: Inter, sans-serif">
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px 24px">
<span style="font-size: 24px; line-height: 32px; font-weight: 600">${name}</span>
<span style="font-size: 14px; line-height: 20px; opacity: 0.85">${esc(group)}</span>
</div>
<div style="margin-top: 4px; font-size: 14px; line-height: 20px">${esc(text)}${render ? '' : ' Not drawn here.'}</div>
<div style="margin-top: 8px; font: 13px/20px 'DM Mono', monospace; word-break: break-all">${esc(snippet(name))}</div>
</div>`;
const libraryBoard = `${head('Sections library', 1440, 'Landing')}
<body>
${xdc(
  `<div data-site="staunch" class="font-body" style="position: relative; background: var(--color-black); color: var(--color-white)">
<div style="padding: 48px 64px; font-family: Inter, sans-serif">
<h1 style="margin: 0; font-size: 40px; line-height: 48px">Sections library</h1>
<p style="margin: 12px 0 0; max-width: 880px; font-size: 16px; line-height: 26px; opacity: 0.8">Every section of the existing pages, in order, under a purple bar with its name and the line to copy into a page board. Scroll to browse. Read the Guide board for how to use them.</p>
</div>
${allSections
  .map(({ group, name, options, text }) => {
    const render = options.render !== false;
    return `${libraryLabel({ group, name, render, text })}\n${render ? snippet(name) : ''}`;
  })
  .join('\n')}
</div>`,
  1440,
  LIBRARY.h,
)}`;

const readme = `# Staunch website: new pages

Three new pages are designed here from scratch: ${PAGES.map(([, t]) => t).join(', ')}. Each has a 1440, 768 and 320 board (\`Page-<Name>-<width>.dc.html\`). They are new designs, not edits of the existing pages. When a page is done, the developer pulls these boards and builds it in the app.

The design system is the existing **Staunch** design system, copied under \`ds/staunch/\`. Its README rules (tokens, components, type, motion) all apply.

${GUIDE.map(([heading, blocks]) => `## ${heading}\n\n${blocks.map((b) => (typeof b === 'string' ? b : b.code ? FENCE + 'html\n' + b.code + '\n' + FENCE : b.list.map((i) => `- ${i}`).join('\n'))).join('\n\n')}`).join('\n\n')}

## Section reference

${SECTION_GROUPS.map(([group, list]) => `### ${group}\n\n| Name | What it is |\n|---|---|\n${list.map(([n, t]) => `| \`${n}\` | ${t} |`).join('\n')}`).join('\n\n')}

Every shared component also exists as \`Staunch.<Name>\` (\`Staunch.Button\`, \`Staunch.Card\` ...) and the design system demo sections as \`Staunch.Showcase.<Name>\`.

## Rules for Claude

- Add a section by adding its \`x-import\` line inside \`<main id="main">\` of the board, in the order asked, on every width asked. Never redraw an existing section as markup.
- Keep the head lines of a board (tokens, bundle, overrides, \`canvas-nav.js\`, the \`__STAUNCH_WIDTH__\` line), the \`data-site="staunch"\` wrapper, the navbar and footer lines, and the board's entry in \`canvas.json\`.
- Own sections: tokens only (no raw hex, no default Tailwind colour), Staunch components, content column 1240px.
- Log every change in \`CHANGELOG.md\` (DC-NNNN, never edit earlier entries).
- Developer: the repo mirror is \`design/new-pages/\`; see \`design/RUNBOOK.md\`, "New pages canvas".
`;

const files = {
  'Guide.dc.html': guideBoard,
  'Sections-Library.dc.html': libraryBoard,
  'README.md': readme,
};
for (const [key, title] of PAGES) {
  for (const width of WIDTHS) files[`Page-${key}-${width}.dc.html`] = pageBoard(key, title, width);
}
let written = 0;
for (const [name, text] of Object.entries(files)) {
  const path = join(project, name);
  if (existsSync(path) && !reset && !(docsOnly && DOC_FILES.includes(name))) continue;
  writeFileSync(path, text);
  written += 1;
}

// canvas.json: keep an existing one's keys, add what is missing. --reset also puts the boards at their starting places.
const indexPath = join(project, 'canvas.json');
const index = existsSync(indexPath)
  ? JSON.parse(readFileSync(indexPath, 'utf8'))
  : {
      v: 3,
      createdOnFiles: { at: new Date().toISOString(), v: 1 },
      title: 'Staunch Website: New pages',
    };
index.boards ??= {};
index.order ??= [];
index.notes ??= {};
index.pages ??= [];
index.launch ??= { view: 'canvas' };
const addBoard = (file, entry) => {
  index.boards[file] = reset || !index.boards[file] ? entry : index.boards[file];
  if (!index.order.includes(file)) index.order.push(file);
};
addBoard('Guide.dc.html', { expand: 'fill', h: GUIDE_HEIGHT, title: 'Guide', w: 1440, x: 0, y: 0 });
addBoard('Sections-Library.dc.html', {
  expand: 'fill',
  h: LIBRARY.h,
  is_interactive: true,
  title: 'Sections library · 1440',
  w: LIBRARY.w,
  x: LIBRARY.x,
  y: LIBRARY.y,
});
PAGES.forEach(([key, title], row) => {
  for (const width of WIDTHS) {
    addBoard(`Page-${key}-${width}.dc.html`, {
      expand: 'fill',
      h: BOARD_HEIGHT,
      is_interactive: true,
      title: `${title} · ${width}`,
      w: width,
      x: COL_X[width],
      y: ROWS_Y + row * (BOARD_HEIGHT + ROW_GAP),
    });
  }
});
index.designSystems = [
  {
    artifact: DS_ARTIFACT,
    copiedAt: new Date().toISOString(),
    namespace: 'staunch',
    title: 'Staunch',
    version: null,
  },
];
if (!docsOnly) writeFileSync(indexPath, `${JSON.stringify(index, null, 2)}\n`);
console.log(`new-pages: ${written} file(s) written, canvas.json has ${index.order.length} boards`);
