<!-- generated -->
Tree: Hierarchical list for files, folders and categories. Rows are 32px and indent 16px per level; one leaf is selected. The tree owns expanding, collapsing and arrow-key movement, and can be controlled with expanded, selected and onSelect.

Hierarchical list for files, folders and categories. Folders expand and collapse, one leaf is selected.
Keys: Up and Down move, Right opens or enters a branch, Left closes it or goes to the parent, Home and End
jump to the ends, Enter and Space toggle a branch or select a leaf. Exactly one item is in the tab order.

**Exports.** `Tree`, `TREE_DOT_TONES`, `TREE_TILE_TONES`, `TREE_VARIANTS`, all on `window.Staunch`.

**Override hook.** `.ds-c-Tree`. A rule under `/* Tree */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-ChevronRightIcon`, `.ds-c-FileIcon`, `.ds-c-FolderIcon`, `.ds-c-FolderOpenIcon`, `.ds-c-Badge`, `.ds-c-IconTile`.

**Source.** `app/shared/ui/tree`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
