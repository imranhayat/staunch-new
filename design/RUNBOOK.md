# Design artifact runbook

How the two Claude artifacts and this repo stay in step. Spec: `specs/024-claude-design-artifact-sync/`.

| Artifact | What it holds | Slug |
| --- | --- | --- |
| Design System | tokens, `overrides.css`, every component of the design-system page (README + preview), all of `public/images|logos|icons|videos` as `site-assets/`, the compiled bundle | `ccf4bd16-35b2-4304-b34a-1e9ebda82762` |
| Canvas (pages) | 13 marketing pages and an asset browser board: one 1440 artboard each, built from the bundle; a copy of the pictures the pages draw | `1cdeddcf-fb9d-4efb-829d-b4c0fed2b560` |

Repo side: `scripts/design/` (tools), `design/artifact/` and `design/canvas/` (git mirrors), `design/.sync/` (baselines). Generated and not committed: `bundle.js`, `bundle.css`, `site-assets/`, `fonts/` (rebuilt by `npm run design:build`).

## What a designer can change, and where it lands

| Change | Written in the artifact | Lands in the repo |
| --- | --- | --- |
| Colour, radius, shadow, size, spacing, font | `tokens.json` | `npm run design:apply -- --write` edits `app/shared/styles/tokens/palette.css` |
| Look of one component (everywhere) | a block in `overrides.css` using `.ds-c-<Name>` | developer turns the block into component code, then deletes it from the mirror |
| A picture | the file at the same path under `site-assets/` | `npm run design:apply-assets -- --write` copies it to `public/` |
| Page layout | an artboard (links between pages follow the app's routes via `canvas-nav.js`) | developer translates it into the page TSX |
| New component or behaviour | a change request in `CHANGELOG.md` | developer builds it |

Not carried: type sizes inside compiled components (type edits change previews only), motion timing, gradients, 14 shadows built with `color-mix`.

## Pull (artifact to repo)

1. Branch `feature/design-sync-<date>`.
2. List the artifact (`list_files`), save the JSON, run `npm run design:plan -- <list.json>` (add `--canvas` after `pull.mjs` for the canvas: `node scripts/design/pull.mjs plan --canvas <list.json>`). It prints changed, added and removed files since the last baseline.
3. Read the changed files with `read_file` (`paths` saves binaries) and write them into `design/artifact/project/` (or `design/canvas/project/`) at the same paths. Read `CHANGELOG.md` first: it says why.
4. `npm run design:verify -- <list.json>` must say the mirror matches. If not, a file was missed.
5. Apply: tokens `npm run design:apply` (dry run), then `-- --write`; pictures `npm run design:apply-assets -- --write`; `overrides.css` blocks and artboards by hand.
6. `npm run design:build`, `npm run design:check`, `npm run typecheck`, `npm run lint`. Look at the pages.
7. `node scripts/design/pull.mjs accept <list.json>`, commit (`feat(design-system): ...`, one line, no AI trailer), open the PR.

## Push (repo to artifact)

1. `npm run design:build` then `npm run design:check`.
2. List the artifact, `npm run design:push-plan -- <list.json>`. If the live artifact has files changed since the baseline (`design:plan` is not empty), pull first. Never overwrite designer work.
3. Copy the files to short real paths (symlinks are refused) and `publish_files` in `patch` mode, at most 256 files and 32 MiB per call, `index` (`design-system.json`) last.
4. The canvas has a 512-file cap: it carries only the pictures its pages draw (`design/.sync/used-assets.json`), no videos. Publish `design/canvas/project/*` and `design/.cache/canvas-ds/**` as `project/ds/staunch/**`.
5. List again, `design:verify`, then `accept`. Do the same for the canvas with `--canvas`.

## New pages canvas

A second canvas, "Staunch Website: New pages" (slug `535c6a48-6fd8-47d4-9538-4332b22d4f73`, link `BJ3FJMRMAo1kHwJseuWZ1C`), is where designers draw three pages from scratch: Web app development, Mobile app development and Custom software development, each at 1440, 768 and 320. It does not change the existing pages.

- **Mirror:** `design/new-pages/project/` (boards, `canvas.json`, `README.md`, `CHANGELOG.md`). The design system copy under `project/ds/staunch/` is not mirrored; it is `design/.cache/canvas-ds/` published as is, with `canvas-nav.js` set to `{"routes":{},"keys":[]}` (no page links to other artboards).
- **Reusable sections:** the bundle exposes `Staunch.Sections.<Name>` (`scripts/design/sections-entry.tsx`, wired in `bundle-entry.tsx`): the page sections of Home, AI, Healthtech, Edtech, Proptech and About us, plus `SiteNavbar` and `SiteFooter`. Add a section there when a new page needs another one. They carry the content of the page they come from. The `Sections-Library` board draws all of them under their names, and the `Guide` board and `README.md` explain to designers how to add one to a page; both are generated from `scripts/design/new-pages-content.mjs`.
- **Boards:** `node scripts/design/build-new-pages.mjs` writes the starter boards and `canvas.json` (it never overwrites a file that exists; `--reset` rewrites the guide, library, README, boards and positions). Boards load the same `ds/staunch/*` files as the page canvas and wrap `Sections.SiteNavbar`, an empty `<main>` and `Sections.SiteFooter`.
- **Pull:** list the artifact, then `node scripts/design/pull.mjs plan --new-pages <list.json>`; read the changed boards and `CHANGELOG.md` (DC-NNNN entries), build the page in the app, mark the entries `landed`, then `verify` and `accept` with `--new-pages`. Baseline: `design/.sync/new-pages-manifest.json`.
- **Push:** after `npm run design:build`, publish the changed `ds/staunch/**` files and the mirror files with `publish_files` (patch). Cap: 512 files; the canvas holds 467.

## Guardrails

- CI: `.github/workflows/design-tokens.yml` runs `npm run design:check-tokens` on pull requests that touch tokens or `scripts/design/`.
- A page or component that renders empty or throws fails `npm run design:check` (129 renders).
- No secrets in `design/`: nothing reads `.env*`.
- Rollback: the mirror is the history. Republish the mirror's files; hashes match the version recorded in `design/.sync/`.

## Known limits

- The canvas copy of pictures is a snapshot. After a picture changes in the Design System, copy it to the same path under the canvas `ds/staunch/site-assets/` or the artboards keep the old one.
- Components whose root does not take a class (`design/.sync/hook-coverage.json` lists them) cannot be restyled through `overrides.css`.
- The artifact pages were not opened by the developer in a browser session; the checks run on `file://` with the artifact's own canvas runtime.
