---
review: draft
---

# Plan: CRUD screen aligned with the design file

## Approach

Change `app/shared/ui/crud` in place. One implementer works sequentially because the files are coupled (`types.ts`, `crud-screen.tsx`, `use-crud-list.ts`, `use-crud-query-state.ts`): (1) measure the design's list screens; (2) restyle toolbar, tabs (reuse `shared/ui/tabs` underline), table card, footer, empty and no-results; (3) add `filterConfig` (reuse `shared/ui/dropdown` / `multi-select`) with URL state; (4) add `selectable` (reuse the table's selection column and `shared/ui/checkbox`) with the selection bar; (5) update the `/crud` demo section to exercise everything; (6) verify with Playwright on the demo. Then an independent verifier.

## Alternatives Considered

| Option                              | Why not chosen                                          |
| ----------------------------------- | ------------------------------------------------------- |
| New `DataScreen` component          | Owner wants the existing CRUD component changed         |
| Selection always on                 | Would add dead checkboxes to pages without bulk actions |
| Filters only via the `toolbar` slot | Owner chose a declarative prop                          |

## Risks & Mitigations

| Risk                                | Likelihood | Mitigation                                                    |
| ----------------------------------- | ---------- | ------------------------------------------------------------- |
| Breaking Users/SMS logs/email logs  | Medium     | additive props only; compare their HTML before and after; e2e |
| URL state clashes (prefixes)        | Medium     | reuse `use-crud-query-state` helpers and `paramPrefix`        |
| Selection state stale after refetch | Medium     | clear on page/search/filter/tab change; key by row id         |
| Files over 300 lines                | Medium     | split parts files inside the crud folder                      |

## Release Gate

| Gate                                                | Status  | Evidence | Date |
| --------------------------------------------------- | ------- | -------- | ---- |
| All Acceptance Criteria met                         | pending |          |      |
| No regression; every Must Not Change item unchanged | pending |          |      |
| /crud demo end to end, light and dark               | pending |          |      |
| Callers unchanged (Users, SMS logs, email logs)     | pending |          |      |
| No secrets, keys, or credentials in the diff        | pending |          |      |

## Review Sign-off

| Review | Reviewer | Verdict | Date | Notes |
| ------ | -------- | ------- | ---- | ----- |
