---
spec_issue_number:
spec_issue_url:
status: human-review # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # to be named by the user; only the approver sets status: done
branch:
---

# Claude design artifact synced with the repo

## Clarifications

### Session 2026-12-24

- Q1: Type-size tokens do not reach compiled components. Keep as a documented limit, or make the app read type tokens from variables? → A: not answered; kept as a documented limit (type edits change previews and artboards only).
- Q2: Commit the work? → A: not answered; nothing committed.

## Blocking Questions

None open. Unanswered, with defaults used: the two questions above.

## Context

Designers want to change the Staunch app's look in Claude, without a server or code on screen, and have the developer pull exactly what changed into this repo. The repo is the source of truth; two private Claude artifacts are the designers' workspace.

## Audience & Roles

| Role          | Where they meet this                                                | Can they use it?                                        |
| ------------- | ------------------------------------------------------------------- | ------------------------------------------------------- |
| Designer      | The Design System artifact and the page canvas, through Claude chat | Yes: edits tokens, `overrides.css`, pictures, artboards |
| Developer     | `scripts/design/`, `design/RUNBOOK.md`, the two skills              | Yes: pulls, applies, pushes                             |
| Everyone else | nothing                                                             | No (artifacts are private to the owner)                 |

## Current State

Both artifacts exist (see `plan.md`, "Phase 1-6 results"). The Design System holds 1,025 files; the canvas holds 504.

## Proposed Change

Delivered as built. A Design System artifact with tokens, `overrides.css`, 103 component entries (one per section of the app's design-system page), every file of `public/images|logos|icons|videos`, and a compiled component bundle that also exposes 13 whole pages. A canvas with 26 artboards (13 pages at 1440 and 390). Tools in `scripts/design/` build, check, diff, apply and verify. `design/RUNBOOK.md` and two local skills describe pull and push.

## Source of Truth

The repo owns code, tokens and pictures. The artifact owns designers' unmerged edits until a pull accepts them. `design/.sync/manifest.json` and `canvas-manifest.json` record the last accepted artifact state.

## Acceptance Criteria

1. WHEN a token in `tokens.json` changes THE SYSTEM SHALL repaint every component preview and page artboard from that token. (Verified on `--color-primary-650`, Phase 0.)
2. WHEN a rule is written for `.ds-c-<Name>` in `overrides.css` THE SYSTEM SHALL restyle that component on the Design System page and on every page artboard. (Verified: one `.ds-c-Button` rule changed 130 of 130 buttons in the showcase and every button on Landing, Healthtech and Our Work.)
3. WHEN a picture is replaced at the same path under `site-assets/` THE SYSTEM SHALL show the new picture in every Design System preview that uses it. The canvas copy needs a copy step (see Known limits).
4. THE SYSTEM SHALL contain every file under `public/images`, `logos`, `icons` and `videos` in the Design System. (806 files published; pull verifies hashes.)
5. WHEN `pull.mjs plan` runs THE SYSTEM SHALL list exactly the files changed in the artifact since the last baseline.
6. IF the artifact differs from the mirror after a pull THEN `pull.mjs verify` SHALL fail and name the files.
7. IF the app's tokens and the artifact's `tokens.json` differ THEN `npm run design:check-tokens` SHALL fail (CI runs it on pull requests).
8. WHEN `npm run design:check` runs THE SYSTEM SHALL fail on a page that renders empty, a console error, or horizontal overflow.
9. No secrets or env files appear in `design/`.
10. WHEN a link to another page of the app is clicked on a page artboard THE SYSTEM SHALL open that page's artboard at the same width. (Verified locally on file:// with the canvas runtime: Home to AI via the "What we do" menu, Healthtech, Our work, a case study, Company (coming soon), privacy, the logo, and an unknown case study to the 404 artboard.)

## Done When

A designer asks Claude in the artifact for a token, component, picture or page change, and the developer pulls it with one plan command and applies it with the runbook, without comparing files by hand.

## Known limits

- Type sizes inside compiled components do not follow `tokens.json`.
- 33 of 103 entries show no hook of their own in their preview (overlays that render only when open, motion demos, a few components that ignore `className`); `design/.sync/hook-coverage.json` lists them. Structural changes always need the developer.
- The canvas has a 512-file cap: it holds the 467 pictures its pages draw and no videos or flags. After a picture changes in the Design System it must also be copied to the canvas.
- Shadows are flattened to literal colours in `tokens.json`; 14 shadows, timing and gradients stay in code.
- Only four case studies exist in the app, so only four artboards.

## Must Not Change

App code under `app/`, `public/`, token CSS files. Only `scripts/design/`, `design/`, CI, `package.json` scripts, ignore files and `eslint.config.js` (design scripts) changed.

## Out of Scope

Sharing or publishing the artifacts to others, a Figma bridge, applying component structure changes automatically.

## Testing Plan

| Layer                | What                                                       | Count       |
| -------------------- | ---------------------------------------------------------- | ----------- |
| Render check         | every page at 1440 and 390, every showcase section at 1100 | 129 renders |
| Token drift          | exported tokens equal the artifact's                       | 1           |
| Hash verify          | both artifacts equal the mirror                            | 2           |
| Override propagation | one rule across showcase and three pages; page scope       | 5           |

## Rollback Plan

Republish the mirror's files over the artifact; hashes match the recorded baseline. Remove `design/`, `scripts/design/` and the workflow to leave the repo as before.

## Files Reference

| File                                                | Change                          |
| --------------------------------------------------- | ------------------------------- |
| `scripts/design/*`                                  | build, check, diff, apply tools |
| `design/`                                           | mirrors, sync state, runbook    |
| `.github/workflows/design-tokens.yml`               | token drift check               |
| `package.json`                                      | `design:*` scripts              |
| `.gitignore`, `.prettierignore`, `eslint.config.js` | ignore generated design output  |
