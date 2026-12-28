# Prompt: build a Claude design-artifact sync for this app

Paste everything below the line into Claude Code, opened at the root of the app repo. Replace the `<...>` placeholders first (or let Claude fill them from the repo and confirm).

---

## Goal

Build a **Claude design artifact** that holds this app's whole UI in React, with a **design system as the single source of truth**, so that:

1. Designers get a link (no server, no code visible) and change the design by chatting with Claude: prompts, screenshots, "make the hero button bigger on mobile".
2. Claude edits the artifact and keeps a record of what changed.
3. A developer runs one command to see the designer's changes as a diff against the repo, applies them to the app source, and pushes to GitHub.
4. Changing a design-system token, component look, or asset in the artifact changes every page that uses it.

Two private artifacts hold it, and the repo keeps a mirror of both:

- **Design System artifact** (type "Design System"): tokens, the component library as cards, docs for designers, all pictures/logos/icons/videos, the compiled component bundle.
- **Design canvas artifact** ("pages"): one 1440px artboard per page, plus an asset browser board.

## How to work

- Follow the repo's own rules first (CLAUDE.md, AGENTS.md, `.claude/rules`). If it uses spec-driven development, write a spec folder (`specs/NNN-claude-design-artifact-sync/{spec,plan,tasks}.md`) before code, with a Phase 0 spike, then phases. The spec's status stops at `human-review`; only the named approver sets `done`.
- Make a todo list. Work in phases. After each phase verify, then continue. Do not stop to ask unless a decision is genuinely the user's (see "Ask first" at the end).
- Never read `.env*`, keys, credentials or secrets. Never start or restart the dev server and never open localhost in a browser tool; test with `file://` pages or Playwright routing a fake `https://x.test/` origin to local files.
- Do not commit until asked. When asked: new branch `feature/...` if on the default branch, run lint and typecheck first, one-line Conventional Commit, no AI attribution trailer, then push.
- Keep files under about 300 lines, no secrets in artifacts, no GitHub tokens, nothing public. The artifacts start private; do not share them.

## Phase 0: spike (prove the three risky things before building)

Use the artifact tools (`list_types`, `describe_type`, `describe_capabilities`, `create_from_type`, `list_files`, `read_file`, `publish_files`, `edit_version`; call `guide` first). Read each type's `SKILL.md` via `read_file path "SKILL.md"` and the canvas format rules.

1. Create both artifacts from their types. Record slugs, URLs, caps (file counts, MiB, per-call limits) in a memory/notes file. Known limits from the first build: Design System about 4,080 files / 256 MiB; Canvas 512 files / 256 MiB, 32 MiB per call.
2. Prove a **component from the real app renders** on the canvas: bundle one real component (Button) into a global (`window.<Ns>`) and show it with `<x-import component-from-global-scope="<Ns>.Button">`.
3. Prove the **sync loop**: publish a file, edit it in the artifact, list files, detect the change by hash in the repo, apply it back.
4. Write down what the platform does not allow and design around it (see "Platform facts").

## Phase 1: tokens as the source of truth

- `scripts/design/export-tokens.mjs`: read the app's token CSS (palette, semantic theme colours light/dark, typography, radius, spacing, shadow, breakpoints, etc.) and write `design/artifact/project/tokens.json` + `tokens.css`. The CSS must use the app's real variable names so components render identically.
- `scripts/design/apply-tokens.mjs` (`npm run design:apply`): the reverse. Read the artifact's `tokens.json`, show a diff against the repo token files, and with `--write` update them. Only tokens listed in `tokens.json` are designer-editable. Things that cannot round-trip (motion timing, gradients, `color-mix` shadows, text-size scale if the app generates it) stay code-owned; say so in the docs.
- `scripts/design/check-tokens.mjs`: fail when a token name in the repo and in `tokens.json` drift. Add it to CI (`.github/workflows/design-tokens.yml`, action versions pinned to the SHAs the repo's other workflows use).
- Honour the repo's token rules (no raw hex in components, etc.). Document tokens in the Design System README so Claude edits `tokens.json`, never component CSS.

## Phase 2: the component bundle

`scripts/design/build-bundle.mjs` (Vite config in `scripts/design/vite.bundle.config.ts`): bundle the app's shared UI components, the design-system showcase sections and every page into one IIFE `components/bundle.js` + `bundle.css` exposing `window.<Ns>` with `<Ns>.<ComponentName>`, `<Ns>.Showcase.<Section>` and `<Ns>.Pages.<PageKey>`.

The canvas runs **React 18** while the app may use React 19 and Router/other libs. Handle it in the bundle, not the app:
- classic JSX runtime shim, `require` shim, polyfills for `use`/`useOptimistic` and anything else the build fails on, rewrite `Context.Provider` usage if needed, wrap pages with a memory router and any URL-state adapter (nuqs etc.), React supplied as a global.
- Pages must render with no network and no backend: stub/mocks only inside the bundle entry.
- Strip app-only token declarations that the artifact's `tokens.css` already provides.
- Smoke test every export: render it in Playwright against the local bundle, fail on console errors (`smoke.mjs`).
- The bundle and its CSS are **generated and git-ignored**; designers never edit them. The Design System README must say so.

**Component override hook** (so designers restyle one component everywhere without touching code): `ds-hooks.ts` wraps `window.React.createElement`; for registered shared-UI component functions it appends the class `ds-c-<Name>` to `className` (skip non-string classNames; add no wrapper DOM). Register every component export in the bundle entry. Designers then write rules in an unlayered `overrides.css` loaded after `bundle.css`: `.ds-c-Button{...}` hits every Button on every page; `[data-page="Landing"] .ds-c-Button{...}` limits it to one page (each artboard sets `document.documentElement.dataset.page`). Test propagation: one rule must restyle all showcase instances and all page instances; a page-scoped rule must touch only that page. Record which components do not carry their own hook (wrapper components, portals that render only when open) in `design/.sync/hook-coverage.json` and say so in the docs; do not claim coverage you did not measure.

## Phase 3: Design System docs and cards

`scripts/design/build-docs.mjs`: one card per showcase section: `components/<Name>/README.md` (generated marker `<!-- generated -->`, title, description, exports, hook class, source path) and `preview.html` that starts with `<!-- @dsCard group="<Group>" height=NNN subtitle="<Name>" -->`, links `../../overrides.css`, sets `window.__<NS>_ASSETS__ = '../../site-assets/'`, and renders `Showcase.<Section>` with the host-provided React. Re-running removes only generated entries; hand-written READMEs (no marker) are kept. Write the top-level `README.md` (rules for Claude: edit tokens or overrides.css, never bundle.js; replace assets at the same path; check every page at desktop and phone width), `PROMPTS.md` (example designer prompts), `CHANGELOG.md`, `design-system.json` (`lastChange`). The type's own files (`index.html`, `SKILL.md`, `artifact-type/*`) are read-only.

## Phase 4: assets as a source of truth

- Copy **every** file of the app's public asset folders (images, logos, icons, videos, same relative paths) into `design/artifact/project/site-assets/` (git-ignored locally, published to the Design System). Bundle code reads the folder from `window.__<NS>_ASSETS__`, so all pages draw from it. Replacing the file at the **same path and extension** changes every page; never re-point a page to a new filename.
- `scripts/design/apply-assets.mjs` (`npm run design:apply-assets`, `--write`): copy changed or new `site-assets/*` back into `public/`.
- **Asset map** (`build-asset-map.mjs`): render every page (desktop light, phone light, desktop dark) in Playwright, collect `img`, video poster/source and CSS background/mask URLs with the nearest `section#id` (site header/nav/footer outside `<main>` become "Shared"). Write `asset-map.json` (path, SHA-256, size, whether the app's code references it, where used), `ASSET-MAP.md` (by page then section) and an "Assets" Design System card. Split honestly: seen on a page / used by the app but not visible at first view / not used. README rule: before replacing a picture, look it up in `ASSET-MAP.md`, say the path back to the designer, ask if the request names no page or section.
- **Asset browser** (`asset-browser.js`, inlined into the card and into a canvas board `Assets.dc.html`): search, folder and use filters, click for path and usage, "Copy for Claude", and "Browse from files"/drop that SHA-256-checks a local file against the folder (already here / same name different content / new). The canvas copy only knows the pictures the canvas holds.
- The canvas file cap (512) means the canvas carries only the non-video pictures the pages draw (computed in `build-bundle.mjs` as a used-assets list, excluding things like country flags/og images). Videos fall back to posters there.

## Phase 5: the canvas

`scripts/design/build-canvas.mjs` generates, per page key, from one list (`pages.mjs`: page key + designer-facing title; case-study pages found from the bundle):
- `Page-<Key>-1440.dc.html`: the page itself, via `<x-import component-from-global-scope="<Ns>.Pages.<Key>">`, with `<link>`s to `ds/<ns>/tokens.css`, `components/bundle.css`, `overrides.css`, the bundle script, `window.__<NS>_ASSETS__ = 'ds/<ns>/site-assets/'`, and `document.documentElement.dataset.page`.
- `Assets.dc.html`: the asset browser.
- `canvas.json` entries (`x,y,w,h,title`, `is_interactive: true`, `expand: "fill"` so the artboard fills the window when opened instead of shrinking to fit). Merge into the existing live `canvas.json`: keep every board you did not make; keep `designSystems`.
- A generated copy of the design system under `ds/<ns>/` inside the canvas (tokens, bundle, overrides, fonts, used assets, scripts). It is built in `design/.cache/canvas-ds/` and never edited by hand. Measure each page's height in Playwright for the board height.
- **Links between pages**: `canvas-nav.js` (capture-phase click listener) maps in-app hrefs to artboards using the app's route table (read `app/routes.ts`, placeholder/coming-soon routes, unknown paths to the 404 page) and navigates with a synthetic `<a href="X.dc.html" data-dc-link data-dc-go>` click. Verify it locally; note that host handling of `data-dc-link` was not confirmable without opening the canvas in claude.ai.
- **Eager pictures**: the same script flips every `img[loading=lazy]` to eager (and watches for new ones). Artboards are often shown without scrolling the browser can see, and lazy pictures stayed blank.

## Phase 6: sync scripts, skills, docs, CI

- `scripts/design/pull.mjs`: `plan | verify | accept | push-plan [--canvas] <list.json>`. Input is a `list_files` result saved as `{version, files:[{path,sha256}]}` (the tool saves big results to a file: strip everything before the first `{`). `plan` = what the designer changed (sha256 diff of the live listing against the repo mirror and the recorded baseline); `verify` = the mirror equals the artifact; `accept` = record the baseline in `design/.sync/manifest.json` / `canvas-manifest.json`; `push-plan` = the exact `publish_files` entries for local files that differ from live (ignore `project/ds/` for the canvas).
- `render-check.mjs` (`npm run design:check`): render every page at desktop and phone width and every showcase section; report overflow and console errors. Known failures go in the docs, not under the rug.
- Repo skills (`.claude/skills/design-pull/SKILL.md`, `design-push/SKILL.md`) and `design/RUNBOOK.md`: how a developer pulls a designer's changes (list files, save listing, `design:plan`, read changed files, apply to source with `design:apply`/`design:apply-assets` or by hand, run lint/typecheck/tests, `accept`) and how to push app changes back (`design:build`, `push-plan`, publish, list, verify by hash, `accept`).
- `npm run design:build` = export-tokens, build-bundle, build-docs, build-asset-map, build-canvas (in that order).
- `.gitignore`: ignore `design/.build/`, `design/.cache/`, the built `bundle.js`/`bundle.css`, `site-assets/`, `fonts/`. **Commit** the mirror, `design/.sync/*`, `design/canvas/project/*`, `scripts/design/`, the spec and the CI workflow. Check that no blanket `/design/` or `/scripts/design/` ignore line is left behind.
- ESLint: a block for `scripts/design/*.{js,mjs}` with node+browser globals; `/* global __NAV_CONFIG__ */` where a script has a build-time placeholder.

## Platform facts learned the hard way (design around these)

- `publish_files` mode `patch`: at most 256 files per call; each file must be a real file (symlinks are refused), so copy files to short temp paths (`/tmp/d/N.ext`, `/tmp/c/N.ext`) and pass the explicit list; a long list can silently drop files, so **after every publish run `list_files`, save, and compare hashes** with the local build; `base_version` must be the live version. Use the `remove` list to delete files. `edit_version` is for small text edits.
- Before changing an artifact, `list_files` in the same session. A canvas page/type refresh can create intermediate versions; a patch publish still applies over them.
- The canvas type's guidance says "no iframe/object/embed", "no network except Google Fonts", "no global keydown handlers", and UI is meant to be `<x-dc>` markup. In practice script-built DOM mounted into an `x-dc` div works (the asset browser does this; wait for the mount point, the markup renders after head scripts).
- Do not derive a base URL from `location.href` in an artboard: the host can run it as `about:srcdoc`, where `new URL('x', location.href)` throws. Use `document.baseURI` with a try/catch fallback to a relative path.
- A local `file://` test of the artboard with the real dc runtime (`artifact-type/dc-runtime.js` saved as `support.js`) is the best proxy.
- The Design System `index.html` and `SKILL.md` are type files you cannot change. The designer-facing folder panel only offers download and delete; add or replace files by asking Claude in chat (same-path replace, or new path), not from that panel. Whether Claude, working from a designer's chat, can take an attached image and publish it into the artifact folder was **not verified**; say so.
- Type-size (font-size) tokens that are generated by the app's CSS do not round-trip: document as a limitation.

## Verification (do all, report real numbers)

- Typecheck, ESLint on `scripts/design`, prettier on new files, token check.
- `design:check`: all pages at both widths and all showcase sections render, listing known failures.
- Component override propagation test (global rule hits every instance; page-scoped rule hits only that page).
- Canvas locally with the real runtime: every artboard loads, 0 console errors, 0 broken or unloaded pictures (no scrolling), page heights match, link navigation works for each route class (page, case study, coming soon, 404), the asset browser filters, copies, and classifies identical/changed/new files.
- Published versions listed and hash-verified byte for byte; baselines accepted.
- Final report: what is verified, and an explicit **Not verified** list (artifacts never opened in claude.ai if you cannot log in; host handling of page links and the file picker; no real designer round yet).

## Ask first (genuinely the user's call)

- Adding a token, changing which files are designer-editable, or anything that changes app behaviour for the sake of the artifact.
- Whether to share an artifact beyond the owner (do not; tell the user you cannot change sharing).
- Spec approver, commit scope, and whether to open the PR.

## Deliverables

Spec folder; `scripts/design/*`; `design/` mirror and `.sync` baselines; `design/RUNBOOK.md`; repo skills for pull and push; CI workflow; the two artifacts (private) with hash-verified live versions; a short summary with links, versions, file counts against the caps, and the Not-verified list.
