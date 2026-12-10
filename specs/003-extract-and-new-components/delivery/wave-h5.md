# Wave H5 delivery log (V1, V2, V3, V4, V6, V7)

Branch `feature/design-file-alignment`, nothing committed. Variants of existing components: every new prop is optional, no default, existing prop, export, import path or default DOM/class string changed. Specimens live in the parents' existing section files (no new sections, no nav entries needed).

Method: throwaway Playwright scripts (scratchpad `h5/`), Chromium headless, reduced motion, light and dark, 1200x800 (sheets: full viewport; choice-list: bare mount of the real section component because `ChoiceListSection` is not registered in `DesignSystemPage.tsx` yet). Every new specimen was shot in light and dark and read; computed styles measured where noted. No `ds-compare` run: these are design-file-only variants with no `cases/` or `cases-df/` markup, so the check is measured computed styles plus screenshots (same as wave G).

## V1 Stepper `dots`

- Files: `stepper/stepper-dots.tsx` (new), `types.ts` (`'dots'` added to `STEPPER_VARIANTS`, new optional `getStepCountLabel`), `constants.ts` (dots class maps, `rootVariantClass.dots: undefined`), `utils.ts` (`getDotsCurrentIndex`, `getDotsLabel`), `stepper.tsx` (early return to `StepperDots` when `variant === 'dots'`).
- Behaviour: `StepperItem` children are read (state, label, description) and drawn as joined 10px dots, then the current step's name and "Step n of N". Current step = first `current`/`error`, else first not-done, else the last. Root is `role="group"` with `aria-label="Step n of N: <label>"` (overridable by passing `aria-label`); dots are `aria-hidden`, the text carries the meaning (colour is never the only signal).
- Specimens: `Stepper-dots-progress`, `Stepper-dots-error`, `Stepper-dots-start`, `Stepper-dots-complete` (custom counter text).
- Measured: bar 10px radius (`rounded-row`), 14/10 padding, gap 16, dots 10x10 with 16px spacing, done `rgb(46,158,107)`, current violet with 4px `bg-primary-subtle` ring, error danger with ring, upcoming `dot-neutral`; name 13px/600 `fg-default`, counter 12px `fg-tertiary`. Light and dark.
- Existing `Stepper-horizontal` and `Stepper-vertical` render as before (default branch untouched).

## V2 Page header `entity`

- Files: `page-layout/page-header-entity.tsx` (new), `constants.ts` (new: `headerClass` moved verbatim from the inline string, entity classes), `types.ts` (`PAGE_HEADER_VARIANTS`, `PageHeaderVariant`, optional `variant`, `back`, `avatar`, `meta`), `page-layout.tsx`, `index.ts` (adds exports).
- Default variant renders the identical class string and DOM (`data-variant` only set for `entity`).
- Entity: back crumb (a `nav` around the caller's link, 13px `fg-tertiary`, hover `fg-default`, 14px icon), avatar slot (caller passes `Avatar size="48" tone="purple"`), title, one meta line (`fg-tertiary`), actions right, `items-end`.
- Specimens: `PageLayout-entity`, `-entity-no-meta`, `-entity-plain` (no back/avatar), `-entity-narrow` (360px wraps actions).
- Gap: the DS rule "no secondary line under the title" conflicts with `meta`; the owner decides whether `entity` stays design-file-only (decision needed). Avatar tint is the existing `tone` prop.

## V3 File row `record`

- Files: `file-uploader/file-uploader-record.tsx` (new), `types.ts` (`FILE_UPLOADER_VARIANTS`, `FileUploaderVariant`, `FILE_RECORD_KINDS`, `FileRecordKind`, optional `variant`, `fileKind`, `fileMeta`, `fileBadge`), `constants.ts` (record classes), `utils.ts` (`recordKindTone`), `file-uploader.tsx` (record branch after the hooks), `index.ts`.
- `variant="record"` draws a finished document row: `IconTile` (lg, tone by kind: file neutral, pdf danger, image info, bill success), name, `size · meta`, optional badge (specimens use `Tag`), download `Button` (`aria-label="Download <name>"`, `onDownload`). Default `upload` is the old behaviour (live hook, drop zone, upload rows) unchanged.
- Hover: border `border-default` + `bg-primary-faint` (mock translateX dropped). Reduced motion honoured.
- Specimens: `FileUpload-record-pdf`, `-image`, `-bill` (with New badge), `-file`, `-long-name` (truncates), `-list`.
- Gap: the design's "new" pill is 18px; `Tag size="sm"` is 22px (nearest existing). `ov-f` is a 40px tile; `IconTile` has 32/36/44 (44 used).

## V4 Sheet `closeRail`

- Files: `sheet/sheet.tsx`, `constants.ts` (`closeButtonClass` moved verbatim, rail classes). New optional `SheetContent` props `closeRail` and `railActions`; sets `data-close="outside"`.
- Left/right sheets only. The panel gets `sm:overflow-visible` and the round secondary close button sits 16px outside the panel, top aligned (right sheet: rail on the left; left sheet: rail on the right). Rail is `max-sm:hidden`; under 640px the in-panel ghost close button is shown instead (`sm:hidden` on it when the rail is on), so mobile keeps a close control. Rail stays inside Radix `Content`, so the focus trap, Escape and `Close` behaviour are unchanged. `railActions` renders more buttons under the close button.
- Specimens (in `sheet-cases.tsx`): `Sheet-close-rail`, `Sheet-close-rail-actions`, `Sheet-close-rail-left`.
- Checked: rail button 40x40 at x=609 (sheet at 664, 16px gap), computed `overflow: visible` with the rail and `hidden` at 500px width; one visible close button at each width; Tab reaches the rail button; clicking it closes the sheet. Default sheet class string unchanged.

## V6 Table `frozenColumns`

- Files: `table/tanStackTableTypes.ts` (`frozenColumns?: number`), `tanStackTableColumns.ts` (`freezeLeadingColumns`), `tanStackTableSelection.tsx` (`withSelectionColumn`, selection column joins the frozen set), `tanStackTableTableClasses.ts` (`frozenHeaderCellClass`), `TanStackTable.tsx` (kept at 300 lines; the old inline selection-column memo moved into the helper; memo deps stay primitive so identity behaviour is unchanged).
- Uses TanStack column pinning (`meta.pin: 'left'` on the first N columns, unless a column sets its own `pin`). The existing sticky offset, edge hairline and opaque pinned body cells apply. Frozen header cells get an opaque surface under the header tint (dark `bg-table-header` is translucent; without it scrolled headers bled through, found in the first dark shot). The class is applied only to frozen columns, so existing `meta.pin` columns are unchanged.
- Caveat (documented on the prop): give each frozen column a `meta.width`, the stick offset adds widths.
- Specimens (new `sections/table-frozen.tsx`, mounted by one line in `table.tsx`): `Table-frozen-2-scrolled`, `Table-frozen-1-scrolled`, `Table-frozen-2-start`, `Table-frozen-selection-scrolled`.
- Gap: `table.tsx` was already 389 lines before this wave (over the 350 stop); only 2 lines added.

## V7 Choice tile grid

- Files: `choice-list/choice-tile.tsx` (new), `types.ts`, `constants.ts`, `utils.ts`, `choice-list.tsx`, `index.ts`. `ChoiceList` gets optional `layout: 'stack' | 'grid'` (default stack: same class string) and `columns` 2 to 5 (default 5; 2 under 640px). `ChoiceTile` is the outline `Toggle` reshaped (icon over label, `aria-pressed`, `rounded-row`, 1px `inset-ring` in `bg-primary` + accent icon when pressed, truncates). `ChoiceCard` still re-exports `ChoiceList`.
- Specimens (in `sections/choice-list.tsx`): `ChoiceList-grid`, `-grid-none`, `-grid-3`, `-grid-disabled`, `-grid-narrow`.
- Notes: `h-auto!`/`min-w-0!` override the Toggle's `h-control-sm` because `cn` does not know `h-control-*` (not registered in `cn`; left alone, a shared util).
- Gap: the section `ChoiceListSection` is not registered in `DesignSystemPage.tsx`, so the isolated `?ds-case=` URL does not render it; verified through a bare mount (no console errors besides the harness's HMR websocket).

## Gates

- `npm run typecheck`: pass (clean at last run; other waves' in-progress files caused transient errors earlier).
- `npx eslint` and `npx prettier --write` on all changed folders and files: clean.
- Hardcoded-value grep on the new files: no hits. (Pre-existing arbitrary `size-[28px]` etc. in `stepper/constants.ts` untouched.) No `@phosphor-icons` or lucide imports. Longest new file: 262 (`use-file-uploader.ts`, pre-existing); `TanStackTable.tsx` exactly 300.
- `grep -rn` in `e2e` for the parents: no hits.

## Rule zero

Old exports, props, defaults, import paths, class strings of every default branch, DOM and behaviour unchanged; only optional props and exports were added (`getStepCountLabel`, `variant`/`back`/`avatar`/`meta`, `variant`/`fileKind`/`fileMeta`/`fileBadge`, `closeRail`/`railActions`, `frozenColumns`, `layout`/`columns`, `ChoiceTile`). Not a git repo here, so equivalence was checked by reading the diffs of each default path rather than `git diff`.
