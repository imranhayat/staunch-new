# Wave D delivery log (avatar, card, stat, empty-state, stepper, progress, typography; alert/banner/link/divider/group-container verified)

Evidence: `analysis/components-display-overlays.md` 5, 7, 8, 9, 13-18; `foundation-diff.md` 1.3, 1.7.

## Typography

- Done (TY / 1.7): added `label-13` (13/16, 500), `body-13` (13/19, 400), `badge` (11/16, 500) to `TypographyStyle`, `styleClass`, `styleMapping`. Existing styles unchanged. DS typography section lists them.
- Skipped: page-title tracking, overline uppercase/tracking (token-level, `typography.css` is coordinator-owned).
- Files: `Typography/{types,constants}.ts`, `design-system/.../typography.tsx`.

## Avatar

- A1: rectangular radius 24..56 -> `rounded-row` (10px); 16 and 80 untouched (not in design). Before: 24 -> 4, 32/40 -> 8, 48 -> 12, 56 -> 16.
- A2: initials weight 600 at every size (`initialsWeightClass`), sizes unchanged.
- A3: 8 optional tones `purple|blue|green|red|amber|cyan|pink|indigo` (`bg-avatar-*`/`fg-avatar-*`). No row-index logic. Defaults (`shape='circular'`, `tone='brand'`) unchanged.
- A4/A5 match / retired: no change. A6 (group overlap -8 at 24px) skipped: one board, would change DS ratio for every size.
- Call site: `features/users/components/UserName.tsx` (users table, 32px) `shape="circular"` -> `"rectangular"` (table-row avatar is a 10px square in the design). Sidebar user (40) and mobile header (32) keep the default circle (design keeps a circle for the sidebar user). Image uploader passes its own `shape`: unchanged (its rectangular now renders 10px at 48/56).

## Card / SummaryCard

- C1 shadow: the design file's `.app-main :is(.summary-card,.stat-tile...){box-shadow}` is overridden by `.app *:not(:focus-visible){box-shadow:none!important}` (revamp.css:74); measured computed `box-shadow: none` on cards, summary cards and stat tiles (all boards). Web card/summary-card already have no shadow: no change. (The analysis row C1 lists a shadow that never renders.)
- C2 table-card 14: not in this wave (table). C3 match. C4 summary-row hover tint: skipped (SummaryRow is non-interactive; no token for .04/.08 violet; would make static rows look clickable). C5 detail section card: NEW/MARKUP, skipped. C7: BEHAVIOUR/no Card evidence.

## Stat

- ST5: removed the tile shadow (`0 2 8 fg-default 5%`) because the design renders none. ST4 default tone: file `#ECE9FB/#4B3FB5` snaps to existing `bg-primary-subtle`/`fg-primary` (foundation-diff 2.2), already used. ST1 value 36/500: Phase 4, not touched. ST6 glow: DS-OLDER, not ported. Blue tile tone: no token (info `fg-info` is grey-teal), skipped.

## Empty state

- E1: `bordered` variant: dashed edge `border-primary-hover` (violet-200 `#C9BDF5`; design `#DCD3F8` has no token, this is the closest), white surface, padding 96/24 (was 48/24, `border-default`).
- E2: illustration box 200 -> 180px (`size-45`), `lg` frame max width 400 -> 420 (E5). `illustration`/`icon` props kept.
- E4: title 18/26/600 (`heading-sm`) for `md` as well (was `label-lg` 16/500); `lg` already was.
- E5: description colour `fg-tertiary` (#6B6B76).
- E6: buttons inside the body are 40px (`--_h: var(--size-control-md)` via descendant selector), whatever `size` the caller passed. 18px icon: no token (20 via `--size-icon-md`), skipped.
- E3 (tile alternative with pop animation): NEW, skipped.

## Stepper

- SP1/SP4: optional `variant="wizard"` (default unchanged): connectors hidden with `display:none` (DOM unchanged), row gap 24, padding 12/24, bottom hairline, current marker `fg-accent` (#5B4FC9). Generic stepper (FL-L04a, OR-06, RF-04) measures current = `bg-primary` like web: untouched. SP2/3/5/6 match.

## Progress

- PR1: track radius 4 -> 6 (`rounded-tag`). PR2 success tone kept.
- PR3: optional tone `importing` (accent gradient `fg-accent` 70% mixed with `fg-on-primary` to `fg-accent`; circle stroke `fg-accent`). Moving shine and the pipe animation (keyframes in shared CSS, screen specific) not ported.

## Verified match, no change

- Alert and Banner (section 5), Link (15), Divider (17), GroupContainer (not in the analysis): no diff reported; files untouched.

## Verification (Playwright against /design-system?ds-case=..., light and dark; script in scratchpad waveD/verify.mjs)

- Avatar rectangular xs/sm/md/lg: radius 10px at 24/32/40/56 (before 4/8/8/16 at 24/32/40/56). Initials weight 600 (12/16 at 32, 14/20 at 40, 16/24 at 56). Tones purple `#EDE9FE/#6D28D9`, indigo `#E0E7FF/#4338CA` exact; dark uses the 16% tints and light text.
- EmptyState: icon box 180x180, title 18/26/600, description 14/20 `rgb(107,107,118)` (dark `fg-tertiary` grey), frame 420 wide, button height 40, bordered: dashed, radius 20, white, padding 96/24, edge `rgb(201,189,245)`.
- Stepper wizard: root padding 12/24, bottom border `rgb(236,236,240)`, connectors `display:none`, current marker `rgb(91,79,201)` with white text (dark: `fg-accent` violet-300 with `bg-surface` text for contrast). Default stepper current marker still `rgb(139,92,246)`, connectors visible.
- Progress: track radius 6px at md and sm (heights 8 and 4 unchanged), success fill `rgb(34,163,90)` kept, importing gradient `rgb(140,132,217) -> rgb(91,79,201)`.
- Typography: label-13 13/16/500, body-13 13/19/400, badge 11/16/500.
- Gates: typecheck 0, eslint clean, prettier clean. No e2e selector references these components. Not run: ds-compare cases (no df case files added: boards use bespoke markup, not liftable 1:1).
