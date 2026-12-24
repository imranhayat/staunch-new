// Writes components/<Name>/README.md and preview.html for every shared/ui folder that has a showcase section,
// then lists those components in the bundle's `@ds-bundle` header. Run after build-bundle.mjs.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { hookCoverage, inspectBundle } from './smoke.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const project = join(root, 'design/artifact/project');
const compDir = join(project, 'components');
const uiDir = join(root, 'app/shared/ui');
const sectionsDir = join(root, 'app/features/design-system/components/sections');

const GROUPS = {
  Actions: ['button', 'link', 'toggle', 'toggle-group', 'copy-input'],
  'Forms and inputs': [
    'input',
    'textarea',
    'checkbox',
    'radio',
    'switch',
    'slider',
    'select',
    'field',
    'label',
    'otp',
    'phone-input',
    'country-select',
    'combobox',
    'multi-select',
    'date-picker',
    'time-range-picker',
    'file-uploader',
    'image-uploader',
    'search',
    'input-clear',
    'input-helper',
    'password-rules',
    'choice-card',
    'choice-list',
    'dropdown',
    'segmented',
  ],
  Navigation: [
    'tabs',
    'tab-row',
    'tab-count',
    'sub-nav',
    'breadcrumb',
    'pagination',
    'sidebar',
    'stepper',
    'command',
    'top-bar',
    'form-page-header',
  ],
  Overlays: [
    'dialog',
    'drawer',
    'sheet',
    'popover',
    'tooltip',
    'hover-card',
    'dropdown-menu',
    'context-menu',
    'toast',
  ],
  Feedback: [
    'alert',
    'banner',
    'badge',
    'chip',
    'tag',
    'progress',
    'progress-circle',
    'skeleton',
    'spinner',
    'empty-state',
    'status-dots',
  ],
  'Data display': [
    'table',
    'list',
    'tree',
    'stat',
    'stat-icon',
    'summary-card',
    'key-value-list',
    'bar-list',
    'chart',
    'timeline',
    'avatar',
    'avatar-group',
    'calendar',
    'date-tile',
    'event-chip',
    'detail-panel',
    'truncated-text',
    'kbd',
  ],
  Layout: [
    'card',
    'accordion',
    'collapsible',
    'divider',
    'separator',
    'scroll-area',
    'resizable',
    'aspect-ratio',
    'group-container',
    'page-layout',
    'carousel',
    'sortable',
    'crud',
    'icon-tile',
  ],
  Brand: ['brand-logo', 'icons', 'theme-toggle', 'Typography'],
  Motion: ['motion'],
};
const groupOf = (dir) =>
  Object.entries(GROUPS).find(([, dirs]) => dirs.includes(dir))?.[0] ??
  (/^motion/.test(dir) ? 'Motion' : /^case-study/.test(dir) ? 'Case study' : 'Components');
const FOUNDATIONS = new Set(['typography', 'colors', 'tokens']);

/** Page nav labels (`id` -> `label`) so each entry carries the title the design-system page shows. */
const navLabels = Object.fromEntries(
  [
    ...readFileSync(join(root, 'app/features/design-system/constants.ts'), 'utf8').matchAll(
      /\{ id: '([\w-]+)', label: '([^']+)'/g,
    ),
  ].map((m) => [m[1], m[2]]),
);
const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/** Names a ui folder's index exports as values (not types). */
function exportsOf(dir) {
  const file = ['index.ts', 'index.tsx'].map((f) => join(uiDir, dir, f)).find(existsSync);
  if (!file) return [];
  const src = readFileSync(file, 'utf8');
  const names = new Set();
  for (const m of src.matchAll(/export\s+(?!type\b)\{([^}]*)\}/g)) {
    for (const part of m[1].split(',')) {
      const name = part
        .replace(/\btype\s+\w+/, '')
        .split(/\s+as\s+/)
        .pop()
        .trim();
      if (name) names.add(name);
    }
  }
  return [...names];
}

/** Section title and description from the showcase file, when the file spells them as plain strings. */
function sectionCopy(dir) {
  const file = [`${dir}.tsx`, join(dir, 'index.tsx')]
    .map((f) => join(sectionsDir, f))
    .find(existsSync);
  if (!file) return {};
  const src = readFileSync(file, 'utf8');
  const title = src.match(/<ComponentSection[^>]*?\btitle="([^"]+)"/s)?.[1];
  const description =
    src.match(/<ComponentSection[^>]*?\bdescription="([^"]+)"/s)?.[1] ??
    src.match(/<ComponentSection[^>]*?\bdescription=\{?'([^']+)'\}?/s)?.[1];
  return { title, description };
}

/** Leading doc comment of the first exported component in the ui folder, if any. */
function docComment(dir) {
  const folder = join(uiDir, dir);
  for (const f of readdirSync(folder).filter((n) => n === `${dir}.tsx`)) {
    const src = readFileSync(join(folder, f), 'utf8');
    const m = src.match(/\/\*\*((?:(?!\*\/)[\s\S])*)\*\/\s*\nexport (?:function|const) [A-Z]/);
    if (m) return m[1].replace(/^\s*\* ?/gm, '').trim();
  }
  return '';
}

const probe = await inspectBundle();
const available = new Set(probe.names);
const coverage = await hookCoverage();

// Remove folders written by an earlier run (keeps hand-written READMEs: they have no `<!-- generated -->` marker).
for (const name of existsSync(compDir) ? readdirSync(compDir) : []) {
  const readme = join(compDir, name, 'README.md');
  if (existsSync(readme) && readFileSync(readme, 'utf8').includes('<!-- generated -->')) {
    rmSync(join(compDir, name), { recursive: true, force: true });
  }
}

const OVERRIDES = '<link rel="stylesheet" href="../../overrides.css">';
const documented = [];
const hooks = {};
// One entry per section of the design-system page (a section file may export `XSection`, `XSections` or `XDemo`).
for (const section of probe.sections) {
  const name = section.replace(/Sections$/, 's').replace(/(Section|Demo)$/, '');
  const dir = kebab(name);
  const isUi = existsSync(join(uiDir, dir)) && available.has(name);
  const out = join(compDir, name);
  if (
    existsSync(join(out, 'README.md')) &&
    !readFileSync(join(out, 'README.md'), 'utf8').includes('<!-- generated -->')
  ) {
    documented.push(name); // hand-written README (Button): keep it, and its preview
    hooks[name] = coverage[section] ?? [];
    continue;
  }
  mkdirSync(out, { recursive: true });
  const { title: sectionTitle, description } = sectionCopy(dir);
  const title = navLabels[dir] ?? sectionTitle ?? name;
  const comment = isUi ? docComment(dir) : '';
  const exported = isUi ? exportsOf(dir).filter((n) => /^[A-Z]/.test(n)) : [];
  const seen = coverage[section] ?? [];
  hooks[name] = seen;
  const own = seen.includes(name);
  const others = seen.filter((h) => h !== name);
  const hookLine = own
    ? `\n**Override hook.** \`.ds-c-${name}\`. A rule under \`/* ${name} */\` in \`overrides.css\` restyles it on every page that uses it.${others.length ? ` This preview also contains ${others.map((h) => `\`.ds-c-${h}\``).join(', ')}.` : ''}`
    : `\n**Override hook.** ${isUi ? `\`.ds-c-${name}\` did not appear in this preview: either it only renders when opened or running, or it does not take a class on its root.` : 'This section is made of other components.'}${others.length ? ` Hooks present: ${others.map((h) => `\`.ds-c-${h}\``).join(', ')}.` : ''} Change it through the tokens, or ask the developer.`;
  const readme = [
    '<!-- generated -->',
    `${title}${description ? `: ${description}` : '.'}`,
    comment && comment !== description ? `\n${comment}` : '',
    isUi
      ? `\n**Exports.** ${exported.length ? exported.map((n) => `\`${n}\``).join(', ') : `\`${name}\``}, all on \`window.Staunch\`.`
      : `\n**Preview.** \`Staunch.Showcase.${section}\`, the same section the app's design-system page renders.`,
    hookLine,
    `\n**Source.** \`${isUi ? `app/shared/ui/${dir}` : `app/features/design-system/components/sections/${dir}`}\`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.`,
  ]
    .filter(Boolean)
    .join('\n');
  writeFileSync(join(out, 'README.md'), `${readme}\n`);
  const height = /^(table|crud|sidebar|chart|motion|list|tree|token|colors|typography)/.test(dir)
    ? 520
    : 360;
  const group = FOUNDATIONS.has(dir) ? 'Foundations' : groupOf(dir);
  writeFileSync(
    join(out, 'preview.html'),
    `<!-- @dsCard group="${group}" height=${height} subtitle="${title.replace(/"/g, '')}" -->
${OVERRIDES}
<div id="root" style="padding:16px"></div>
<script>
  window.__STAUNCH_ASSETS__ = '../../site-assets/';
  ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(window.Staunch.Showcase.${section}));
</script>
`,
  );
  documented.push(name);
}
writeFileSync(join(root, 'design/.sync/hook-coverage.json'), `${JSON.stringify(hooks, null, 2)}\n`);

// The header lists documented components; the page needs the bundle to say which ones it carries.
const bundlePath = join(compDir, 'bundle.js');
const js = readFileSync(bundlePath, 'utf8').replace(/^\/\* @ds-bundle:.*\*\/\n/, '');
const header = `/* @ds-bundle: ${JSON.stringify({ format: 4, namespace: 'Staunch', components: [...new Set(documented)].sort().map((n) => ({ name: n })) })} */\n`;
writeFileSync(bundlePath, header + js);
const hooked = Object.entries(hooks).filter(([n, h]) => h.includes(n)).length;
console.log(`documented ${documented.length} entries; ${hooked} carry their own override hook`);
console.log(
  'without own hook:',
  Object.entries(hooks)
    .filter(([n, h]) => !h.includes(n))
    .map(([n]) => n)
    .join(' '),
);
