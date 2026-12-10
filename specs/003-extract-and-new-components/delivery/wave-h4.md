# Wave H4 delivery log (N8 tree)

Status: built, verified, not committed. Section is not registered in `constants.ts` / `DesignSystemPage.tsx` (coordinator).

## N8 `tree/` (new)

Files created

- `app/shared/ui/tree/`: `tree.tsx` (root, state, keys), `tree-item.tsx` (recursive treeitem + group), `tree-row.tsx` (`TreeRow` DS row, `TreeRichRow`), `tree-context.ts`, `use-controllable-state.ts`, `types.ts`, `constants.ts`, `utils.ts` (class builders, `flattenVisible`, `getKeyAction`, `getTabStopId`), `index.ts`. Largest file 117 lines.
- `app/features/design-system/components/sections/tree.tsx` (`TreeSection`), `tree-rich.tsx` (`TreeRichSpecimens`, rendered by `TreeSection`; register only `TreeSection`).
- `.claude/skills/saas-ds-port/cases/Tree.html` (9 cases), `cases-df/TreeRich.html` (5 cases).

API: data driven `<Tree items aria-label variant="default|rich" expanded defaultExpanded onExpandedChange selected defaultSelected onSelect />`; `TreeNode { id, label, children?, icon?, expandedIcon?, count?, disabled?, description?, status?, tileTone?, trailing? }`. A node with `children` (even `[]`) is a branch.

Specimens (ids): DS `Tree-full`, `Tree-row-default`, `Tree-row-selected`, `Tree-row-disabled`, `Tree-row-folder-collapsed`, `Tree-row-folder-expanded`, `Tree-disabled-folder`, `Tree-levels`, `Tree-row-long-label`; rich `TreeRich-full`, `TreeRich-case-collapsed`, `TreeRich-leaf-default`, `TreeRich-leaf-selected`, `TreeRich-status-tones`; plus 3 non-case examples (interactive DS tree, counts, interactive rich).

Verification

- Harness: throwaway bundle (`scratchpad/h4`) mounts the real section (the section is not registered, so `/design-system?ds-case=` cannot show it); same method as H1. Reference is the DS bundle.css.
- `ds-compare Tree` (rest, hover, focus, pressed, light + dark): dark 30/30 against the unmodified DS. Light: 30/30 once the reference gets the web's light `--fg-secondary` (#55555e from `ds-design-file.css`, spec 002) instead of the DS grey; against the unmodified DS the 16 light failures are only the secondary-coloured icons and counts (colour only, same cause as wave-g3b). Total 60/60 with that one alignment.
- `ds-compare TreeRich --ref df` (rest, light + dark): `TreeRich-case-collapsed` passes; others differ only by colour tokens: `fg-primary` in the design file is #17171A (ours violet-800; we use `fg-default` #1C1C1E for the selected label), warning dot is `--amber-300` (we use `dot-warning`), dark has no design values. Geometry (rows, tile, chevron, connector, badge, dot) matches. Style-diff lines in that run are noise (reference interactive is the row div, web interactive is the li).
- Keyboard and ARIA script (Playwright, light and dark, 29 assertions, 0 failures, 0 console errors or warnings): roles, aria-level/expanded/selected/disabled, single tab stop, roving, Up/Down/Left/Right/Home/End/Enter/Space, disabled skipped, click toggle/select/focus, nested click does not toggle ancestors, rich status text exposed.
- Gates: `npm run typecheck` clean; eslint (fixed import order) clean; prettier clean; hardcoded-value grep 0 hits; no icon-library imports; files <= 300 lines; no `tree` in `e2e`.

Additions beyond the DS (owner to review)

1. Expand/collapse: click on a branch row, Enter, Space, ArrowRight (opens), ArrowLeft (closes).
2. Leaf selection: click, Enter, Space. A branch is never selected (it toggles); a controlled `selected` naming a branch shows nothing.
3. ArrowUp/Down move between visible items, ArrowRight on an open branch goes to the first child, ArrowLeft on a leaf or closed branch goes to the parent, Home/End jump to first/last.
4. Disabled items are skipped by arrow keys and ignore clicks and keys (they stay in the DOM with `aria-disabled`).
5. Roving tabindex: one `tabindex=0`: focused item, else selected leaf, else first enabled item.
6. `aria-selected="false"` is set on every enabled leaf (the DS markup omits false); branches carry no `aria-selected`.
7. Collapsed branches do not render their children (DS hides them with CSS).
8. Controlled and uncontrolled props: `expanded`/`defaultExpanded`/`onExpandedChange`, `selected`/`defaultSelected`/`onSelect`.
9. Levels above 5 clamp to the level-5 indent.
10. Rich variant: dot status gets `title` and screen-reader text; `trailing` slot for a badge; selected treatment uses the neutral tint (design `aria-current` tint) via `aria-selected`.
    Not built (as briefed): type-ahead, lazy loading, checkboxes, drag, multi-select, "add" rows.

Skipped / gaps

- `cl-*` (case list accordion with an 8-column grid) is a table-like card row, not a tree row; not built. `t1-add` ("add case/treatment" row) not built: it is a button, place a Button after the tree.
- Tokens: (a) design-file `fg-primary` #17171A vs ours violet-800 (rich selected label uses `fg-default`); (b) amber-300 dot, nearest `dot-warning` (#e0a21b); (c) brand tile fill `color-mix(bg-primary 16%, bg-surface)` is an inline mix (same pattern as `tag` brand), no token; dark values for the rich variant are unsigned (no design dark).
- Rich variant sits on `icon-tile` (H1 `shape=circle size=sm`); neutral tile matches, brand tile overridden as above.
- Connector offset uses `ms-4.75` (19px) to match the design.
- Section not registered: export `TreeSection`, nav id `tree`, label "Tree"; suggested after "Stepper" or with the list/detail panel entries.
