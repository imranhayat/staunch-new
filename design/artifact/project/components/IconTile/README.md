<!-- generated -->
Icon Tile: The tinted holder for an icon: leading visual of rows, cards, dialogs and empty states. Size 32, 36 or 44, a tone, square or circle. The icon inside scales with the tile (16 on 32 and 36, 20 on 44). The icon alone does not carry meaning: put the words next to the tile.

Tinted holder for an icon: the leading visual of rows, cards, dialogs and empty states.

**Exports.** `IconTile`, `ICON_TILE_SHAPES`, `ICON_TILE_SIZES`, `ICON_TILE_TONES`, all on `window.Staunch`.

**Override hook.** `.ds-c-IconTile`. A rule under `/* IconTile */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-FileTextIcon`, `.ds-c-UserIcon`, `.ds-c-CalendarIcon`, `.ds-c-FolderIcon`, `.ds-c-TriangleAlertIcon`.

**Source.** `app/shared/ui/icon-tile`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
