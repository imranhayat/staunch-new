// Reads app/shared/styles/tokens/*.css and writes the Design System artifact's tokens.json,
// plus a coverage report listing what could not be mapped and why.
// Usage: node scripts/design/export-tokens.mjs
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const tokenDir = join(root, 'app/shared/styles/tokens');
const outIndex = process.argv.indexOf('--out');
const outDir = outIndex > 0 ? process.argv[outIndex + 1] : join(root, 'design/artifact/project');
const syncDir = outIndex > 0 ? join(outDir, '.sync') : join(root, 'design/.sync');

const read = (file) => readFileSync(join(tokenDir, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

/** Innermost `selector { declarations }` blocks. Nested @media wrappers are skipped. */
function blocksOf(css) {
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => ({
    selector: selector.trim(),
    decls: [...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [
      name,
      value.replace(/\s+/g, ' ').trim(),
    ]),
  }));
}

const themeDecls = (file) =>
  blocksOf(read(file))
    .filter((b) => b.selector.startsWith('@theme'))
    .flatMap((b) => b.decls)
    .filter(([name]) => !name.endsWith('-*'));

const coverage = {};
const note = (file, kind, name, reason) => {
  const c = (coverage[file] ??= { mapped: 0, dropped: [] });
  if (kind === 'ok') c.mapped += 1;
  else c.dropped.push({ name, reason });
};

const NAME_OK = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/;
const HEX = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const LENGTH = /^-?\d*\.?\d+(px|rem|em|%)?$/;
const used = new Set();
const claim = (file, name) => {
  if (!NAME_OK.test(name)) return (note(file, 'drop', name, 'invalid name'), false);
  if (used.has(name)) return (note(file, 'drop', name, 'duplicate name'), false);
  used.add(name);
  return true;
};

// Colours
const palette = new Map(themeDecls('palette.css').filter(([n]) => n.startsWith('--color-')));
const colorTokens = new Map();
for (const [name, value] of palette) {
  const short = name.slice(2);
  const alias = /^var\(--color-([\w-]+)\)$/.exec(value);
  if (!HEX.test(value) && !alias) {
    note('palette.css', 'drop', name, `not a hex colour or alias: ${value}`);
  } else if (claim('palette.css', short)) {
    const usage = alias ? 'Named role. Use this name, not the numbered step.' : 'Palette colour.';
    colorTokens.set(short, {
      name: short,
      value: alias ? `{color-${alias[1]}}` : value.toLowerCase(),
      usage,
    });
    note('palette.css', 'ok');
  }
}

const aliasOf = (value) => {
  const m = /^var\(--([\w-]+)\)$/.exec(value);
  return m ? `{${m[1]}}` : null;
};
const lightBlock = blocksOf(read('theme-colors.css')).find((b) =>
  b.selector.includes("[data-theme='light']"),
);
const darkBlock = blocksOf(read('theme-colors-dark.css')).find(
  (b) => b.selector.includes("[data-theme='dark']") && !b.selector.includes(':not('),
);
const dark = new Map(darkBlock.decls);
const semantic = [];
for (const [name, lightValue] of lightBlock.decls) {
  const short = name.slice(2);
  const resolve = (value, theme) => {
    if (HEX.test(value)) return value.toLowerCase();
    const alias = aliasOf(value);
    if (alias) return alias;
    note('theme-colors.css', 'drop', `${name} (${theme})`, `unsupported value: ${value}`);
    return null;
  };
  const light = resolve(lightValue, 'light');
  const dk = dark.has(name) ? resolve(dark.get(name), 'dark') : light;
  if (!light || !dk) continue;
  if (!claim('theme-colors.css', short)) continue;
  semantic.push({
    name: short,
    value: { light, dark: dk },
    usage: 'Semantic role that switches with the theme.',
  });
  note('theme-colors.css', 'ok');
}

// Aliases must point at tokens that exist
const colorNames = new Set([...colorTokens.keys(), ...semantic.map((t) => t.name)]);
const dangling = (v) =>
  typeof v === 'string' && v.startsWith('{') && !colorNames.has(v.slice(1, -1));
const colorList = [...colorTokens.values(), ...semantic].filter((t) => {
  const values = typeof t.value === 'string' ? [t.value] : Object.values(t.value);
  const bad = values.find(dangling);
  if (bad) note('theme-colors.css', 'drop', t.name, `alias of a missing token: ${bad}`);
  return !bad;
});

// Everything else resolves var() to its literal value, because only colours may alias.
const literals = new Map();
for (const file of ['palette.css', 'spacing.css', 'shadow.css', 'radius.css', 'typography.css'])
  for (const [n, v] of themeDecls(file)) literals.set(n, v);
const resolveVars = (value, depth = 0) =>
  depth > 8
    ? value
    : value.replace(/var\((--[\w-]+)\)/g, (m, n) =>
        literals.has(n) ? resolveVars(literals.get(n), depth + 1) : m,
      );

const simpleFamily = (file, prefix, keep = () => true) => {
  const tokens = [];
  for (const [name, raw] of themeDecls(file)) {
    if (!name.startsWith(prefix) || !keep(name)) continue;
    const value = resolveVars(raw);
    if (!LENGTH.test(value)) {
      note(file, 'drop', name, `unsupported value: ${value}`);
    } else if (claim(file, name.slice(2))) {
      tokens.push({ name: name.slice(2), value, usage: `From ${file}.` });
      note(file, 'ok');
    }
  }
  return tokens;
};

const spacing = [
  ...simpleFamily('spacing.css', '--size-'),
  ...simpleFamily('spacing.css', '--spacing-control-xl'),
  ...[...read('spacing.css').matchAll(/--(space-\d+):\s*(\d+px)/g)].flatMap(([, name, value]) =>
    claim('spacing.css', name)
      ? (note('spacing.css', 'ok'), [{ name, value, usage: 'Space scale.' }])
      : [],
  ),
];
const radius = simpleFamily('radius.css', '--radius-');
const blur = simpleFamily('blur.css', '--blur-');
const breakpoint = simpleFamily('breakpoint.css', '--breakpoint-');

const shadow = [];
for (const [name, raw] of themeDecls('shadow.css')) {
  const value = resolveVars(raw).replace(
    /var\(--color-([\w-]+)\)/g,
    (m, c) => palette.get(`--color-${c}`) ?? m,
  );
  if (/var\(|color-mix|url\(/.test(value)) {
    note('shadow.css', 'drop', name, `unresolved: ${raw.slice(0, 60)}`);
  } else if (claim('shadow.css', name.slice(2))) {
    shadow.push({ name: name.slice(2), value, usage: 'Shadow.' });
    note('shadow.css', 'ok');
  }
}

// Type
const typeDecls = themeDecls('typography.css');
const families = {};
for (const [name, value] of typeDecls)
  if (/^--font-(sans|mono|display)$/.test(name)) families[name.slice(7)] = resolveVars(value);
const styles = [];
for (const [name, value] of typeDecls) {
  const m = /^--text-([\w-]+)$/.exec(name);
  if (!m || name.includes('--line') || name.includes('--letter')) continue;
  const get = (suffix) => typeDecls.find(([n]) => n === `${name}--${suffix}`)?.[1];
  if (!LENGTH.test(value)) {
    note('typography.css', 'drop', name, `unsupported value: ${value}`);
    continue;
  }
  const style = { name: m[1], fontSize: value, lineHeight: get('line-height') };
  const tracking = get('letter-spacing');
  if (tracking) style.letterSpacing = tracking;
  styles.push(style);
  note('typography.css', 'ok');
}
const responsive = [
  ...read('typography.css').matchAll(/@media[^{]+\{\s*:root\s*\{([^}]*)\}/g),
].reduce((n, [, body]) => n + [...body.matchAll(/--text-[\w-]+:/g)].length, 0);
note(
  'typography.css',
  'drop',
  `${responsive} responsive overrides`,
  'mobile sizes live in @media blocks; not represented in tokens.json',
);

const zIndex = simpleFamily('z-index.css', '--z-');
for (const [name] of themeDecls('timing.css'))
  note('timing.css', 'drop', name, 'no motion family in tokens.json');
for (const [name] of themeDecls('gradients.css'))
  note('gradients.css', 'drop', name, 'gradients have no token family');

// Fonts: every @font-face in fonts.css becomes a type.fonts entry, and its file is copied next to tokens.json.
const fonts = [
  ...readFileSync(join(root, 'app/shared/styles/fonts.css'), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .matchAll(/@font-face\s*\{([^}]*)\}/g),
].map(([, body]) => {
  const pick = (re) => re.exec(body)?.[1];
  const file = pick(/url\(['"]?\/(fonts\/[^'")]+)['"]?\)/);
  mkdirSync(join(outDir, 'fonts'), { recursive: true });
  copyFileSync(join(root, 'public', file), join(outDir, file));
  return {
    family: pick(/font-family:\s*['"]?([^'";]+)['"]?/),
    file,
    weight: pick(/font-weight:\s*([^;]+);/).trim(),
    style: pick(/font-style:\s*([^;]+);/).trim(),
  };
});

const tokens = {
  name: 'Staunch',
  version: 1,
  color: {
    themes: [
      { id: 'light', name: 'Light' },
      { id: 'dark', name: 'Dark' },
    ],
    tokens: colorList,
  },
  type: {
    fonts,
    families,
    groups: [{ name: 'Text scale', family: 'sans', styles }],
  },
  spacing: { tokens: spacing },
  radius: { tokens: radius },
  shadow: { tokens: shadow },
  blur: { tokens: blur },
  breakpoint: { tokens: breakpoint },
  zIndex: { tokens: zIndex },
};

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'tokens.json'), `${JSON.stringify(tokens, null, 2)}\n`);
mkdirSync(syncDir, { recursive: true });
writeFileSync(join(syncDir, 'token-coverage.json'), `${JSON.stringify(coverage, null, 2)}\n`);

console.log('file'.padEnd(20), 'mapped'.padStart(7), 'dropped'.padStart(8));
for (const [file, c] of Object.entries(coverage))
  console.log(file.padEnd(20), String(c.mapped).padStart(7), String(c.dropped.length).padStart(8));

// tokens.css, laid out the way the Design System page compiles tokens.json (see its format.md).
const toCss = (value) => (value.startsWith('{') ? `var(--${value.slice(1, -1)})` : value);
const themed = (token, theme) =>
  typeof token.value === 'string' ? token.value : token.value[theme];
const lines = (items, theme) => items.map((t) => `  --${t.name}: ${toCss(themed(t, theme))};`);
const css = [
  '/* Staunch — generated from tokens.json */',
  ...fonts.map(
    (f) =>
      `@font-face { font-family: "${f.family}"; src: url("${f.file}") format("woff2"); font-weight: ${f.weight}; font-style: ${f.style}; font-display: swap; }`,
  ),
  ':root, [data-theme="light"] {',
  ...lines(colorList, 'light'),
  ...lines(shadow, 'light'),
  '}',
  '[data-theme="dark"] {',
  ...lines(
    colorList.filter((t) => typeof t.value !== 'string'),
    'dark',
  ),
  '}',
  ':root {',
  ...[spacing, radius, blur, zIndex, breakpoint].flatMap((family) => lines(family, 'light')),
  ...Object.entries(families).map(([key, stack]) => `  --font-${key}: ${stack};`),
  '}',
  '',
].join('\n');
writeFileSync(join(outDir, 'tokens.css'), css);
writeFileSync(
  join(syncDir, 'token-names.json'),
  `${JSON.stringify(
    [...colorList, ...shadow, ...spacing, ...radius, ...blur, ...zIndex, ...breakpoint].map(
      (t) => t.name,
    ),
    null,
    0,
  )}\n`,
);
