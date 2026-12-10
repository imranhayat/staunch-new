---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: imran
branch: feature/design-file-alignment
---

# Extract embedded components and add new design-system components

## Clarifications

### Session 2026-11-27

- Q1: Which embedded parts get their own folder and Design System section? → A (owner): all four groups: Stat parts + Summary card; Tabs/Avatar/Choice parts; Input/Phone/Progress/Tooltip parts; Calendar parts.
- Q2: Which new components are built? → A (owner): all four groups: core five; variants of existing; password rules list; DS list/tree primitives.
- Q3: Conventions? → A (owner): follow the previous components exactly: folder structure, files, `.claude/rules/*`, conventions (see Conventions below).
- Q4: Earlier "new components are out of scope" in spec 002? → A: superseded for this spec; spec 002 stays design-only.
- Q5 (2026-11-27): Date nav and Schedule grid? → A (owner): **removed**. Only components extracted from the calendar stay; event-chip is extracted from the calendar, date-nav and schedule-grid were built new from the DS READMEs and the calendar already covers them.
- Defaults taken: same branch as spec 002 (its work is uncommitted and cannot be split cleanly); extraction keeps every old import path working through re-exports (no call-site edits); new components are CSS/markup only, no new behaviour beyond what the DS or design file shows; where the DS has a README/preview (List, Tree, ScheduleGrid, DateNav) the DS is the reference, otherwise the design file's measured values (`analysis/components-to-add.md`).

## Context

Several reusable pieces live inside a parent component's folder and are only shown inside the parent's Design System section (StatIcon, BarList, KeyValueList inside Stat; SummaryCard inside Card; TabCount/TabRow inside Tabs; AvatarGroup; ChoiceList; Field/InputClear/InputHelper; CountrySelect; ProgressCircle; TruncatedText; the date-picker month grid; the calendar feature's event chip). The design file also draws components our system lacks (`analysis/components-to-add.md`), and DS 0.33 ships List, Tree, DateNav and ScheduleGrid that the web does not have.

## Audience & Roles

Engineers building product screens and the design team reviewing `/design-system`. No end-user role change.

## Current State

Each web component is `app/shared/ui/<kebab>/{<name>.tsx,types.ts,constants.ts,utils.ts,index.ts}` with `data-slot`, token-only Tailwind maps, a section file `app/features/design-system/components/sections/<name>.tsx`, and an entry in `app/features/design-system/constants.ts` + `DesignSystemPage.tsx` (coordinator-owned). `use-project-components.md` required asking before creating components; the owner now approves the lists below.

## Scope: units

### Group E (extract; no visual or behaviour change)

| ID  | New folder(s) (`app/shared/ui/…`)            | From                                | DS section                          |
| --- | -------------------------------------------- | ----------------------------------- | ----------------------------------- |
| E1  | `stat-icon/`, `bar-list/`, `key-value-list/` | `stat/`                             | Stat Icon, Bar List, Key Value List |
| E2  | `summary-card/`                              | `card/summary-card.tsx`             | Summary Card                        |
| E3  | `tab-count/`, `tab-row/`                     | `tabs/`                             | Tab Count, Tab Row                  |
| E4  | `avatar-group/`                              | `avatar/`                           | Avatar Group                        |
| E5  | `choice-list/`                               | `choice-card/`                      | Choice List                         |
| E6  | `field/`, `input-clear/`, `input-helper/`    | `input/`                            | Field, Input Clear, Input Helper    |
| E7  | `country-select/`                            | `phone-input/`                      | Country Select                      |
| E8  | `progress-circle/`                           | `progress/`                         | Progress Circle                     |
| E9  | `truncated-text/`                            | `tooltip/`                          | Truncated Text                      |
| E10 | `calendar/` (month grid), `event-chip/`      | `date-picker/`, `features/calendar` | Calendar, Event Chip                |

The old folder's `index.ts` keeps exporting the same names (re-export from the new folder). Props, types and defaults are unchanged. Each unit gets its own section (specimens for every variant/state) and nav entry; the parent's section stays.

### Group N (new)

| ID  | Folder                       | Source of truth                                    | Notes                                                                                  |
| --- | ---------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------- |
| N1  | `icon-tile/`                 | design file C2                                     | size 32/36/44, tone, shape; existing icon holders are NOT rewired (optional follow-up) |
| N2  | `status-dots/`               | C3                                                 | `role="img"` + text label prop, states a/m/u/empty                                     |
| N3  | `date-tile/`                 | C4                                                 | `<time datetime>`, status tints                                                        |
| N4  | `timeline/`                  | C6                                                 | `ol`, tones, optional nested                                                           |
| N5  | `sub-nav/`                   | C12                                                | vertical nav links, `aria-current`                                                     |
| N6  | `password-rules/`            | C17; promote `shared/lib/PasswordRequirements.tsx` | old export stays, re-exports                                                           |
| N7  | `list/`, `detail-panel/`     | DS List README                                     |                                                                                        |
| N8  | `tree/`                      | DS Tree README + C9 rich rows                      |                                                                                        |
| V1  | stepper `dots` variant       | C5                                                 | optional prop, default unchanged                                                       |
| V2  | page header `entity` variant | C10                                                | `page-layout`                                                                          |
| V3  | file row                     | C11                                                | extends file-uploader row                                                              |
| V4  | sheet `closeRail` option     | C13                                                | optional prop                                                                          |
| V5  | list row `feed`              | C15                                                | on `list/`                                                                             |
| V6  | table `frozenColumns` option | C16                                                | optional prop                                                                          |
| V7  | choice tile grid             | C18                                                | `choice-list` layout prop                                                              |

## Conventions (every unit; verified by the verifier)

1. Folder: `app/shared/ui/<kebab>/` with `<name>.tsx` (one named export, React 19, `ref` as a prop, `data-slot`, `data-size`/`data-variant`/`data-tone`/`data-state` attributes), `types.ts`, `constants.ts` (Tailwind class maps), `utils.ts` (class builders), `index.ts`; compound parts in sibling files; each file ≤ 300 lines (350 hard stop).
2. Rules in `.claude/rules/`: `atomic-components`, `design-tokens` (tokens only; no hex/rgba/px literals for colour, radius, shadow, duration, font size), `icons` (local icon components, no inline SVG paths), `shared-ui-primitives` (Radix for focus trap/popup/roving), `use-project-components` (no raw `<button>`/`<input>`), `reuse-existing-code`, `scrollbar`, `routes`, `npm`, `no-assumptions`, `no-env-access`, `no-dev-server`, `no-localhost-preview`, `no-figma-comments`. Imports from the folder, never the `@/shared/ui` barrel; named exports only.
3. Skill `.claude/skills/saas-ds-port/` references (`conventions.md`, `translation-guide.md`, `token-map.md`, `cases-format.md`): DS cases in `cases/` for DS-defined components (`ds-compare.mjs`), `cases-df/` for design-file-only ones.
4. Accessibility: roles, names, `aria-current`/`aria-pressed` where relevant, keyboard operation, `focus-visible` ring, reduced motion, AA contrast (never `fg-muted` for readable text), colour never the only signal.
5. Design System page: one section file per component (`sections/<name>.tsx`) with `<DsCase id>` specimens for every variant/state; registration in `constants.ts` and `DesignSystemPage.tsx` is done by the coordinator.
6. Rule zero (behaviour sacred) applies to every extraction (E*) and variant (V*): old exports, props, defaults and import paths keep working exactly.

## Acceptance Criteria

1. WHEN a unit of Group E is extracted THE SYSTEM SHALL keep all existing imports working and render identically (pixel diff 0 against its pre-extraction render in light and dark), and the unit SHALL have its own folder, section and nav entry.
2. WHEN a unit of Group N or V is built THE SYSTEM SHALL provide the folder structure and attributes of Conventions 1 to 2, a section with a specimen for every variant, size, tone and state, and pass the diff harness (DS-defined: `ds-compare`; design-file-only: `ds-compare --ref df` or measured computed-style assertions) in light and dark.
3. WHEN a new optional prop or variant is added to an existing component THE SYSTEM SHALL leave default behaviour and every existing prop unchanged.
4. WHEN `/design-system` loads THE SYSTEM SHALL list every new section in the sidebar nav and render it without console errors in light and dark.
5. WHEN `npm run typecheck`, `npm run lint`, `npx prettier --check` and the mocked Playwright specs run THE SYSTEM SHALL pass as on `main`.
6. IF a unit needs a token, icon or interaction the system lacks THEN THE SYSTEM SHALL use the nearest token and list the gap for the owner (no invented behaviour).

## Must Not Change

Public props, defaults, exports, import paths, files used by callers, hooks and behaviour of existing components; routes, GraphQL, auth. Spec 002 deliverables.

## Out of Scope

Command palette, heatmap grid, body-region picker, feature-level screens (request card, patient row, charts, viewers, import wizard, drawers, onboarding, provider directory), marketing hero / auth video, mobile app screens, illustration asset set, rewiring existing icon holders onto `icon-tile`.

## Done When

- [ ] Every AC met; plan release gates `passed` or `waived`
- [ ] Per-unit delivery log in `delivery/` and verifier report
- [ ] `npm run typecheck`, `lint`, `prettier --check`, mocked e2e green
- [ ] `status: human-review`; only the approver sets `done`
