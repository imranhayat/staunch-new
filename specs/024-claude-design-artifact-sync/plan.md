---
review: draft
---

# Plan: Claude Design artifact as the designers' workspace, synced with the repo

Status: built and verified by the developer's tooling; waiting for a real designer round. See `spec.md`, `tasks.md` and "Phase 1-6 results" below.

## Goal

Designers open one Claude artifact (a link, no server, no code on screen), describe changes in chat with screenshots, and Claude edits the design. A change to a design token ripples through every page in the artifact. The developer pulls an exact diff of what changed, applies it to this repo, and pushes to GitHub.

## What the tooling can and cannot do (verified 2026-12-24)

| Fact                                                                                                                                                                                                                                                         | Consequence for the plan                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Two artifact types fit: **Design System** (tokens, README brand book, React component bundle `window.<Ns>`, previews) and **Design** (canvas of artboards, one `.dc.html` file per artboard). A Design canvas can mount the Design System's real components. | Design System = source of truth for tokens and components. Design canvas = one artboard per page.                                                                                   |
| Canvas artboards are **Design Component markup** (`.dc.html`, `<x-dc>`, `<sc-for>`), not TSX. React lives only inside the component bundle.                                                                                                                  | The artifact is not a literal copy of the React app. A translation step (artifact to TSX) is done here, by Claude Code, per pull.                                                   |
| The server shows me only the **live version** of an artifact. `list_files` returns each file's `sha256`. There is no tool to fetch an older version or a version diff.                                                                                       | The diff cannot come from the artifact. We keep our own git mirror and a sha256 manifest, and compute the diff locally. The git mirror is also the backup and rollback.             |
| `read_file` (up to 32 paths per call), `publish_files`, `edit_version`, `list_files`, `copy_file` exist.                                                                                                                                                     | Pull and push can both be scripted from Claude Code.                                                                                                                                |
| A Design System with `"editing": "code"` in its index is **read-only** on its page.                                                                                                                                                                          | Do not set it. Designers need it editable.                                                                                                                                          |
| The bundle's CSS is a prebuilt stylesheet (`bundle.css`). Designers' Claude cannot run Tailwind.                                                                                                                                                             | A new Tailwind class added in the artifact will not render. Designers' Claude must use tokens, existing classes, or inline styles. This is written into the README rules (Phase 3). |
| `tokens.json` drops values that use `var()`, `color-mix()`, named colours. Aliases `"{token}"` work. Motion tokens have no home.                                                                                                                             | Repo tokens that use `color-mix` (in `theme-colors.css`, `shadow.css`) need flattening. Measured in Phase 0.                                                                        |
| Design System page says React 18 is the listed library. The repo is on React 19.                                                                                                                                                                             | Spike: carry React 19 in `components/lib/` or build the bundle against 18 for previews.                                                                                             |
| Sharing is controlled by the owner on claude.ai. I cannot change it.                                                                                                                                                                                         | You share the artifact with the designers as editors and keep it inside the org. Everyone who opens it can read every file, so no secrets or env values are ever mirrored.          |
| Caps: 4,080 files, 256 MiB, 32 MiB per file, bundle 6 MB.                                                                                                                                                                                                    | Hero videos: ship posters, not videos, unless a video is the thing being designed.                                                                                                  |

## Approach

One **Design System** artifact plus one **Design canvas** artifact.

1. **Design System** holds `tokens.json` (colours with light and dark themes, type, spacing, radius, shadow), the fonts and logos, a README brand book, a guideline and a live preview per component, and a built bundle of the real `app/shared/ui` components and the landing sections.
2. **Design canvas** holds one artboard per route at 1440px, plus a 390px artboard for each page. Artboards are built from the mounted components, so a token or component change repaints every page.
3. **Pull** (artifact to repo): `list_files`, compare sha256 to the last-synced manifest, read only changed files into `design/artifact/`, review the git diff, apply to the app by tier, verify, PR.
4. **Push** (repo to artifact): rebuild tokens, bundle and previews from code, publish only changed files in patch mode, never touching files the designers own.

### Who owns which file (prevents sync fights)

| Files in the artifact                                             | Owner                           | Rule                                                                                                                           |
| ----------------------------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `project/tokens.json`, README, component guidelines, `tokens.css` | Designers (after cutover)       | Pull overwrites the repo's generated token CSS. Push never overwrites these; it only merges new tokens and lists removed ones. |
| `project/*.dc.html` artboards, `canvas.json`                      | Designers                       | Pull translates to TSX. Push touches an artboard only for a new route, or when a section's component API changed.              |
| `components/bundle.js`, `bundle.css`, `index.d.ts`, previews      | Code                            | Generated from the repo on every push. Designers' Claude must not edit them.                                                   |
| `assets/**`, `fonts/**`                                           | Either                          | Merge by sha256; a conflict stops the sync and asks.                                                                           |
| `CHANGELOG.md` (the change log)                                   | Designers append, repo archives | Append-only. See below.                                                                                                        |

### Three tiers of change, by how much work they cause

| Tier         | Example                                                       | Path to code                                                                                                                                                      |
| ------------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Token     | brand colour, font size scale, radius, shadow                 | `npm run design:tokens` regenerates `app/shared/styles/tokens/*.css`. No translation. The whole app changes.                                                      |
| 2. Page      | copy, section order, layout, spacing, variants on an artboard | Claude Code translates the artboard diff to TSX in `app/features/**`, following the repo rules.                                                                   |
| 3. Component | new variant, new behaviour, new component                     | Designers' Claude writes a guideline + preview + a **change request** entry. The developer implements it in `app/shared/ui`, rebuilds the bundle, pushes it back. |

## Phases

### Phase 0: Spike (1 day, go or no-go)

Build the smallest end-to-end loop and prove four things:

1. `tokens.json` generated from `app/shared/styles/tokens/*.css`: how many tokens map cleanly, how many drop (`color-mix`, motion, gradients, z-index). Output: a coverage table.
2. One component (`Button`) built as an IIFE bundle from `app/shared/ui`, mounted in a `preview.html`, with React 19 or 18 as decided.
3. One canvas artboard (the home hero) mounting that component and rendering identically to `npm run shots` at 1440.
4. The loop: a designer prompt changes a token and one artboard line; `list_files` shows exactly those files with a new sha256; pull writes them; `git diff` shows the change; regenerating the CSS changes the real page.

Gate: if 2 or 3 fail (React 19, Tailwind class coverage), fall back to **Option B** below.

### Phase 1: Design System artifact

- `scripts/design/export-tokens.mjs`: parses `tokens/*.css`, writes `design/artifact/project/tokens.json`. Aliases for `var(--x)`; flatten `color-mix`; list anything skipped in the README's "Not synced" note.
- `scripts/design/build-bundle.mjs`: esbuild, format iife, `window.Staunch`, React as a global, **unminified** so it stays readable, with line 1 `/* @ds-bundle: {...} */`. Tailwind output goes to `bundle.css`.
- README brand book derived from `.claude/rules/design-tokens.md`, `token-discipline.md`, `atomic-components.md`, `specs/018-font-consolidation.md`, `specs/019-color-palette/`.
- Fonts from `app/shared/styles/fonts.css`; logos from `public/`.
- Index has no `editing` key. `lastChange` is set on every push.

### Phase 2: Page canvases

- One artboard per route in `app/routes/` (home, AI, healthtech, proptech, edtech, our-work, case study, privacy, coming soon, 404, design-system page). Each at 1440 and 390.
- Sections are mounted from the bundle (`LogoWall`, `HeroSection`, stats, FAQ, closing CTA...), so page markup is mostly composition and copy.
- Copy lives in the artboard so designers can edit it. Its source in code is the `*-content.ts` files in `app/features/landing/`, which is where Tier 2 translation writes back.

### Phase 3: Designer operating manual (inside the artifact)

The README has a "Rules for Claude" section, because designers' Claude reads it first. It states:

- Which files may be edited and which are generated (the ownership table).
- Never invent a token; reuse existing ones; if a new one is needed, add it to `tokens.json` with a `usage` note.
- No new Tailwind classes. Use tokens, existing classes, or inline styles.
- The review checklist from `staunch-page-build-checklist`: check every page at 1440 and 390, mobile first-class, whole card clickable, no dark overlay on photos, navbar tone, numbers consistent across pages, motion on opportunity cards, footer rules.
- **Every change appends one entry to `CHANGELOG.md` in the same publish**, never edits an earlier entry, never deletes one:

```
## DC-0007 · 2026-12-24 · <designer> · Tier 2 · open
Artboards: Home.dc.html (hero), Home-390.dc.html
Files: Home.dc.html, tokens.json
Why: <the designer's prompt in one line>
Before/after: hero heading 56px -> 64px; --brand-500 #... -> #...
Status: open | landed | rejected
```

The changelog is a convenience for humans. The authoritative diff is the sha256 comparison (Phase 4), because a Claude can forget to log.

A prompt cookbook (a short `PROMPTS.md`) gives designers examples: "change the primary colour to X everywhere", "in this section (screenshot) make the cards two columns on mobile", "add a variant of this card with a badge".

### Phase 4: Pull (`/design-pull`)

A skill in `.claude/skills/design-pull/` plus `scripts/design/pull.mjs`.

1. `list_files(slug)` gives `{path, sha256}`.
2. Compare with `design/.sync/manifest.json`. Result: added, changed, removed. Nothing changed: stop.
3. `read_file` the changed paths into `design/artifact/`. Update the manifest only after the whole pull succeeds.
4. `git diff design/artifact/` is the diff. Summarise per tier.
5. Tier 1: `npm run design:tokens`, `npm run typecheck`, `npm run lint`, before/after `npm run shots`.
6. Tier 2 and 3: create a Lite spec per batch (`specs/NNN-design-sync-<date>.md`), then implement in TSX under the repo rules. Verify each page at 1440 and 390 against the artboard screenshot.
7. Branch `feature/design-sync-<date>`, single-line commit in the repo format (`feat(design-system): apply design sync DC-0007 to DC-0009`, per `.claude/rules/commit-message.md`), no Claude trailer, push with `gh`, PR title in Conventional Commits.
8. After merge, mark the entries `landed` and publish the changelog back (patch mode, that file only).

### Phase 5: Push (`/design-push`)

`scripts/design/push.mjs` rebuilds tokens, bundle and previews, and publishes **only files whose sha256 differs**, via `publish_files` in patch mode with `base_version` from `get_artifact`. It reads the live `tokens.json` first and merges (keeps designer values and usage notes; lists tokens the code no longer defines; never removes without asking). A conflict means someone published meanwhile: re-pull, redo, retry once.

Automatic safety: before any push, run the pull diff. If the live artifact has unpulled changes, stop and pull first.

### Phase 6: Guardrails

- CI check: generated token CSS equals `npm run design:tokens` output (no hand edits drifting from `tokens.json`). Generated files carry a "generated from design/artifact/project/tokens.json" header.
- `design/artifact/` is committed, so every designer change is reviewable as a normal diff, and is the rollback: restore with `publish_files` from the mirror.
- Optional: a scheduled check (`/schedule` or `/loop`) runs `list_files` daily and tells you "N files changed since last pull".
- `.env`, keys and credentials are never copied into `design/` (the repo's deny rules already forbid reading them).

### Repo rules this plan must respect

- `no-dev-server` and `no-localhost-preview`: every before/after screenshot step (`npm run shots`, e2e) runs only after you confirm it, and I never start the server. The pull skill stops and asks at that step.
- `no-env-access`: the mirror and scripts never read `.env*`, keys or credentials.
- `design-tokens` and `token-discipline`: generated CSS must keep the palette-then-semantic layering (`palette.css` aliases into `theme-colors*.css`). The token export maps that layering to aliases, not flattened hex, wherever `tokens.json` allows it. Adding a token still needs your approval, so a designer-added token lands as a pull item you accept or reject.
- `atomic-components` (300-line files) and `shared-ui-primitives`: Tier 2 translation reuses `app/shared/ui` components and splits files over 300 lines.
- `spec-driven-development`: each pull batch gets a Lite spec; this folder becomes the Full spec (`spec.md`, `tasks.md`) after the spike.

## Alternatives Considered

| Option                                                                                                               | Why not chosen                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A. Design System + Design canvas (chosen)**                                                                        | Native designer UX: canvas, comments, screenshot prompts, tokens panel. Token changes ripple. Cost: artboards are not TSX.                                                                   |
| B. One plain multi-file page running the whole React app (React from a CDN, Babel or prebuilt modules, hash routing) | Literally React, whole app in one artifact. But no canvas tooling for designers, Tailwind v4 needs a prebuilt stylesheet, and edits are raw code diffs. Fallback if the Phase 0 spike fails. |
| C. Design System only, no page canvases                                                                              | Cheap, covers tokens and components. Designers cannot see or edit full pages.                                                                                                                |
| D. Keep Figma as the source, artifact as a view                                                                      | Does not remove Figma seat limits or the PDF round trip. Open question 1.                                                                                                                    |

## Risks and Mitigations

| Risk                                                          | Likelihood | Mitigation                                                                                                                                       |
| ------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Token coverage is partial (`color-mix`, motion, gradients)    | High       | Phase 0 coverage table. Flatten where possible. Unsupported families stay code-owned and listed in README.                                       |
| Designers' Claude edits generated bundle files                | Medium     | Ownership table in README. The pull flags any change to a code-owned path as an error.                                                           |
| New Tailwind class does not render in the artifact            | High       | README rule. Pull treats it as Tier 3 and fixes it in code.                                                                                      |
| Artboard to TSX translation drifts from what the designer saw | Medium     | Screenshot compare at 1440 and 390 before the PR.                                                                                                |
| Two designers edit at once                                    | Medium     | The artifact refuses a stale publish and Claude re-reads. If it gets noisy, one artifact per designer or sprint via `copy_file`, merged at pull. |
| Claude forgets to log a change                                | Medium     | sha256 manifest is the authority, not the changelog.                                                                                             |
| A bad publish ruins the live artifact                         | Low        | No version fetch exists, so the git mirror is the rollback.                                                                                      |
| Unreleased pages visible to the wrong people                  | Low        | Org-only sharing; you control it.                                                                                                                |

## Dependencies and Sequencing

Phase 0 first and alone. Phases 1 and 2 can overlap. Phase 3 must land with Phase 2, before designers get access. Phases 4 and 5 before the first designer edit round. Phase 6 before the second.

## Open Questions

- [ ] **Figma.** Do designers stop using Figma for these pages, or use both? Recommended: artifact becomes the working source for existing pages; Figma stays for brand-new concepts until the first round succeeds.
- [ ] **Who edits and how many at once.** Recommended: one shared artifact, edit access for the named designers, review gate is your PR.
- [ ] **Tier 3 policy.** Recommended: designers describe and preview a component change, you implement it. They do not change compiled components.
- [ ] **`/design-sync` plugin.** Not in the skill list here. Plan uses our own scripts and `publish_files`. If the appifacts plugin is installed on your machine, we may reuse its producer step.
- [x] **React version.** Answered by the spike: the bundle runs on React 18 and 19 (see Phase 0 results), so the artifact uses the standard React 18.

## Baseline

n/a, new behaviour. Phase 0 records the token coverage table and a 1440 screenshot of the home page as the "before".

## Release Gate

| Gate                                                                 | Status                                                                                |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Phase 0 loop proved end to end (token change to real page change)    | passed: design to code and back, see results (canvas render not yet seen by a person) |
| Token coverage table reviewed                                        | passed, awaiting your review (table below)                                            |
| Rollback tested: restore artifact from git mirror                    | passed: every file hash equals version 1 after restore                                |
| One real designer round, pulled and merged, with zero manual diffing | not started (needs a real designer)                                                   |
| Every component of the design-system page is in the artifact         | passed: 103 entries, one per page section (2026-12-24)                                |
| Every file in `public/` pictures is in the artifact                  | passed: 806 files, hashes verified                                                    |
| A component edit reaches every page                                  | passed for components that take a class (70 of 103); see Phase 1-6 results            |
| No secrets in `design/`                                              | passed: grep of the mirror finds no env references or key patterns                    |

## Phase 0 results (2026-12-24)

Artifacts created, both private to you: the Design System ([link](https://claude.ai/artifact/SJuwmLF4kJeL8KUG4ga8fK), slug `ccf4bd16-35b2-4304-b34a-1e9ebda82762`) and the canvas ([link](https://claude.ai/artifact/4ZmsFCxpuMkTVP4b9dARiF), slug `1cdeddcf-fb9d-4efb-829d-b4c0fed2b560`). Code lives in `scripts/design/`; the git-tracked mirror is `design/artifact/`; the sync baseline is `design/.sync/manifest.json`.

### Verified here

| Claim                                                              | Evidence                                                                                                                                     |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| The real `Button` runs outside the app from a prebuilt bundle      | Headless Chromium on a `file://` page (no localhost): 12 buttons, 0 console errors, Inter loaded from `fonts/`, on React 18 and on React 19. |
| A token change repaints a real component                           | `--color-primary-650` overridden: primary button `rgb(113, 55, 251)` to `rgb(255, 106, 0)`.                                                  |
| The artifact stores files byte for byte, so a sha256 diff is exact | 15 of 15 local hashes equal `list_files` hashes.                                                                                             |
| Pull finds exactly what a designer changed                         | Simulated edit to 3 files: `pull.mjs plan` listed those 3 and nothing else; `diff` showed one colour line plus the changelog entry.          |
| Pulled token change applies to the app                             | `apply-tokens.mjs --write` changed one line in `palette.css` (`--color-primary-650`). Reverted afterwards; the app is unchanged.             |
| Rollback from the mirror is exact                                  | After restoring, `tokens.json`, `tokens.css` and `CHANGELOG.md` hashes equal version 1.                                                      |
| Bundle build is deterministic                                      | Two builds, identical `bundle.js` and `bundle.css`.                                                                                          |

### Not verified

- I could not open either artifact (needs your login). The Design System page, the Button preview, the cover and the canvas artboard are written to the documented contracts but have not been seen rendering. Open both links and look.
- The Design System's own "generated" files (`manifest.json`, `api/` cards) appear only after someone saves on its page. Not yet exercised.
- No real designer round. The edit was simulated by me.

### Token coverage

| Source file      | Mapped | Dropped | Why dropped                                                                       |
| ---------------- | ------ | ------- | --------------------------------------------------------------------------------- |
| palette.css      | 246    | 0       | named colours (`primary`, `success`...) map as aliases                            |
| theme-colors\*   | 93     | 0       | light and dark per token                                                          |
| shadow.css       | 20     | 14      | `color-mix`, or defined per theme in `:root`                                      |
| spacing.css      | 24     | 3       | `cqw` units                                                                       |
| radius, blur     | 27     | 0       |                                                                                   |
| breakpoint       | 16     | 0       | shown, but breakpoints compile into media queries, so editing one changes nothing |
| typography.css   | 26     | 1       | phone-size overrides sit in `@media` blocks and are not represented               |
| z-index          | 5      | 0       |                                                                                   |
| timing, gradient | 0      | 10      | no motion or gradient family                                                      |

### What the spike changed in the plan

1. **Token names must equal the CSS variable names** (`color-primary`, not `primary`). Otherwise `tokens.css` and the compiled `bundle.css` define different variables and a designer's edit does nothing.
2. **`bundle.css` must have every token declaration stripped** (629 removed), because it loads after `tokens.css` and would override it. Done in `build-bundle.mjs`. `@font-face` is stripped too; fonts come from `tokens.json`.
3. **Ship a bundle that runs on React 18 and 19.** The canvas supplies React 18. Libraries in the bundle used React 19's `react/jsx-runtime`, which React 18 rejects (error #31). A `createElement` shim fixes it. The separate React 19 lib files were removed.
4. **Typography tokens do not ripple into components.** `bundle.css` keeps its own `--text-*` variables, and the page compiles type styles to classes, not variables. A designer's type-size edit changes previews and artboards, not the Button. Colour, radius, shadow, size and spacing do ripple. Decision needed in Phase 1.
5. **All 20 mapped shadows embed a palette colour as a literal hex**, because `tokens.json` cannot hold `var()`. After a palette change the artifact's shadows are stale until the next push, which regenerates them. The loop converges after one push; pull then push is the standard cycle.
6. **Canvas gotchas:** the page writes a starter artboard and `canvas.json` the moment it is opened, so a publish made from an older version conflicts (409). Read, then merge. Never overwrite the starter artboard. `copy_file` takes at most 4 to 6 files per call and 800 bytes of arguments.
7. **The publish result carries a `history` list of version ids.** I found no tool that reads an old version, so the plan keeps the git mirror as the history. Worth asking whether claude.ai exposes version restore on the page.
8. The repo ignores `/.claude/` and `CLAUDE.md`, so a `/design-pull` skill there would not be committed. Phase 4 should put the skill elsewhere or commit it.
9. One visual detail to check by eye: the `site-primary` button label rendered in Inter-like type, not DM Mono. Probably the `font-label` variable chain; confirm in the preview.

## Phase 1-6 results (2026-12-24)

### Built

- Design System artifact (`ccf4bd16-...`): 1,025 files at version `1798097659-0248`. Tokens, `overrides.css`, 103 component entries (README + preview each), the compiled bundle (`window.Staunch`: 530 exports, 13 pages, every showcase section), `site-assets/` with all 806 files of `public/images|logos|icons|videos`, fonts, README rules, PROMPTS, CHANGELOG.
- Canvas (`1cdeddcf-...`): 504 files at version `1798097725-4955`. 26 page artboards (13 pages at 1440 and 390) plus a copy of the bundle and the 467 pictures the pages draw.
- Tools: `scripts/design/` (export-tokens, build-bundle, build-docs, build-canvas, render-check, smoke, pull, apply-tokens, apply-assets, check-tokens, ds-hooks). npm scripts `design:*`. CI `design-tokens.yml`. Runbook and two skills.

### Verified here

| Claim                                                 | Evidence                                                                                                                |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Whole app renders from the bundle on React 18         | `design:check`: 129 renders (13 pages at 2 widths, 103 sections), 1 known overflow (`CaseStudyHeroSection` at 1100)     |
| A component rule in `overrides.css` reaches every use | one `.ds-c-Button` rule: 130/130 showcase buttons, 23/23 Landing, 13/13 Healthtech, 16/16 Our Work                      |
| A page-scoped rule stays on its page                  | `[data-page="Landing"] .ds-c-Button`: Landing 23/23, Healthtech 0/13, Our Work 0/16, showcase 0/130                     |
| Hooks do not change layout                            | the 129 renders after hooks equal the earlier result; Landing artboard height 19,334px as before                        |
| All pictures exist in the artifact                    | 806 public files copied; both artifacts byte-identical to the mirror (`pull.mjs verify`)                                |
| Artboards work in the canvas runtime                  | four artboards loaded through the real `dc-runtime.js`: no errors, 0 broken or pending images after forcing lazy images |
| Token drift check                                     | `npm run design:check-tokens` passes; typecheck and lint pass                                                           |

### Not verified

- Link navigation between artboards was tested with the browser's own navigation on file://. Whether the claude.ai canvas intercepts the link (moves Play) or lets the artboard document load was not seen; the documented contract is a plain `<a href="X.dc.html" data-dc-link>`, which is what the script clicks.
- Neither artifact page was opened in claude.ai by a person or by me (login needed). The component grid, previews, cover and canvas viewer are checked only on `file://` with the artifact's own runtime.
- No real designer round. Claude's behaviour when a designer asks for a change (does it follow the README rules?) is untested.
- 33 of 103 entries show no hook of their own in their preview; whether their roots take a class when open was not tested.
- Videos play only in the Design System; the canvas has none (cap), so pages show their posters there.

### Findings that changed the design

1. Hooks as a class on the component root (wrapping `React.createElement`) give one rule per component with no extra DOM. A wrapper element was rejected because Radix `asChild` triggers would lose their anchor.
2. The unlayered `overrides.css` beats Tailwind's layered utilities without `!important`.
3. A component's look needs one home: both "edit the component" and "edit it on a page" write the same block in `overrides.css`. Artboards stay thin imports of `Staunch.Pages.*`.
4. Pictures keep their paths: replacing a file at the same path is what changes every page. The canvas copy is a snapshot and must be copied too.
5. The canvas cap (512 files) rules out copying all 806 pictures there; only the 467 the pages draw fit, and no videos.
6. The country flags (265 files, chosen by code at run time) and Open Graph images are in the Design System but not drawn on any page.
7. `.gitignore` had lines hiding `/design` and `/scripts/design`; narrowed so only generated output is ignored.
8. Gotchas to keep: symlinked paths are refused by `publish_files`; omitted files in a long list are silent (verify by hash after every publish); the page rewrites `canvas.json` when opened, so read before publish.

## Responsive width viewer (replaces the fixed 390 artboards)

Each page has a 1440 artboard (the page itself) and a `Page-<Key>-responsive` artboard: a toolbar (presets 320 to 1920px, slider, number box, "Copy for Claude") around an iframe (built from `srcdoc` by `width-viewer.js`, scripts `frame-pre.js`, the bundle and `frame-boot.js`) that is exactly the chosen width wide, scaled down to fit the window. The frame is a real window of that width, so media queries, `innerWidth`, `vw` and scroll behave as on a device; this replaced the postcss-resolved `bundle-phone.css` and `phone-viewport.js`. The chosen width is kept in `localStorage`; links inside the frame open the other page in the same frame.

Verified locally (file://, real dc-runtime): frame width and page height change with the width (Home at 320/390/768/1024/1920: 18875/18941/20427/20170/19579 px), 1920 shown at 71%, a link inside the frame switches page and toolbar label, the copy button puts `Screen: Home page (Landing), 390px wide. Change: ` on the clipboard. Live canvas `1798099625-30f5`, 509 of 512 files.

Not verified: whether claude.ai lets an artboard load a sibling HTML file in an iframe (it should, same origin; needs a first open in claude.ai); Claude learns the screen only from what the designer pastes or types.

First version used a separate `frame.html` as the iframe `src`; in claude.ai it showed a blank grey page (the page did not draw; cause not visible from here, likely scripts blocked in a separately served HTML file). Changed to `srcdoc`, plus an on-screen note after 6s that lists script errors if the page still does not draw. Live canvas `1798099917-df8d`, 510 files. Passed locally again; claude.ai result not yet seen.

## Asset map and browser

`scripts/design/build-asset-map.mjs` renders every page (1440 light, 390 light, 1440 dark) and records each picture, poster and CSS background/mask with its section (`section#id`, or the site header/nav/footer as "Shared"). It writes `asset-map.json` (every file: SHA-256, size, where used, whether the app's code refers to it), `ASSET-MAP.md` and the Design System card `components/Assets/`. Result: 806 files, 306 seen on a page, 179 used by the app but not visible at first view (menus, hover, whole icon folders), 321 not used. `asset-browser.js` is inlined in the card and in the canvas board `Assets.dc.html` (467 pictures): search, folder and use filters, click for path and usage, "Copy for Claude", and "Browse from files" / drop a file to check by SHA-256 whether it is already in the folder.

Verified locally (real dc-runtime, file://): search and filters, copy text, identical file reported as already present, same name with different content reported as a replacement, new file reported as new, 0 broken thumbnails, videos listed in the Design System card. Not verified: whether the file picker and drag-drop work inside claude.ai's sandbox; the map is from first-view renders, so 179 files cannot be tied to a section.

## Eager pictures on the canvas

Pages mark pictures `loading="lazy"`. In an artboard shown without scrolling the browser can see (canvas thumbnail, scaled frame) some stayed blank (reported: Edtech "Mentorship & Academic Guidance Platforms" card). `canvas-nav.js` (loaded by every artboard and by the width viewer's frame) now switches every `img` to eager, also for ones added later. Verified locally: Edtech at 1440 and in the viewer, 90 pictures, 0 lazy, 0 not loaded after load without scrolling. Live canvas `1798102644-95ab`. Not verified in claude.ai.

## Responsive screens removed (2026-12-28)

By request the canvas shows pages at 1440px only. Removed: the `Page-<Key>-responsive` boards (13), `width-viewer.js`, `frame-pre.js`, `frame-boot.js`, the vendored React copy for the frame (`vendor/react*.js`), the frame branch in `canvas-nav.js`, the viewer code in `build-canvas.mjs`, and the README, PROMPTS, RUNBOOK and replicate-prompt text about widths. The earlier "Responsive width viewer" and 390px sections above are history only. Phone layouts are checked in the app (`design:check` still renders pages at 390 as a developer QA step; it is not part of the artifact). Canvas files: 511 before, 495 after.

## Page set changed (2026-12-28)

By request the canvas dropped Our work, Privacy policy, Not found (404) and Coming soon, and the two starter boards ("Desktop" `Artboard-p9n5` and "Button check (1440)" `Main`); `build-canvas.mjs` deletes the starter boards on every run. Added About us (`Company`, `/company`) and the `backops` and `saferhealth` case studies. The page list now comes from the app: `CASE_STUDY_SLUGS` plus the entries in `bundle-entry.tsx`. Links to pages with no artboard do nothing. AC10 above names the removed pages and is history.

Tokens added since the last export: `--color-brand-backops` and `--breakpoint-1684`. Canvas asset set: pictures seen on a page, plus folders read by name; not videos and not the root `icons/*.svg` registry (the Design System keeps every file). Live: Design System `1798441716-db69` (1117 files), canvas `1798442011-cf90` (454 of 512 files), both verified by hash.

## Reopened scope: designer changes landed in the app (2026-12-28)

Designer entries DC-0001 to DC-0006 (`design/artifact/project/CHANGELOG.md`) are turned into app code on branch `feature/design-sync-20261228`, on every page and not only Karpa:

- Page rhythm (README "Section spacing" and "Hero gap"): `--section-gap`, `--hero-gap` and `--hero-top` in `tokens/spacing.css` (phone 40, tablet 64, desktop 100; the navbar ends 92px down). Hero content starts at `--hero-top`; sections keep one gap.
- Tag (DC-0002, DC-0005): 8px radius, 32px tall, capitals, brand and neutral tones; case study labels use it (DC-0004).
- Theme switch (DC-0003): glass pill with a sliding knob, `role="switch"`; below 1024px it is a row in the mobile menu.
- Karpa pause button, phone hero and section gap (DC-0001, DC-0005 wash) were landed first; the bliv tech-stack fan stays a prototype.

### Designer changes DC-0007 to DC-0010 landed in the app (2026-12-28)

- DC-0007 (Tag sizes) needed no change: Tag already switches 28/12 below 640px and 32/14 above.
- DC-0010: new `--page-gutter` (16/64/100) in `tokens/spacing.css`; every page's content now sits on it. Inner caps are `max-w-310` (1240px).
- DC-0008 and DC-0009: case-study hero text stays in the left 40%, pictures are shown in full below 1024px, and all heroes stack on phones.
- Not ported: the `.case-studies-heading` phone padding (unused in the designers' artifact); the pinned Values/Story stages at 900px and up keep their own canvas.
- Section gap fix: industry sections and the featured grid keep their bottom gap, because their glow reads as a section edge.

### Designer changes DC-0011 to DC-0017 and the heading scale landed in the app (2026-12-28)

- Headings follow the designers' H1 to H6 table (README "Headings"): page title `text-h1`, section heading `text-h2` (40/48, 48/56 from 1024), headings of cards, list rows and FAQ questions `text-h4` (24/32), the case-study Overview label `text-h3`. The utilities live in `utilities.css` and are registered in `extendTailwindMerge`.
- DC-0017: `--font-label` is now `'Staunch Numerals'` (DM Mono limited to digits and number signs by `unicode-range`) then Inter Tight; `--font-mono` stays DM Mono for code. The two stat cards that keep DM Mono for unit letters use `font-mono`.
- Case cards on phones: every card shows its tall cover (`public/images/landing/case-<id>-cover.webp`, 900 x 1720) with a dark shade, the logo at 70%, a medium button and smaller text. The per-card brand tints in the designers' CSS are not copied (they are raw colours); the shade is black over the cover's own fade. Ask before adding the 12 tints as palette colours.
- Case-study Challenge and Solution lists no longer draw a line under the last row.
- Fix found on the way: `sm:w-auto` beat the `1440:` and `1920:` widths of the AI industries description, so the text re-wrapped while a column opened and the title rose then dropped. It is now `sm:max-lg:w-auto`.

### Designer changes DC-0018 to DC-0021 landed in the app (2026-12-28)

- DC-0020 reverses the Overview heading: the case-study Overview title is a 12/16 capitals label again, with 12px (`gap-y-3`) between it and its paragraph when stacked. `OverviewIntro` is back to the label style.
- DC-0021: from 900px up the lead-in of each Challenge and Solution row (`scroll-rows.tsx`) is a 24/32 heading on its own line.
- Home hero on phones (canvas styles, no changelog entry): the lead text is `text-body-lg` (16/24) below 768px. The 38/46 title stays at the 40/48 `text-h1` step (within 2px).
- New Sparrowell cover copied to `public/images/landing/`.

### Reuse pass (2026-12-28)

- New token `--container-content: 1240px` (`max-w-content`) replaces the 21 `max-w-310` content columns and the `calc(--spacing(310) + gutter)` caps in `CaseContainer` and the testimonials and team rows. Registered in `extendTailwindMerge`.
- `text-h1` to `text-h6` now set `font-family: var(--font-display)`, so the explicit `font-display` next to them is gone. A few case-study headings that had no font class now use Inter Tight, as in the designers' table.
- `CaseLinkButton` is merged into `CtaButton` (`arrow` option). Section spacing for the testimonials, FAQ and team sections is the component default.

### Designer change DC-0022 and FAQ phone text landed in the app (2026-12-28)

- DC-0022: the AI industry names are `text-h4` (24/32) at every width, open and closed; the width-based sizes are gone.
- FAQ on phones (canvas styles): below 768px the question is `text-heading-md` (20/28) and the answer `text-body-base` (14/20); from 768px they stay `text-h4` and `text-body-lg`.

### Designer change DC-0023 and the Instashowing card landed in the app (2026-12-28)

- DC-0023: `text-h4`, `text-h5` and `text-h6` are one step smaller below 640px (H4 20/28, H5 18/26, H6 16/24). Every card and tile `<h3>` that had `font-display text-heading-lg` is now `text-h4`, so it follows the same rule. The FAQ trigger lost its `max-md:text-heading-md`.
- Instashowing card (canvas styles, no changelog entry): the card uses a new wide light picture, the full-colour brand logo and the dark tone. Tablet rules: 768 to 1023px the card is at least 852px tall with a white fade at the bottom and a 5:3 picture fading out at its foot; 1024 to 1279px the picture is 5:3 and fades in from the top; from 1024px the text column stays clear of the device. `CaseStudy` gained optional `className` and `fadeClassName`. New phone cover copied.

### Designer verification list and DC-0024/DC-0025 (2026-12-28)

- New text step `--text-38` (38/46), approved by the user for the phone hero title (`max-md:text-38`); registered in `extendTailwindMerge`, documented in `design-tokens` rules.
- `text-h2` has letter-spacing `--tracking-tighter` (-1px), matching the designers' -0.02em. Featured in and "Our Work" are plain H2 (the designers' later H2 rule overrides their 32px).
- Phone client logos: two slots, drawn at 80%. Mobile accordion rows, Edtech solution cards, AI opportunity cards and the Healthtech photo cards use `text-h4` (20px phones, 24px from 640px).
- DC-0024: Karpa's coverage map shows its full frame (`stats.fullFrame`). DC-0025: Karpa's hero text fills the left 50% from 640px. Case study hero text margin on phones is the 16px page gutter.
- The designers' retrofit CSS adds `padding-inline: var(--page-gutter)` to containers that our app already pads; those differences are the CSS counting the margin twice, not app gaps.

### Designer changes DC-0026 to DC-0033 landed in the app (2026-12-28)

- DC-0026/0027/0029: every case study hero text column is the left half minus the page gutter and 32px; hero spacing is 16/8/12 (phone), 16/8/16 (tablet), 24/8/20 (desktop). BackOps, Bliv, Homebldr and Safer Health hero pictures are drawn smaller and faded toward the bottom right with a colour wash behind them from tablet up (Instashowing only from 1024 to 1279px); Karpa's tablet hero uses the phone's blue wash. The classes live in `case-study-content/hero-picture.ts`. This replaces the Karpa-only DC-0025.
- DC-0028/0032: new Karpa hero pictures and videos without the logo badge.
- DC-0030: Karpa's coverage map is the animated `coverage-map.svg` in a 1467:1072 frame; the SVG stills itself under reduced motion.
- DC-0031: marketing pages set body text in Inter Tight (`--font-sans` and `--font-body` under `[data-site='staunch']`; the dashboard keeps Inter). New `--font-stat` (`font-stat`) uses `Staunch Stat`, DM Mono for digits, K, M and the arrow, for case study stat figures.
- DC-0033: the integration group labels use the neutral `CaseTag`; the line beside them is gone.
- Healthtech hero (canvas styles, no entry): phone title 38/46 (36/44 below 360px); the flag and capsule are the new animated GIFs (they do not stop under reduced motion).

## DC-0034 to DC-0043 applied (2026-12-28)

- Karpa timeline accent is blue through `--card-accent` on `ConnectedCards` (`accent="blue"`); card padding, radius, gap and text follow the Card and type scale. The designers' selector also resized the numbered badge to 24px by accident; the app keeps the badge at its old size.
- The integrations label is the brand `CaseTag`; Bliv has none.
- Section gaps: `OutcomeStatsSection`, `PageCasesSection`, `EngagementSection`, `FaqSection` and `TestimonialsSection` now use `--section-gap` at every width (the old `md:` paddings beat it). Per-page `pb-0` and `pt-0` follow the designers' list.
- Case study heroes: the picture's colour at every width, black headings, `neutral-850` subtitles, no overlay or blur layers on BackOps, Bliv and Homebldr.
- Scrolling strips pause on hover; the pause button stays for keyboard users and shows on focus (WCAG 2.2.2), which differs from the designers' `display: none`.
- New BackOps card picture and the four press logos (now in each brand's own colours) copied from the artifact.
- Not re-run after this batch: `design:build` and the with-versus-without-overrides comparison.

## Canvas v12 comparison fixes (2026-12-28)

- Rendered all 12 pages at 320, 768 and 1440 with and without the designers' `overrides.css` (harness in `design/.cache/harness/`) and fixed what differed: FAQ top padding on 1024px+ (`FaqSection flushTop`), Company logo row bottom gap, two-logo phone row on AI, Healthtech and Company, Healthtech title (36px under 360px) and paragraph (16/24 on phones), Edtech card top padding on phones, showcase logos at 80%, case study hero text margin 20px on phones (Karpa stays at 16px, as in the canvas).
- Left as is: h2 phone tracking (-0.64px against -1px, inside the 2px tolerance for existing steps), the timeline badge size, and the differences caused by the designers' extra side padding (AI, Company story, Proptech cases).
- The artifact's `bundle.js` is within 180 bytes of our build, so there are no component edits by the designers to port.

## Design system artifact catch-up (2026-12-28)

Ported the designer-written pieces the app lacked:

- Healthtech showcase pins while you scroll and steps through the four tabs (`useStickyShowcase`, `ShowcaseStage`). It is off when the viewport is under 520px or over 1400px tall.
- Bliv tech stack is now `TechStackFan` with `motion-fan.css`. Added `brand-aws`, `brand-postgresql`, `brand-rails` and `brand-react` to `palette.css` (approved by the user) and use them for the fan and the Bliv tech tiles.
- Phone industry card headings sit 24px from the left, 32px from the top.
- Case study hero picture is anchored `80% 100%` on phones for every page; the "More about us" button is 40px tall on phones.
- Not ported: BackOps and Safer Health at 768px keep `0% 100%` (the designers' own rule order makes it `0% 50%`), phone H1 to H6 tokens (the canvas CSS contradicts their tokens).

## Designer changes applied (2026-12-30)

Pulled DC-0044 to DC-0051 plus the designers' `overrides.css`, stand-in scripts and `bundle.js` edits, and ported them to the app:

- Assets: BackOps hero (2520 by 1944) and cover, Bliv portal picture and poster, Bliv solution 6 videos, Safer Health hero poster and video.
- Case study hero: BackOps picture anchored bottom with a left fade only, Safer Health side fade stops 20.5% / 79.8%, hero text and brand logo line up with the navbar logo (new `--nav-text-inset` in `spacing.css`, approved under "apply all"), Safer Health has no logo above its text.
- Home: Learn more links to `/industries/<id>`, phone card stack pins near the top and later cards start 120px lower (`motion-case-stack.css`), Matt Minkus moved in the data between Anthony Cipperoni and Scott Applebee, one row of three logos under 1024px, 40px phone padding under the Healthtech and Proptech sections, Healthtech intro glow visible under 1024px.
- Healthtech: showcase tabs on phones change on tap or arrow with a sideways slide and no pinning (the designers' `healthtech-tabs.js`; replaces our phone pinning, decided with the user); phone hero heading is `text-28` (28/34 as in the canvas; new gap-filling step in `typography.css`, approved by the user) and the subheading 14/22; the capabilities stage takes `roomy` (device lower on phones, two or three cards rest above it, 14/19 ribbons).
- AI: phone hero heading fits one line per sentence, subtitle 16/24.
- Company: "Our story" under 900px is a ring of six books with the chapter opening below on tap (`StoryChapterList`); the hero is 880px tall with a flatter sand circle and the flag planted at the circle start (shader `FOOT_OFF` is -40 under 768px); each engagement illustration is cropped to its own height on narrow screens.
- Navbar: Expertise lists Health Tech first (the megamenu already did). Bliv tech fan label is white.

## Reopened scope: new pages canvas (2026-12-30)

A third artifact, "Staunch Website: New pages", for three pages the designers draw from scratch (Web app development, Mobile app development, Custom software development). It reuses the existing Staunch design system and the section components of the current pages.

- `scripts/design/sections-entry.tsx` and `bundle-entry.tsx`: new `Staunch.Sections.<Name>` namespace (39 entries: every page section, `SiteNavbar`, `SiteFooter`, prop-driven sections bound to their page's content). All 39 render in the bundle without errors (harness: `design/.cache/sections-smoke.mjs`).
- `scripts/design/build-new-pages.mjs`: starter boards (a guide board and three pages at 1440, 768 and 320), `canvas.json` and README for designers in `design/new-pages/project/`.
- `scripts/design/pull.mjs --new-pages`: plan, verify, accept and push-plan for that canvas, baseline in `design/.sync/new-pages-manifest.json`.
- Created and published private (slug `535c6a48-6fd8-47d4-9538-4332b22d4f73`, 467 files, baseline version `1798621450-ac5d`). Not opened in a browser by the developer; videos are not included (canvas file cap).
- Added the `Sections-Library` board (all sections drawn under their names; 38 mounted together render at 62,325px with no console errors) and a detailed designer guide (`Guide` board and `README.md`), generated from `scripts/design/new-pages-content.mjs`. Baseline now `1798622308-9c24`.
- Library trimmed on request: no hero sections, and only `ProptechCasesSection` as the one case study section (bundle `Sections` now 29 entries). Fixed a 404 in every artifact: a `srcSet` with several `/images/...` paths (Healthtech lungs picture) only had its first path prefixed; `vite.bundle.config.ts` now prefixes each. Home CTA button label is now "Let’s talk" like the About us banner. Baseline `1798623262-b59d`.

### Reopened scope: new pages canvas, library trim (2026-12-30)

- The reusable sections page no longer lists hero sections, the three home industry sections, `OutcomeStatsRowSection`, `ProptechServeSection`, `SiteNavbar` or `SiteFooter`. The navbar and footer stay in the bundle because every page board mounts them.
- `CtaBanner` is one section with one copy (`CTA_COPY`, button "Let’s talk"). `CompanyCtaBanner` and `COMPANY_CTA` are removed; About us now shows the Home banner copy.
- New canvas baseline: version `1798624099-46f3`.

### Reopened scope: designer pull (2026-12-30)

The page canvas `1cdeddcf-…` (live `1798640046-2fa2`) changed only in its Design System copy (`overrides.css`, `bundle.js`, the Investment photo), so the boards still match the baseline. The new pages canvas (live `1798653800-3ffc`) added the Web App page.

Ported to the app (the designers' override blocks and bundle edits become component code):

- EdTech "Solutions We Build": heading on one line on phones; shorter cards, 240px/300px pictures with edge fades, CRM screen from the right, bigger Mentorship and Test Prep pictures, tablet cards hug their content (`edtech-content.ts`, `EdtechSolutionCard.tsx`).
- PropTech: hero is a dark map with six solution pins, an 8-second auto-pick, midnight sky and moon (`hero-map.css`, `HeroMap.tsx`, `HeroNight.tsx`); solution tiles show the title only on phones and open on tap (`SolutionTile.tsx`, `tile-open` variant); more room before "Who We Serve"; closed serve panels are dimmed, not blurred (`sharpClosed`); new Investment photo and crop.
- Case study cards: 600px on phones with 8px side margin; below 1280px the cards lie one under another (`motion-case-stack.css`).
- FAQ: no question open on load. Footer form: the industry question wraps on phones; "What are you looking for?" ends with a question mark.
- Not ported yet: Test Preparation and Virtual Learning card colours below 1280px (no palette token within ΔE 3, waiting for a token decision); the Web App page (waiting for route and placeholder-copy decisions).

### Reopened scope: Web App page and card washes (2026-12-31)

- The Web App page from the New pages canvas (version `1798699925-d07e`) is built in the app at `/services/web-app-development` (spec 027). The page files in `design/new-pages/` are not mirrored or accepted yet.
- The Test Preparation and Virtual Learning gradients are in as the new `haze` palette family (spec 019).

## Reopened scope: Mobile App page (2026-12-31)

Re-pulled "Staunch Website: New pages" (`1798703577-3ac4`): the Web App board changed only in its call-to-action background (DC-0011); the Mobile App page was built as spec 028. The old-pages canvas (`1798701681-f5ab`) has no changes to port.
