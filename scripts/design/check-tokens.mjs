// Fails when the design artifact's token files are out of step with the token CSS in the app.
//   node scripts/design/check-tokens.mjs
// Fix with `npm run design:tokens` (code changed) or, when a designer's tokens.json is waiting, `npm run design:apply`.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const tmp = mkdtempSync(join(tmpdir(), 'staunch-token-check-'));
let drift = [];
try {
  execFileSync('node', [join(root, 'scripts/design/export-tokens.mjs'), '--out', tmp], {
    stdio: 'ignore',
  });
  for (const file of ['tokens.json', 'tokens.css']) {
    const mirror = join(root, 'design/artifact/project', file);
    if (
      !existsSync(mirror) ||
      readFileSync(mirror, 'utf8') !== readFileSync(join(tmp, file), 'utf8')
    ) {
      drift.push(file);
    }
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
if (drift.length) {
  console.error(
    `design/artifact/project/${drift.join(' and ')} differ from the token CSS in app/shared/styles/tokens.\n` +
      'Code changed:            npm run design:tokens\n' +
      'A designer change waits: npm run design:apply (dry run), then npm run design:apply -- --write',
  );
  process.exit(1);
}
console.log('design tokens match the app token CSS');
