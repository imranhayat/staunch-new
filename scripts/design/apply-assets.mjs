// After a pull has saved the artifact's pictures into design/artifact/project/site-assets/, lists the files that
// differ from public/ (changed or new) and, with --write, copies them there at the same path.
//   node scripts/design/apply-assets.mjs            dry run
//   node scripts/design/apply-assets.mjs --write    copy into public/
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const from = join(root, 'design/artifact/project/site-assets');
const to = join(root, 'public');
const write = process.argv.includes('--write');

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
const sha = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');

const changed = [];
for (const file of walk(from)) {
  const rel = file.slice(from.length + 1);
  const target = join(to, rel);
  if (!existsSync(target)) changed.push({ rel, kind: 'new' });
  else if (sha(file) !== sha(target)) changed.push({ rel, kind: 'changed' });
}
for (const { rel, kind } of changed) {
  console.log(`${kind.padEnd(8)} public/${rel}`);
  if (write) {
    mkdirSync(dirname(join(to, rel)), { recursive: true });
    cpSync(join(from, rel), join(to, rel));
  }
}
console.log(
  changed.length
    ? `${changed.length} file(s) ${write ? 'copied into public/' : 'differ from public/ (run with --write to copy)'}`
    : 'site-assets/ matches public/',
);
