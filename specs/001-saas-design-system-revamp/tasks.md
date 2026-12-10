# Tasks: SaaS Temp Design System revamp

## Setup

- [ ] Foundation: tokens, base styles, motion CSS (AC1)
- [ ] Icons ported to `app/shared/ui/icons` (AC4)
- [ ] Skill, agents and harness scripts (AC2, AC3)

## Flows

### Flow: Components in waves (AC2, AC5, AC6)

Wave 1 Actions and forms: button, icon-button, input, textarea, search, select/dropdown, checkbox, radio, switch, chip, field/label, combobox, custom dropdown/multi-select, otp, date/time pickers, file/photo upload.
Wave 2 Display and feedback: avatar, badge, tag, card, stat, alert, banner, toast, tooltip, empty-state, skeleton/spinner/progress, divider, list, tree, link.
Wave 3 Navigation and overlays: tabs, segmented, breadcrumb, pagination, stepper, menu/dropdown-menu, popover, dialog, sheet/drawer, sidebar, page layout, top bar, table and table screen, date nav, schedule grid, cover.
Wave 4 Web-only restyle: accordion, collapsible, carousel, chart, slider, sortable, resizable, command, hover-card, toggle, toggle-group, kbd, copy-input, phone-input, group-container, form-page-header, crud, scroll-area, aspect-ratio, separator, choice-card.

- [ ] Wave 1 ported and verified
- [ ] Wave 2 ported and verified
- [ ] Wave 3 ported and verified
- [ ] Wave 4 restyled and verified
- [ ] Every `app/features/**` screen checked on the new tokens

## Other Tests

- [ ] `npm run typecheck`, `npm run lint`, `npm run format`
- [ ] Mocked Playwright specs (`npm run e2e`) green

## Deep Regression Pass (before shipping)

- [ ] `ds-visual-verifier` runs every component, every state, light + dark; report logged in `plan.md` Delivery Log
