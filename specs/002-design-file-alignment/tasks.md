# Tasks: Design file alignment

## Setup

- [x] Branch `feature/design-file-alignment` from `main`
- [x] Spec, plan, analysis copies
- [x] Foundation tokens `ds-design-file.css` + type styles `label-13`, `body-13`, `badge` (AC1)
- [x] 30 icons (AC4)
- [ ] Reference harness: design-file CSS stack option for `ds-compare.mjs` + DF cases (AC2)

## Flows

### Flow: component restyles (AC2, AC3, AC6)

- [ ] Wave A: dialog, tag/badge, checkbox/switch/radio/choice, toast
- [ ] Wave B: button, icon button, field, input/textarea/search, chip, segmented, OTP, file uploader
- [ ] Wave C: shared pop-up surface (dropdown-menu, popover, dropdown, multi-select, combobox, command, hover-card), sheet
- [ ] Wave D: avatar, card, stat, empty state, stepper wizard, progress
- [ ] Wave E: sidebar, tabs, table, pagination, page header, calendar theme
- [ ] Wave F: auth layout, settings layout (feature code)

### Flow: layout values (AC5)

- [ ] Phase 4: page padding 24, table rows, th 13px, sidebar top padding 20, stat value, titles tracking

## Other Tests

- [ ] typecheck, lint, prettier, mocked e2e
- [ ] behaviour audit vs main

## Deep Regression Pass (before shipping)

- [ ] verifier agent: every touched component, every state, light + dark
