<!-- generated -->
Date Tile: A small calendar tile: month over day number, rendered as a <time> with a machine-readable date. The tint follows an appointment status; the status is also written in words nearby or through statusLabel.

Month over day number, optionally tinted by an appointment status. Renders a `<time>`.

**Exports.** `DateTile`, `DATE_TILE_STATUSES`, all on `window.Staunch`.

**Override hook.** `.ds-c-DateTile`. A rule under `/* DateTile */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`.

**Source.** `app/shared/ui/date-tile`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
