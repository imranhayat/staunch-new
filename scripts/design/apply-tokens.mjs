// Applies a designer's tokens.json (from the pulled mirror) to the app's token CSS.
// It exports the tokens the code has today, compares them name by name, and rewrites the changed palette colours in palette.css.
//   node scripts/design/apply-tokens.mjs            dry run: prints what would change
//   node scripts/design/apply-tokens.mjs --write    applies it
// Anything it cannot write back yet (other families, semantic aliases) is listed as "needs manual work".
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const write = process.argv.includes('--write');
const designerTokens = JSON.parse(
  readFileSync(join(root, 'design/artifact/project/tokens.json'), 'utf8'),
);

const tmp = mkdtempSync(join(tmpdir(), 'staunch-tokens-'));
execFileSync('node', [join(root, 'scripts/design/export-tokens.mjs'), '--out', tmp], {
  stdio: 'ignore',
});
const codeTokens = JSON.parse(readFileSync(join(tmp, 'tokens.json'), 'utf8'));
rmSync(tmp, { recursive: true, force: true });

const flat = (tokens) => {
  const out = new Map();
  for (const [family, body] of Object.entries(tokens)) {
    for (const t of body?.tokens ?? []) out.set(`${family}:${t.name}`, JSON.stringify(t.value));
    if (family === 'type')
      for (const g of body.groups)
        for (const s of g.styles) out.set(`type:${s.name}`, JSON.stringify(s));
  }
  return out;
};
const code = flat(codeTokens);
const designer = flat(designerTokens);

const changes = [];
for (const [key, value] of designer)
  if (code.has(key) && code.get(key) !== value)
    changes.push({ key, from: code.get(key), to: value });
const added = [...designer.keys()].filter((k) => !code.has(k));
const removed = [...code.keys()].filter((k) => !designer.has(k));

const palettePath = join(root, 'app/shared/styles/tokens/palette.css');
let palette = readFileSync(palettePath, 'utf8');
const manual = [];
for (const { key, from, to } of changes) {
  const [family, name] = key.split(':');
  const isHex = /^"#[0-9a-f]{3,8}"$/i.test(to) && /^"#[0-9a-f]{3,8}"$/i.test(from);
  const re = new RegExp(`(--${name}:\\s*)${JSON.parse(from)}(\\s*;)`);
  if (family === 'color' && isHex && re.test(palette)) {
    palette = palette.replace(re, `$1${JSON.parse(to)}$2`);
    console.log(`palette.css  --${name}: ${JSON.parse(from)} -> ${JSON.parse(to)}`);
  } else {
    manual.push(`${key}: ${from} -> ${to}`);
  }
}
if (write) writeFileSync(palettePath, palette);
if (manual.length) console.log(`needs manual work (${manual.length}):\n  ${manual.join('\n  ')}`);
if (added.length)
  console.log(
    `new in the design (${added.length}), needs your approval to add:\n  ${added.join('\n  ')}`,
  );
if (removed.length)
  console.log(
    `missing from the design (${removed.length}), not removed:\n  ${removed.join('\n  ')}`,
  );
if (!changes.length && !added.length && !removed.length)
  console.log('tokens already match the design');
console.log(write ? 'written.' : 'dry run, nothing written (use --write).');
