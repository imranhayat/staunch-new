# Delivery log: CRUD implementer (spec 004)

Branch `feature/crud-design-alignment` (nothing committed). Newest entries at the bottom.

## 2026-11-27 Entry 1: read-through and measurements

Design boards rendered (AT-02, V2-01, FL-P02, FL-P03, FL-P04, PA-19, PA-20, C1, LS-01, SA-K01, FL-P15) into the scratchpad `crud/design/`.

Measured design values (AT-02, 1440 wide) versus the current `/crud` (before):

| Item                      | Design                                                                                                                 | Before (ours)                                             |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Page rhythm gap           | 12px (header margin-bottom 4)                                                                                          | 24px (`gap-6`)                                            |
| Tab row                   | underline tabs, 6/9px padding, 20px side, hairline under the row, counts as plain text pill                            | pill `Segmented` track                                    |
| Filter row                | 32px high, gap 6px, filters left, search right (320px wide, 32px, radius 12)                                           | 32px row, gap 8px, search `w-search`                      |
| Filter trigger            | 32px, radius 10-12, `Label: value` (value in accent), border and faint fill when a value is set, caret turns when open | none (toolbar slot only)                                  |
| Table card                | radius 14 (`rounded-table`), 1px #ECECF0 border, no shadow                                                             | radius 20, `shadow-sm`                                    |
| Column lines              | none (`border-inline:0`)                                                                                               | vertical lines (table default `showVerticalLines = true`) |
| Header row                | 40px, 13px / 500 / fg-tertiary, faint violet fill                                                                      | 40px, 12px / 500 (shared table, not touched)              |
| Select column             | 44px, 18px box radius 6                                                                                                | helper gives 42px, 18px box radius 6 (reused)             |
| Footer                    | outside the card, 12px top, 4px side, 14px fg-tertiary text left, pager + `N /page` right                              | inside the card, bordered, `Rows` select left             |
| Empty (no data, no query) | no toolbar, no card: centred state with actions                                                                        | card with empty state inside                              |
| No results                | card keeps its header row, centred state with Clear search                                                             | same, no action                                           |

## Plan

1. types + `use-crud-filters` + `use-crud-selection`
2. restyle: tabs, toolbar, filters row, card, footer, empty / no-results
3. selection column + selection bar + bulk actions
4. demo
5. verification (typecheck, eslint, prettier, hardcode grep, Playwright light + dark, caller HTML diff)

(Progress entries follow.)

## Entry 2: first implementation pass (typecheck green)

Added in `app/shared/ui/crud/`: `use-crud-filters.ts` (URL state `f_<key>`, page reset in the same URL update), `use-crud-selection.ts`, `crud-filter-dropdown.tsx` (single + multi, reuses `useDropdown`, `DropdownMenu`, `DropdownItem`, `Button`), `crud-tabs.tsx` (TabRow + underline Tabs + TabCount via `badge`), `crud-selection-bar.tsx` (reuses `TableSelectionToolbar`, `CrudDeleteDialog`), `crud-screen-header.tsx`, `crud-row-actions-config.ts`, `crud-screen-props.ts`. Reworked `crud-screen.tsx`, `crud-toolbar.tsx`, `crud-pagination.tsx` (footer outside the card), `crud-status.tsx` (`CrudNoResults`), `crud-table.tsx` (selection, no column lines, checkbox click guard), `crud-row-actions.tsx` (ghost trigger). Demo split into `crud.tsx` + `crud-demo-data.tsx`.

Temporary: `CrudPage.tsx` patched and `sections/crud-probe.tmp.tsx` added to snapshot a caller-like (no new props) screen before and after. Both are removed at the end (original saved in the scratchpad).

## Entry 3: behaviours verified on /crud (Playwright headless, light + dark)

Scripts in the scratchpad `crud/flow1.mjs` (tabs, search, filters, URL, reload), `flow2.mjs` (selection, bulk actions), `flow3.mjs` (sort, paging, keyboard, row menu, create, edit, delete, first-run state). Result: 29/29, 35/35, 34/34 in light and in dark, no console errors.

Fixes found while testing: the filter trigger is `role="combobox"`, which has no name from content, so it now carries an `aria-label` (`Label` or `Label: values`). `TableSelectionToolbar` forces its own `data-slot`, so the selection bar is wrapped in `data-slot="crud-selection-bar"`.

## Entry 4: measurements, lint, callers

Temporary probe (CrudPage patch + `crud-probe.tmp.tsx`) removed; `CrudPage.tsx` is back to its original (not in the diff).

After-state measurements on `/crud` (1440 wide, light) against the design (AT-02):

| Item                 | Design                                                                               | Ours now                                                                                               |
| -------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Page gap             | 12px                                                                                 | 12px                                                                                                   |
| Tab row height       | 37px, hairline under the tab                                                         | 37px (DS row's 13px underline offset overridden to 1px with className only)                            |
| Selected tab / count | `#5B4FC9`, count 11/500 at 12% accent                                                | same (DS tab, unchanged)                                                                               |
| Filter row           | 32px, gap 6                                                                          | 32px, gap 6                                                                                            |
| Filter trigger       | 32px, radius 12, 14/500, border `#D4D4DB`                                            | 32px, radius 12, 14/500, `rgb(212,212,219)`; value in accent and violet edge once set                  |
| Search               | 320 x 32, radius 12                                                                  | 320 x 32, radius 12                                                                                    |
| Table card           | radius 14, 1px `#ECECF0`, no shadow                                                  | radius 14, 1px `rgb(236,236,240)`, no shadow                                                           |
| Header row           | 40px, 13/500                                                                         | 40px, 12/500 (shared table; not changed)                                                               |
| Select column        | 44px, 18px box radius 6                                                              | 42px (existing helper), 18px box radius 6                                                              |
| Row height           | 48 (single line)                                                                     | 48                                                                                                     |
| Footer               | outside the card, 14px tertiary text, pager buttons 32px radius 10, `N /page` select | outside the card, 14px `fg-tertiary`, pager buttons 34x32 radius 10, `N /page` combobox 32px radius 12 |

`npm run typecheck` clean, `npx eslint` on the crud folder and demo files clean (whole-repo `npm run lint`: 0 errors, 4 warnings, none in changed files), prettier clean.

Callers (Users, SMS logs): compared the normalised DOM of a caller-like screen (no new props) before and after. Only differences: segmented tabs became underline tabs (`radiogroup/radio` to `tablist/tab`), the row menu trigger is ghost, the footer moved out of the card (same "Showing x – y of N" text, `Rows per page` combobox kept, Previous/Next buttons are icon buttons named "Previous page" / "Next page"), and the no-results state gained a "Reset search" button.

## Entry 5: final state

Final runs (light and dark): flow1 29/29, flow2 35/35, flow3 34/34, selectors 19/19 (includes 390px width: no page scroll, selection works). typecheck, eslint (crud + demo), prettier clean.

Open items for the owner (also in the final report):

- e2e page objects `UsersPage.selectTab/expectTabSelected/expectTabs` and `CrudDemoPage.selectTab` use `getByRole('radio')` + `toBeChecked()`; underline tabs are `role="tab"` + `aria-selected`, so those selectors no longer resolve. Not edited (spec: page objects must not change).
- Range wording stays "Showing x – y of N items" (the design says "Viewing 1-8 of 42 results") because the mocked specs assert the current text.
- No-results button is "Reset search" / "Clear filters" (not "Clear search") because the search input's clear button already has that accessible name.
- Not verified: `paramPrefix` with `filterConfig` (code path only), screen-reader output of the live region, Users / SMS logs routes (need sign-in), the real e2e suites (not run: localhost testing was limited to `/crud`).
- Missing: empty-state illustrations (design uses folder illustrations; we use the existing icon frame), a token for the 220px filter menu min width (JS prop in px), `fg-muted`-grey footer text of the design (we use `fg-tertiary` for contrast).
