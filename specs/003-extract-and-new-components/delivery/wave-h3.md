# Wave H3 delivery log (N7 list/ and detail-panel/, V5 list row `feed`)

Branch `feature/design-file-alignment`, nothing committed. New components only; no existing component changed.

## N7 list/ (DS List README)

Files: `app/shared/ui/list/{list.tsx,list-row.tsx,list-feed.tsx,list-row-context.ts,types.ts,constants.ts,utils.ts,index.ts}` (max 104 lines).
Exports: `List`, `ListHead`, `ListBody`, `ListRow`, `ListRowMain`, `ListRowTitle`, `ListRowSub`, `ListRowMeta`, `ListRowGo` (+ feed parts below), types, `LIST_ROW_VARIANTS`, `LIST_BODY_VARIANTS`, `LIST_DOT_TONES`.
Classes: `list`, `list-head`, `list-body`, `list-row`, `list-row-main|title|sub|meta|go` are `list` (DS L2738-2762). `detail-*` and `detail-pick` belong to the detail panel (below). `detail-pick` (the sr-only radio inside a label row) is not built: `ListRow` takes `selected` (and passes `aria-selected`).

- `ListRow` renders a `div`, or the single child with `asChild` (Radix Slot: `a`, `li`, `button`). `selected` sets `data-state="selected"` + `aria-current="true"`; `aria-selected` from the caller styles the same. Hover, selected, focus-visible and truncation follow the DS. `ListRowMeta` hides under an ancestor `data-detail="open"` (same convention as `tab-row`).
- Spec section export: `ListSection` (`sections/list.tsx`), proposed nav id `list`, label `List`, after Card / Stat (record views). It also renders the feed examples from `sections/list-feed.tsx` (`ListFeedExamples`, not a section).

## V5 feed variant (design file C15 nt-row)

Optional on `list/`, defaults unchanged: `ListRow variant="feed"` (default `card`), `ListRow unread`, `ListBody variant="feed"` (one card holding flat rows; default `cards`). Parts: `ListRowDot` (`tone` primary|danger|warning, `label`), `ListRowWho`, `ListRowName`, `ListRowMessage` (`subject`), `ListRowEnd` (`actions`).

- Unread styling only: filled dot, semibold name and subject, default-colour time. Read rows are quiet. The dot has `role="img"` and `aria-label` (default "Unread") only while unread, else `aria-hidden`. No mark-as-read, no state. Actions (the design's hover eye/arrow/check) are a caller-provided slot that replaces the time on row hover or `focus-within`; the component does nothing with them.
- Design file hard-codes the default unread dot `#5B4FC9`; we use `bg-bg-primary`. The design draws no focus state; we add an inset focus ring (`inset-ring-3 inset-ring-ring-focus`) because a clipped outer ring would be invisible inside the card.

## N7 detail-panel/

Files: `app/shared/ui/detail-panel/{detail-panel.tsx,types.ts,constants.ts,utils.ts,index.ts}` (max 94 lines).
Exports: `DetailPanel` (`aside`, `open` default true), `DetailHead`, `DetailTitle` (`title`, `description`), `DetailActions`, `DetailStats`, `DetailStat` (`label`, `value`), `DetailSection` (`title`), `DetailFoot`, and `detailIconButtonClass`.

- Presentational. The caller gives the `aria-label`, puts the close button in `DetailHead`, picks the record, moves focus and handles Escape. `open={false}` fades it out, slides it 24px right and sets `inert` (the DS shows the closed state; `.app[data-detail]` drives it in the DS, a prop here). Not a sheet: the DS panel is a column beside the list, so the existing sheet/drawer is not reused.
- Button already grows `sm` to 40 inside `data-slot="detail-panel"` (DS `.detail-panel .btn`), but it does the same for icon-only buttons, which the DS does not (`.icon-btn` stays 32). `detailIconButtonClass` on icon-only buttons in the panel restores 32. Button was not touched (Rule zero).
- Section export `DetailPanelSection` (`sections/detail-panel.tsx`), nav id `detail-panel`, label `Detail panel`, right after List.

## Specimens

`cases/List.html` (DS): `List-row-default`, `-selected`, `-detail-open`, `-truncate`, `-minimal`, `List-static-row`, `List-with-head`, `DetailPanel-default`, `DetailPanel-foot` (9, all in `sections/list.tsx` and `sections/detail-panel.tsx`, same ids). `cases-df/ListFeed.html` (design file): `ListFeed-unread-danger`, `-unread-warning`, `-unread-primary`, `-read`, `-group` (5, in `sections/list-feed.tsx`). Plus non-compared examples with the real Avatar, Badge, Button and a router `Link` through `asChild`.

## Verification

Harness: `ds-compare List --ds "$HOME/Downloads/SaaS Temp Design System" --viewport 1440x1024` (rest, hover, focus, pressed, light and dark) and `ds-compare ListFeed --ref df`. The page needs the sections mounted, so `DesignSystemPage.tsx` carries two temporary lines marked `h3-temp` (import and render of `ListSection`, `DetailPanelSection`); coordinator to replace them with the real registration.

Stand-ins (both sides): in the cases the avatar, status badge and detail-panel buttons are plain blocks (`bg-avatar` circle, tone-coloured pill, `bg-muted` rect), because Avatar, Badge and Button follow the design file (spec 002), not the DS bundle: badge text is 11px (DS 12), button `sm` radius 12 and wider (DS 8), avatar initials weight. Comparing them against the DS bundle would fail inside those components, not in the list. They are shown for real in non-compared examples.
Reference alignment: light `--fg-secondary` is `#55555e` in the web (`ds-design-file.css`) vs the DS grey, so `cases/List.html` sets `--fg-secondary:#55555e` for `prefers-color-scheme: light` in every case (same alignment as waves G3b and H4). `.app` in the DS gives the shell canvas a gradient background; the DetailPanel specimens wrapper reproduces it (`--canvas-1..4`, static).
Results: see "Results" below.

## Gates

- `npm run typecheck`: clean. `npx eslint` and `npx prettier --check` on `list/`, `detail-panel/`, the three section files: clean.
- Hardcoded-value grep on both folders: 0 hits. No phosphor/lucide. Files <= 104 lines. `e2e`: no references.
- Private DS values (Open decision 58, not tokens): row shadow (`--_row-sh`), hover shadow, selected edge 30% mix, panel shadow, panel width (400 via `--space-64*6+--space-16`), slide 24px, transition 200/300/420ms (we use `duration-base|slow`, `ease-standard`: reduced motion hides the difference in the harness). Declared as private custom properties in `constants.ts`.

## Results

- `ds-compare List` (DS bundle, 9 cases, rest/hover/focus/pressed, light and dark): 66 checks, 65 pass. The one failure is `List-with-head` hover on a row, 4 to 6 pixels on the avatar stand-in's edge; it moves between rows and themes across re-runs (hover[2] dark in the full run, hover[1] light in the two re-runs of that case), the style lines printed with it are sampled mid-transition (web transition `duration-base` 160ms vs DS 200ms), and every other hover check on the same rows is 0 px. Treated as harness antialias noise, not a fix target.
- `ds-compare ListFeed --ref df` (5 cases): with the avatar stand-in, no hard-coded `#5B4FC9` dot, the inset focus ring and the light hover tint aligned in the reference case, all 10 rest checks (5 cases x light/dark) pass. A hover/focus/pressed run with real icon buttons in the actions failed only inside the buttons' own area (secondary button radius 12 vs df 8, ghost hover tint, 200 to 1100 px at x 619-722); the row itself (dot, name, message, time/actions swap, hover tint, group borders) matched. The case was then changed to stand-in action blocks and the example with real buttons moved to a non-compared specimen. THE FINAL RE-RUN OF THAT CASE IS NOT DONE: the dev server on :5173 went down (connection refused, no vite process) mid-session and was not restarted (no-dev-server rule). Re-run: `DS_COMPARE_OUT=<dir> node .claude/skills/saas-ds-port/scripts/ds-compare.mjs ListFeed --ref df --viewport 1440x1024`.
- Not covered: closed `DetailPanel` (`open={false}`, opacity 0 and inert: nothing to compare), the `detail-pick` radio row, keyboard or a11y scripts beyond lint (no browser available after the server stopped).

## Gaps and decisions for the owner

- `fg-muted` is used for the list head and the row sub line, and for the detail-panel sub line and stat labels, as the DS README and bundle say. It fails the AA rule in the spec (readable text never `fg-muted`). Decision: keep DS parity, or switch to `fg-secondary`?
- Private DS values (row shadow, hover shadow, selected edge, panel shadow, 400 width, 24px slide, transition timings) are not tokens (DS Open decision 58); declared as private custom properties. Canvas gradient behind the panel specimen uses `--canvas-1..4` via an arbitrary property; the DS shell animates it (`_canvasDrift`), the specimen is static.
- Existing-component findings (not changed): Avatar, Badge and Button follow the design file, not the DS bundle (badge 11px, button `sm` radius 12, avatar initials); Button grows icon-only `sm` to 40 inside `detail-panel` (DS: only text buttons).
- Focus ring on feed rows is ours (the design draws none).
- `DesignSystemPage.tsx` has two `h3-temp` lines (import and render of `ListSection` and `DetailPanelSection`); coordinator to register properly and remove them.
