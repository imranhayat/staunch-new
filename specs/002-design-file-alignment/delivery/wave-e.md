# Wave E delivery log (sidebar, tabs, table, pagination, breadcrumb, page-layout, top-bar, app layout, calendar)

Method: edits are class-map only. Measured values are filled in after the edit (see "Verification").

## Tabs (analysis 5)

- Done: underline tab box-less (radius none, no hover or pressed wash), selected label `fg-accent`, unselected `fg-tertiary`, hover darkens to `fg-default`, press `scale(.96)`, count badge 11px (`text-badge`) with translucent fills (accent 12% selected, ink 6% unselected, via `color-mix` on `--fg-accent` / `--fg-default`), count text `fg-accent` / `fg-tertiary`, preview hover on underline no wash.
- Skipped: pill tabs (unchanged, not in design), roving / keyboard logic untouched, indicator mechanism (`::after`) kept.
- Files: `app/shared/ui/tabs/constants.ts`, `app/shared/ui/tabs/utils.ts`.

## Pagination (analysis 7)

- Done: page button radius 10 (`rounded-row`), weight regular, transparent 1px border, current page white fill + `border-default`, hover fill `bg-primary-hover` + accent-mix border, press scale .96, summary and ellipsis colour `fg-tertiary`.
- Skipped: footer band padding / outside-card layout (Phase 4), per-page select (BEHAVIOUR), Previous / Next stay labelled secondary buttons (brief), "Viewing" copy.
- Files: `app/shared/ui/pagination/constants.ts`, `pagination.tsx`.

## Table (analysis 8)

- Done: card radius 14 (`rounded-table`); header text and icons `fg-tertiary`; row pressed tint removed (design has none); sort button hover and pressed wash removed (focus ring kept). Selected row (`bg-primary-faint`) and hover (`bg-primary-hover`) already match: measured `rgb(246,244,253)` selected.
- Header border: kept `border-subtle` (design `#E4E4E8` is "the older value"; the controls compute `#D4D4DB`; subtle is the nearest).
- Skipped: header 13px, row height, cell padding (Phase 4, layout); tone avatars (Wave D); whole-cell sort / chevrons-up-down glyph (MARKUP).
- Files: `table/tanStackTableTableClasses.ts`, specimens `table.tsx`, `table-specimens.tsx` (radius, footer summary colour).

## Sidebar (analysis 3)

- Done: nav hover `state-nav-hover-soft`; dual-tone icons at rest (stroke `fg-accent`, fill `fill-icon-brand`), hover and current fill 34% brand (color-mix of `--bg-primary`), scale 1.08 kept; solid brand count badge (`bg-primary` / `fg-on-primary`, 12px; Badge `brand` tone is now neutral from another wave, so the override is local); group label `fg-tertiary`; desktop sidebar fill transparent over the gradient (variant `sidebar` only; mobile sheet and floating stay white).
- Skipped: nav item inset / width (sidebar padding, Phase 4: needs flush 240px sidebar), search row, notification dot, Help item, user block position, logo mark, hairline separators between groups (kept, user block stays on top), current-page shadow (kept `shadow-md`), pressed tint `.055` (no token, kept `state-pressed`).
- Files: `sidebar/sidebar-menu.tsx`, `sidebar-icon.tsx`, `sidebar-layout.tsx`, `sidebar-shell.tsx`.

## Calendar (analysis 15)

- Done: today marker, header underline, now indicator in accent (`fg-accent`, label `bg-surface`); time gutter labels 12px; minor grid lines no longer dotted (transparent).
- Skipped: event status fills and icon chip (literals / MARKUP), frame radius 20 (to confirm), column-event radius already 12.
- Files: `features/calendar/model/themeGridClasses.tsx`.

## App layout, breadcrumb, page-layout, top-bar

- No design-only rows beyond those above (breadcrumb: no diff; page-layout padding / rhythm and header band are Phase 4). Unchanged.

## Verification (design-system page, light and dark, headless)

- Tabs underline: selected `rgb(91,79,201)` radius 0, indicator accent; unselected `rgb(107,107,118)` weight 400; hover `rgb(28,28,30)` no wash; pressed `scale .96`; counts 11px, 20 high, fills `color-mix` 12% accent / 6% ink.
- Pagination: current 32x32, radius 10, 1px border `#D4D4DB`, white fill, weight 400; hover fill `rgb(250,248,255)`; pressed `scale .96`; summary `rgb(107,107,118)` 14px.
- Table: card radius 14, header text `rgb(107,107,118)`, selected `rgb(246,244,253)`; dark renders OK.
- Sidebar: hover overlay `rgba(76,29,149,.035)` (dark `.08`); rest icon stroke `rgb(91,79,201)` fill `rgba(139,92,246,.18)`; badge `rgb(139,92,246)` white; label `rgb(107,107,118)`.
- Gates: typecheck, eslint, prettier clean on changed files. cases-df cases not added.
