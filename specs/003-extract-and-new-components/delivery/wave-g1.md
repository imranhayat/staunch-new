# Wave G1 delivery log (E1, E2, E3)

Branch `feature/design-file-alignment`, nothing committed. Extraction only: no props, defaults, DOM, classes or `data-*` attributes changed.

## Method

- Baseline (before any edit): Playwright, light and dark, element screenshots of every `[data-case]` in the parent sections `#stat` (11), `#card` (15), `#tabs` (6), plus each section's `outerHTML`.
- Equivalence proof (after): the dev server's `/design-system` returned 500 for a long stretch (another wave's half-written `@/shared/ui/calendar`), and later other waves' changes moved the page, so a page-to-page byte diff was unreliable. Two checks replace it:
  1. Section `outerHTML` of `#stat`, `#card`, `#tabs` after extraction equals the baseline in light and dark (ignoring React's SSR `<!-- -->` markers and `style="width:100%"` vs `width: 100%;` serialisation).
  2. A throwaway harness (since deleted) rendered the pre-extraction source (class strings copied verbatim) and the extracted components in the same host, same position, and compared: 0 differing pixels and byte-identical HTML, light and dark. Specimens: StatIcon x5 tones, BarList (0, 63, 82, 100 percent), KeyValueList (incl. long wrapping value), SummaryCard (head with badge, rows with avatar, text and button, truncation, plain), TabCount (pill and underline, selected and unselected), TabRow (default and inside `data-detail="open"`, with the folded Filters button).
- Page-to-page PNG diff vs the baseline (for the record): 34 of 64 cases show 1 to 5 per-channel deltas (up to 13 on 2 to 3 pixels of the bar track) on anti-aliased edges, none structural. Two captures of the same state are byte-identical, and the DOM is identical, so this is raster noise from the page's shifted layout (the page grew by tens of thousands of px as other waves added sections; avatar and other shared files also changed meanwhile), not from this wave.

## E1 stat parts

- Created: `app/shared/ui/stat-icon/{stat-icon.tsx,types.ts,constants.ts,utils.ts,index.ts}`, `bar-list/{bar-list.tsx,bar-row.tsx,types.ts,constants.ts,utils.ts,index.ts}`, `key-value-list/{key-value-list.tsx,types.ts,constants.ts,utils.ts,index.ts}`.
- Removed from `stat/`: `stat-icon.tsx`, `bar-list.tsx`, `key-value-list.tsx` and their classes and types. `stat/index.ts` re-exports `StatIcon`, `BarList`, `BarRow`, `KeyValueList` and types `StatIconProps`, `StatIconTone`, `BarListProps`, `BarRowProps`, `KeyValueItem`, `KeyValueListProps` from the new folders. Nothing deep-imported those files (grep).
- New export: `STAT_ICON_TONES` (const tuple, same style as Tag).
- Section files: `sections/stat-icon.tsx` (`StatIconSection`, id `stat-icon`, 5 specimens `StatIcon-tone-*`), `sections/bar-list.tsx` (`BarListSection`, id `bar-list`, 2: `BarList-ranking`, `BarList-lengths`), `sections/key-value-list.tsx` (`KeyValueListSection`, id `key-value-list`, 2: `KeyValueList-default`, `KeyValueList-wrap`). Case ids differ from the parent's (`Stat-*`), so the parent section is untouched.

## E2 summary card

- Created `app/shared/ui/summary-card/{summary-card.tsx,summary-card-head.tsx,summary-row.tsx,summary-row-main.tsx,types.ts,constants.ts,utils.ts,index.ts}`. Removed `card/summary-card.tsx` and the summary classes and types from `card/`. `card/index.ts` re-exports the four components and four prop types. Inline classes moved to constants verbatim.
- Section: `sections/summary-card.tsx` (`SummaryCardSection`, id `summary-card`, 4 specimens: `SummaryCard-count`, `SummaryCard-link`, `SummaryCard-plain`, `SummaryCard-truncate`).

## E3 tab count and tab row

- Created `app/shared/ui/tab-count/{tab-count.tsx,types.ts,constants.ts,utils.ts,index.ts}` (own `TabCountVariant`, same two values as `TabsVariant`; no import cycle) and `tab-row/{tab-row.tsx,tab-row-filters.tsx,tab-row-filter-group.tsx,types.ts,constants.ts,utils.ts,index.ts}`.
- Removed `tabs/tab-count.tsx`, `tabs/tab-row.tsx`, `countClass`, `getCountClassName`. `tab-item.tsx` imports `TabCount` from `@/shared/ui/tab-count`. `tabs/index.ts` still exports `TabRow`, `TabRowFilters`, `TabRowFilterGroup`, `tabRowFilterButtonClass` (re-exported from `@/shared/ui/tab-row`). `TabCount` was never exported from `tabs`, so it is not added there. `tabs/use-roving-key-nav.ts` (deep-imported by segmented) untouched.
- Sections: `sections/tab-count.tsx` (`TabCountSection`, id `tab-count`, 3: `TabCount-pill`, `TabCount-underline`, `TabCount-underline-wide`; shown on real tabs because the pill reads the tab's `group/tab` selected state), `sections/tab-row.tsx` (`TabRowSection`, id `tab-row`, 3: `TabRow-filters`, `TabRow-tabs-only`, `TabRow-detail-open`).

## Checks

- `npm run typecheck`: pass (last run, whole repo).
- `npx eslint` on every changed and created folder and file: clean. `npx prettier --check`: clean.
- Hardcoded-value grep on the 9 folders: one hit, `rounded-[inherit]` in `bar-list/constants.ts` (a keyword carried over verbatim, not a px value). No `@phosphor-icons` or lucide imports. Longest new file: 61 lines (`tab-row/constants.ts`).
- `grep -rn` for `stat-icon|bar-row|key-value|summary-card|tab-count|tab-row` in `e2e`: no hits.
- New sections rendered through a temporary client mount (not registered in the page): no console errors in light and dark; section registration is the coordinator's.

## Skipped and gaps

- New sections are not in `DesignSystemPage.tsx` / `constants.ts` (coordinator). Proposed nav: right after the parent entry, ids `stat-icon`, `bar-list`, `key-value-list` after Stat; `summary-card` after Card; `tab-count`, `tab-row` after Tabs.
- No DS reference exists for these (design-file-era components), so no `cases/*.html` or `ds-compare` run; the check is the before/after equivalence above.
- No missing tokens or icons. `TabRow` classes were inline in the component and are now in `constants.ts`.
- Rule zero: old exports, props, defaults, import paths, DOM and behaviour unchanged.
