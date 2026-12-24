# Tasks

Traceable to `spec.md` acceptance criteria (AC).

## Phase 0: spike

- [x] Token export from the app's CSS (`export-tokens.mjs`) (AC1, AC7)
- [x] Button bundle runs outside the app; a token change repaints it (AC1)
- [x] Hash diff, pull plan, apply tokens, rollback (AC5, AC6)

## Phase 1: Design System artifact

- [x] Bundle every shared UI export; Pages and Showcase (React 18 shims, assets base) (AC2)
- [x] One entry per section of the design-system page, 103 in all (AC2)
- [x] Hook class on every component root, `overrides.css`, previews load it (AC2)
- [x] All of `public/images|logos|icons|videos` in `site-assets/`, 806 files (AC3, AC4)
- [x] README rules, PROMPTS, CHANGELOG convention

## Phase 2: page canvas

- [x] 13 pages at 1440 and 390 as artboards with `data-page` and the override link (AC2)
- [x] Fit the 512-file cap: only pictures the pages draw, no videos

## Phase 3: designer operating manual

- [x] README rules for Claude, three tiers, picture and override rules, prompt cookbook

## Phase 4: pull

- [x] `pull.mjs` plan, verify, accept for both artifacts (`--canvas`) (AC5, AC6)
- [x] `apply-tokens.mjs`, `apply-assets.mjs`
- [x] `design/RUNBOOK.md`, `.claude/skills/design-pull`

## Phase 5: push

- [x] `push-plan`, publish both artifacts, verify by hash (AC6)
- [x] `.claude/skills/design-push`

## Phase 6: guardrails

- [x] `check-tokens.mjs`, CI workflow (AC7)
- [x] `render-check.mjs` (AC8)
- [x] No secrets in `design/` (AC9)

## Open

- [ ] A real designer round (pull and merge with no manual diffing)
- [ ] The artifact pages opened and looked at by a person
- [ ] Name the `approver:`; set `status: done` only by them
- [ ] Commit the work (not committed; waiting for the user)
