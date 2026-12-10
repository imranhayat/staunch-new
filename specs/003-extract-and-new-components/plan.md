---
review: draft
---

# Plan: Extract embedded components and add new components

## Approach

Extraction first (zero visual change, proven by a before/after pixel diff of the existing sections), then new components, in parallel waves with disjoint folders. Waves: G1 (E1, E2, E3), G2 (E4, E5, E6), G3 (E7, E8, E9, E10; N9 date-nav and schedule-grid were built then withdrawn, see spec Q5), H1 (N1, N2, N3), H2 (N4, N5, N6), H3 (N7, V5 list/detail panel/feed), H4 (N8 tree), H5 (V1, V2, V3, V4, V6, V7). Each agent follows `design-file-analysis/IMPLEMENT-BRIEF-003.md` and logs to `delivery/<wave>.md`. The coordinator registers sections (`constants.ts`, `DesignSystemPage.tsx`), adds tokens/icons, and runs the verifier.

## Alternatives Considered

| Option                                 | Why not chosen                                                |
| -------------------------------------- | ------------------------------------------------------------- |
| Move sub-parts and update every caller | Violates Rule zero and AC1; re-exports keep callers untouched |
| One giant wave                         | Folder collisions, usage-limit risk                           |
| Build only DS-defined units            | Owner selected all groups                                     |

## Risks & Mitigations

| Risk                                                                   | Likelihood | Mitigation                                                                                         |
| ---------------------------------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------- |
| Extraction changes rendering or import cycles                          | Medium     | pre-extraction screenshot baseline per section, circular-import check, typecheck                   |
| Parallel agents edit shared files (`index.ts` of parents, DS registry) | Medium     | parent `index.ts` edits owned by the extraction agent of that parent; registry by coordinator only |
| Components built with no spec evidence (design-file-only)              | Medium     | design-file measured values from `analysis/components-to-add.md`; flag gaps                        |
| File size > 300 lines                                                  | Low        | split into parts files                                                                             |

## Release Gate

| Gate                                                | Status  | Evidence | Date |
| --------------------------------------------------- | ------- | -------- | ---- |
| All Acceptance Criteria met                         | pending |          |      |
| No regression; every Must Not Change item unchanged | pending |          |      |
| Behaviour audit (exports/props/imports vs HEAD)     | pending |          |      |
| Deep visual pass, light + dark                      | pending |          |      |
| Conventions audit (folder, rules, tokens, a11y)     | pending |          |      |
| No secrets, keys, or credentials in the diff        | pending |          |      |

## Review Sign-off

| Review | Reviewer | Verdict | Date | Notes |
| ------ | -------- | ------- | ---- | ----- |
