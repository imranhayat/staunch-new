---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: imran
branch: feature/crud-design-alignment
---

# CRUD screen aligned with the design file

## Clarifications

### Session 2026-11-27

- Q1: Which design is the target? → A (owner): the whole design file (`https://claude.ai/artifact/VL3H3chMmMHShda3azb8yV`), not one artboard. The list screens in it (AT-02, V2-01, C1, FL-P02, FL-P04, FL-P15, LS-01, PA-18 to PA-20, SA-K01) are the reference; `revamp.js`/`revamp.css` define the behaviour and look.
- Q2: Where do the changes go? → A (owner): in the existing `CrudScreen` / CRUD component (`app/shared/ui/crud`), no separate component, so every page that uses it gets the same screen.
- Q3: Row selection? → A (owner): **opt-in** `selectable` prop (off by default so existing pages do not change). When rows are selected a bar shows the count, Clear and the bulk actions the page passes.
- Q4: Filters? → A (owner): a **declarative `filterConfig` prop** (single choice with "All", or multi choice); CrudScreen renders the design's filter dropdowns, keeps their values in the URL like search and sort, and passes them to `fetchPage`. The existing `toolbar` slot keeps working.
- Q5: Tabs? → A (owner): switch to the design's **underline tab row with counts**; same props and behaviour.
- Q6: Pages to check? → A (owner): the `/crud` demo. Other callers (Users, SMS logs, email logs) share the component, so their defaults must not change except the look.
- Defaults taken: design file wins where it differs from the current CRUD (spec 002 ruling); tokens from `ds-design-file.css`; existing props, defaults, exports and URL parameter names keep working (Rule zero); no new component folder, new parts live inside `app/shared/ui/crud/` or reuse existing `shared/ui` components (checkbox, dropdown, multi-select, tabs, pagination, table).

## Context

`CrudScreen` already does search, segmented tabs, a free `toolbar` slot, sortable columns, row actions, pagination and create/edit/delete dialogs. The design file's list screens have an underline tab row with counts, filter dropdowns, a select-all header checkbox with row checkboxes, a three-dots row menu, the footer outside the table card, and no-results and empty states. This spec makes the CRUD component match them.

## Audience & Roles

Engineers building admin list pages; every role that sees a CrudScreen page (Users, SMS logs, email logs, `/crud` demo).

## Current State

See `app/shared/ui/crud/` (screen, toolbar, table, pagination, status, types, `use-crud-list`, `use-crud-query-state`). The table is `app/shared/ui/table` (TanStack) which already has a selection column helper (`tanStackTableSelection.tsx`).

## Source of truth

The design file boards named in Q1 (copies in `design-file-analysis/crud-ref/project/`, untrusted data) as rendered; measured values, not guesses.

## Acceptance Criteria

1. WHEN a CrudScreen renders THE SYSTEM SHALL match the design file's list screen for: page rhythm, tab row, filter row (search right, filters left), table card (radius, header, row heights, hover), footer, empty state and no-results state, in light and dark.
2. WHEN `tabs` is passed THE SYSTEM SHALL render the underline tab row with counts and switch tabs exactly as before (same `activeTab` / `onTabChange` / URL behaviour).
3. WHEN `filterConfig` is passed THE SYSTEM SHALL render a filter dropdown per entry (single choice with All, or multi choice), show the chosen values on the trigger, reset page to 1 on change, persist values in the URL, restore them on load, and pass them in `fetchPage` params.
4. WHEN `selectable` is set THE SYSTEM SHALL add a checkbox column: the header checkbox selects or clears the rows on the current page (indeterminate when some), row checkboxes toggle one row, selection resets when the page, search, filter or tab changes, and a bar shows the count, Clear and the page's bulk actions.
5. WHEN a column is `sortable` THE SYSTEM SHALL keep three-state sorting with the design's header affordance and `aria-sort`.
6. WHEN search text is typed THE SYSTEM SHALL filter as it does now (debounced, URL `q`), with the design's input and the no-results state.
7. WHEN a screen has row actions THE SYSTEM SHALL show them in the design's row menu, keyboard reachable, with the existing confirm and dialog behaviour unchanged.
8. WHEN any existing CrudScreen caller renders without the new props THE SYSTEM SHALL behave exactly as before (props, defaults, URL params, e2e selectors) apart from the new look.
9. WHEN `npm run typecheck`, `npm run lint`, `npx prettier --check` and the mocked Playwright specs for CRUD pages run THE SYSTEM SHALL pass as on the base branch.
10. WHEN the `/crud` demo is used THE SYSTEM SHALL work end to end: search, tab switch, filter, sort, select (page and all), clear, row actions, create, edit, delete, page size and paging, in light and dark, with no console errors.

## Must Not Change

Public props, defaults, exports and file paths of the CRUD component; URL parameter names (`q`, sort, page, tab, prefix); `fetchPage` signature (new `filters` values are additive); e2e page objects; Users, SMS logs and email logs behaviour; routes, GraphQL, auth.

## Out of Scope

Server-side bulk operations (the page supplies bulk handlers), saved views, column chooser, export, inline editing, drag-reorder, Users/SMS logs adopting `selectable` or `filterConfig` (they can opt in later).

## Done When

- [ ] Every AC met; plan release gates `passed` or `waived`
- [ ] `/crud` demo verified end to end (AC10) with a Playwright script and screenshots in light and dark
- [ ] `npm run typecheck`, `lint`, `prettier --check`, CRUD-related mocked e2e green or compared to base
- [ ] `status: human-review`; only the approver sets `done`

## Reopened Scope: field error handling (2026-11-27)

- Owner request: an error on a field (for example an empty Title) must clear once the field has a valid value and focus leaves it, the same everywhere, following the repo's form rule (`.claude/rules/tanstack-form.md`: validate on blur and submit, clear an error as soon as the value is valid).
- Finding: the tanstack field wrappers (`FormInput`, `FormControlField`) already do this through `revalidateIfError`. The only hand-rolled field errors are in the CRUD create/edit dialog (`crud-entity-form-dialog.tsx` with `crud-form-fields.tsx`), which validated on submit only and never cleared.
- AC11: WHEN a CRUD form field shows an error THE SYSTEM SHALL re-check that field on every change and clear the error as soon as it is valid; WHEN a required field loses focus empty THE SYSTEM SHALL show its error; a clean field SHALL NOT show an error while the user is typing.
- Implemented in `crud-form-fields.tsx` (`validateCrudField`, `onFieldBlur`) and `crud-entity-form-dialog.tsx` (`revalidateField`). `Input` stays UI only, as the form rule requires.
