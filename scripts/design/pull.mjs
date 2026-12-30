// Compares the live artifact (list_files output saved to a JSON file) with the last-synced manifest and the local mirror.
//   node scripts/design/pull.mjs plan   <list.json>   what changed in the artifact since the last pull
//   node scripts/design/pull.mjs verify <list.json>   does design/artifact/ match the artifact byte for byte
//   node scripts/design/pull.mjs accept <list.json>   after a verified pull, record the artifact state as the new baseline
//   node scripts/design/pull.mjs push-plan <list.json> mirror files that differ from the artifact (the files to publish)
// Add --canvas to any command to use the page canvas (design/canvas) instead of the Design System (design/artifact).
// Add --new-pages for the new-pages canvas (design/new-pages), the same shape as the page canvas.
// The canvas mirror holds only the artboards and canvas.json; project/ds/** (a copy of the Design System) is ignored here.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const isNewPages = args.includes('--new-pages');
const isCanvas = args.includes('--canvas') || isNewPages;
const [command, listPath] = args.filter((a) => a !== '--canvas' && a !== '--new-pages');
const mirror = join(
  root,
  isNewPages ? 'design/new-pages' : isCanvas ? 'design/canvas' : 'design/artifact',
);
const manifestPath = join(
  root,
  isNewPages
    ? 'design/.sync/new-pages-manifest.json'
    : isCanvas
      ? 'design/.sync/canvas-manifest.json'
      : 'design/.sync/manifest.json',
);

const listing = JSON.parse(readFileSync(listPath, 'utf8'));
// Only the artifact's own project/ files count; the type's runtime files are not ours.
const remote = Object.fromEntries(
  listing.files
    .filter(
      (f) =>
        f.path.startsWith('project/') &&
        !f.of_type &&
        !(isCanvas && f.path.startsWith('project/ds/')),
    )
    .map((f) => [f.path, f.sha256]),
);
const sha = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');
const last = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')).files : {};

if (command === 'plan') {
  const changed = Object.keys(remote).filter((p) => last[p] && last[p] !== remote[p]);
  const added = Object.keys(remote).filter((p) => !last[p]);
  const removed = Object.keys(last).filter((p) => !remote[p]);
  console.log(JSON.stringify({ version: listing.version, changed, added, removed }, null, 2));
} else if (command === 'verify' || command === 'accept') {
  const bad = Object.entries(remote).filter(
    ([p, h]) => !existsSync(join(mirror, p)) || sha(join(mirror, p)) !== h,
  );
  if (bad.length) {
    console.error(
      `mirror differs from the artifact in ${bad.length} file(s):\n${bad.map(([p]) => `  ${p}`).join('\n')}`,
    );
    process.exit(1);
  }
  if (command === 'accept') {
    mkdirSync(dirname(manifestPath), { recursive: true });
    writeFileSync(
      manifestPath,
      `${JSON.stringify({ version: listing.version, files: remote }, null, 2)}\n`,
    );
    console.log(
      `baseline recorded at version ${listing.version} (${Object.keys(remote).length} files)`,
    );
  } else {
    console.log(`mirror matches the artifact (${Object.keys(remote).length} files)`);
  }
} else if (command === 'push-plan') {
  // Local mirror files whose hash differs from the artifact (or that it lacks): the `files` argument for publish_files.
  const walk = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
    );
  const files = walk(join(mirror, 'project'))
    .map((abs) => ({ as: abs.slice(mirror.length + 1), path: abs }))
    .filter(({ as, path }) => remote[as] !== sha(path));
  console.log(JSON.stringify(files, null, 2));
} else {
  console.error('usage: pull.mjs plan|verify|accept|push-plan <list.json>');
  process.exit(2);
}
