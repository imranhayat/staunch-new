# Tasks: CRUD screen aligned with the design file

## Setup

- [x] Branch `feature/crud-design-alignment`, spec, plan, tasks
- [x] Design references copied to `design-file-analysis/crud-ref/`

## Flows

### Flow: look (AC1, AC2, AC5, AC6, AC7)

- [ ] Measure the design list screens (tab row, filter row, table card, header, rows, footer, empty, no-results)
- [ ] Restyle toolbar, underline tabs, table card, footer, empty and no-results; keep behaviour

### Flow: filters (AC3)

- [ ] `filterConfig` types, rendering, URL state, page reset, `fetchPage` params

### Flow: selection (AC4)

- [ ] `selectable` checkbox column, header tri-state, reset rules, selection bar and bulk actions

### Flow: demo (AC10)

- [ ] Update the `/crud` demo section to use every feature

## Other Tests

- [ ] typecheck, lint, prettier (AC9)
- [ ] CRUD-related mocked e2e compared to base (AC8, AC9)
- [ ] Callers unchanged (AC8)

## Deep Regression Pass

- [ ] Verifier: `/crud` end to end, light and dark, every state
