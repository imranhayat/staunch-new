# Wave H1 delivery log: N1 icon-tile, N2 status-dots, N3 date-tile

Status: built, verified against the design file, not registered (coordinator registers the sections). No commits.

## N1 icon-tile

- Files: `app/shared/ui/icon-tile/{icon-tile.tsx,types.ts,constants.ts,utils.ts,index.ts}`; section `app/features/design-system/components/sections/icon-tile.tsx` (`IconTileSection`, id `icon-tile`); `cases-df/IconTile.html` (11 cases).
- Props: `size` sm 32 / md 36 / lg 44 (default lg), `tone` neutral/brand/success/warning/danger/info (default brand), `shape` square/circle, `bordered`. Radius by size: 10, 10, 12 (`rounded-row`, `rounded-md`); icon inside 16/16/20. Attributes `data-slot`, `data-size`, `data-tone`, `data-shape`.
- Specimens: 14 (`IconTile-{sm,md,lg}-brand`, `IconTile-lg-{neutral,success,warning,danger,info}`, `IconTile-circle-{sm-neutral,sm-brand,md-neutral-bordered,md-success,md-danger,md-warning}`).
- Compare (`ds-compare --ref df`, rest, light + dark, 22 checks): 11 pass; the 11 failing are colour only (design file draws these tiles with hex, no dark values): brand `#EDE9FE/#5B4FC9` vs `bg-primary-subtle/fg-accent`, sky `#E3EEFD/#1D5FD1` vs `info` tokens, green `#E4F5EC/#1F7A4D` vs `success` tokens, `tk-doc` `#F6F4FD`. Geometry (size, radius, border, icon box) measured equal on every case except `IconTile-md-brand` (design file icon is 22 inside the 36 `fl-badge`; we use 16, same as the 36 circle `ad-ic`).
- Not rewired: panel-icon, stat-icon, empty-icon, file-icon (per brief).
- Gaps: kind tones (pdf, image, bill, order, referral) have no tokens: mapped to danger, info, success, info, success. `info` is `--fg-info`/`--bg-info-subtle` (sky 800/100), not the design file's blue `#1D5FD1/#E3EEFD`. The design file `fl-badge` radius 14 and the brand icon fill (`fill-icon-brand`) are not supported (only the 44 `rq-ic` 12 radius is).

## N2 status-dots

- Files: `app/shared/ui/status-dots/{status-dots.tsx,types.ts,constants.ts,utils.ts,index.ts}`; section `sections/status-dots.tsx` (`StatusDotsSection`, id `status-dots`); `cases-df/StatusDots.html` (7 cases).
- Props: `states` (attended/missed/upcoming/empty, oldest to newest), `label` (required, becomes `aria-label` on `role="img"`; dots are `aria-hidden`), `size` xs 8 / sm 10 / md 12 / lg 16 (default lg, gap 8; others gap 4), `wrap` (default true). `data-slot="status-dots"`, dots `data-slot="status-dot"` + `data-state`.
- Colours: lg uses `bg-success/bg-danger/bg-primary` (pdw-dots); compact sizes use `fg-success/fg-danger` (pd-dots, cx-dots), as the design file does. Empty is `--border-default`.
- Specimens: 10. Compare (14 checks, light + dark): 11 pass; 3 dark fails only for the upcoming dot (`#8B5CF6` hex in the design file vs `bg-primary` which is violet-600 in dark). All light checks pass, including layout box.
- Gaps: size `md` and `xs` have no board with an upcoming dot / an 8px strip (not in `cases-df`); the single `ct-dot` (8px tones) is not covered. Colour is never the only signal: the section shows the label text beside the strip.

## N3 date-tile

- Files: `app/shared/ui/date-tile/{date-tile.tsx,types.ts,constants.ts,utils.ts,index.ts}`; section `sections/date-tile.tsx` (`DateTileSection`, id `date-tile`); `cases-df/DateTile.html` (7 cases).
- Props: `date` (Date or `YYYY-MM-DD`; invalid renders nothing), `status` neutral/attended/missed/upcoming/pending, `locale` (default `en-US`), `statusLabel` (screen-reader text). Renders `<time datetime>`; month uppercase by style. Radius `rounded-tag` (6, the design file's `--radius-sm`).
- Specimens: 8 (`DateTile-{neutral,attended,missed,upcoming,pending}`, `-single-digit`, `-date-object`, `-locale-de`).
- Compare (14 checks, light + dark): 10 pass (neutral, attended, missed, pending, single-digit). The 4 failing are `upcoming`/`date-object`: design file `--bg-primary-subtle` is `#ECEBF5` there vs `#EEE8FF` in our DS, and dark has hex text. Month label uses `text-xxs` (10/16); letter-spacing is `tracking-wider` 0.5px vs 0.4px in the design (no pixel effect measured).
- Skipped: large hero tile (`ov-date`, 60px with weekday line, violet drop shadow and bob animation); no token for that shadow and it is a different structure.

## Checks

- `npm run typecheck`: passes. `npx eslint` and `npx prettier --check` on all changed files: clean. Hardcoded-value grep on the three folders: no hits. No icon packages. Every file < 60 lines. `grep -rn` of e2e for the three names: no references.
- Harness note: `/design-system` could not render during the run (another unit's in-flight import errors). The compare used a scratch bundle of the three sections mounted on the dev server's compiled CSS (scratchpad `h1/cmp.mjs`, a copy of `ds-compare.mjs` with the web page replaced); reference side and pixel diff are unchanged.
- Gap list for the owner: `--text` 10px exists (`text-xxs`, used); tracking 0.04em has no token; kind-tile colours (sky/pdf red) and `bg-primary-subtle` df value (#ECEBF5) differences above.
