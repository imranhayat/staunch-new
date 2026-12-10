---
review: draft
---

# Plan: SaaS Temp Design System revamp

## Approach

1. **Foundation (sequential, one owner):** DS tokens into `app/shared/styles/ds-tokens.css` verbatim (light + `[data-theme='dark']`), exposed to Tailwind through `@theme inline` in `colors.css`/`app.css`; the legacy `brand-*`/`slate-*`/`surface-*` variables are re-pointed to DS tokens so unmigrated code keeps compiling. Base styles (focus outline reset, page gradient, type classes) and `ds-motion.css` for `@property`, keyframes and glows. DS 50 icons become `app/shared/ui/icons/`. Logos and illustrations move under `app/shared/assets`/`public/`.
2. **Skill + agents:** `.claude/skills/saas-ds-port` (workflow, token and component maps, scripts) with the `ds-component-porter` and `ds-visual-verifier` agents.
3. **Components in waves, in parallel by group** (each agent owns its own component folders and design-system sections; shared files are owned by the foundation owner).
4. **Verify:** reference render (DS README markup + `bundle.css`) vs web design-system page, screenshot and computed-style diff per state and theme. Fix until 0 diff.

## Alternatives Considered

| Option                                                 | Why not chosen                                                                    |
| ------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Import `bundle.css` verbatim and render DS class names | Exact by construction, but the user chose Tailwind utilities (current web style). |
| Use `preview.html` as the pixel reference              | 44 of 45 embed a stale indigo copy of the CSS.                                    |
| Keep Phosphor icons                                    | Never pixel-identical to Lucide 1.5 stroke.                                       |

## Risks & Mitigations

| Risk                                                                            | Likelihood | Mitigation                                                                                                                            |
| ------------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Cascade overrides in bundle.css (Revamp layer, lines 2974+) lost in translation | High       | Porter reads the _effective_ computed styles from the reference, not only the rule it is translating; the diff loop catches the rest. |
| Tailwind cannot express `@property`/keyframes/conic glows                       | Certain    | `ds-motion.css`, tokens only.                                                                                                         |
| DS has hardcoded values (Open decision 51)                                      | Medium     | Flag in Open Questions; add a token to `ds-tokens.css` only with a name, value per theme and usage note.                              |
| Parallel agents collide on shared files                                         | Medium     | Ownership rule in the skill: agents touch only their component folders and design-system section files.                               |
| Animations make screenshots flaky                                               | Medium     | Harness freezes transitions/animations in both pages; animated states are checked at fixed frames.                                    |

## Review Sign-off

| Review        | Reviewer | Verdict | Date | Notes |
| ------------- | -------- | ------- | ---- | ----- |
| Eng review    |          |         |      |       |
| Design review |          |         |      |       |

## Open Questions

- [ ] DS `tokens.css`/`tokens.json` disagree with `bundle.css` (e.g. `--fg-default: var(--gray-250)`). `bundle.css` is used. DS owner should regenerate.
- [ ] `--z-dropdown` is 20 in the DS and 35 in the web. DS value adopted; check nothing relies on 35.
- [ ] Open decision 51 hardcoded values in the DS bundle.

## Baseline

n/a, new behaviour (visual baseline = first harness run before each component is ported, stored in the scratchpad).

## Release Gate

| Gate                                                          | Status  | Evidence | Date |
| ------------------------------------------------------------- | ------- | -------- | ---- |
| All Acceptance Criteria met                                   | pending |          |      |
| No regression; every Must Not Change item unchanged           | pending |          |      |
| Deep regression pass clean (visual diff, light + dark)        | pending |          |      |
| No secrets, keys, or credentials in the diff                  | pending |          |      |
| (UI) Accessibility scan clean at mobile and desktop widths    | pending |          |      |
| (UI) Mobile network check: no hidden or oversized assets load | pending |          |      |
| (UI) Overlays and scroll lock clean after repeated open/close | pending |          |      |

## Requirement Traceability

| AC  | Test / evidence |
| --- | --------------- |
| 1-8 |                 |

## Delivery Log

- 2026-11-25: parity pass against the updated artifact (see `audit-2026-11-25.md`). Built ScheduleGrid; mounted DateNav, List, Tree, PageLayout, Stat sections; addressed notes 1-4, 6-9, 11-23 (note 5 tonal: no CSS difference found, awaiting a concrete repro). `typecheck`, `eslint` (0 errors), prettier clean; light/dark/390px render of every section: no console errors, no horizontal overflow. Not done: dark/390 visual review of every section, TableScreen tabs/page header, sidebar "pinned" state.
- 2026-11-25: List deferred by the user (unsure of the design). `ListSection` stays in `sections/list.tsx` but is not mounted or in the nav; re-add both when ready.
- 2026-11-26: ScheduleGrid removed (component and design-system section). The full calendar feature (`app/features/calendar`, merged from the remote branch) covers it.
