# Tasks: Extract embedded components and add new components

## Setup

- [x] Spec, plan, tasks (AC1-6)
- [ ] Brief `IMPLEMENT-BRIEF-003.md`, baseline screenshots of parent sections (AC1)

## Flows

### Flow: extraction (AC1, AC3)

- [ ] G1: E1 stat parts, E2 summary-card, E3 tab-count/tab-row
- [ ] G2: E4 avatar-group, E5 choice-list, E6 field/input-clear/input-helper
- [ ] G3: E7 country-select, E8 progress-circle, E9 truncated-text, E10 calendar/event-chip (N9 date-nav and schedule-grid withdrawn, see spec Q5)

### Flow: new components (AC2, AC6)

- [ ] H1: N1 icon-tile, N2 status-dots, N3 date-tile
- [ ] H2: N4 timeline, N5 sub-nav, N6 password-rules
- [ ] H3: N7 list, detail-panel, V5 feed row
- [ ] H4: N8 tree
- [ ] H5: V1 stepper dots, V2 entity header, V3 file row, V4 sheet close rail, V6 table frozen columns, V7 choice tile grid

### Flow: registration (AC4)

- [ ] Coordinator: nav entries + sections in `constants.ts` / `DesignSystemPage.tsx`

## Other Tests

- [ ] typecheck, lint, prettier, mocked e2e (AC5)
- [ ] behaviour audit vs HEAD (exports, import paths)

## Deep Regression Pass

- [ ] verifier agent: every new section, every state, light + dark, conventions audit
