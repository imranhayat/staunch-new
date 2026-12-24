<!-- generated -->
Stat: Numbers at a glance: the tile row that opens a management screen, a bar list for a ranking, and a stat inside a card with an optional trend.

Label, large number and an optional trend. Always put it inside a card.

**Exports.** `Stat`, `StatTile`, `StatTiles`, `BarList`, `BarRow`, `KeyValueList`, `StatIcon`, all on `window.Staunch`.

**Override hook.** `.ds-c-Stat`. A rule under `/* Stat */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-StatTiles`, `.ds-c-StatTile`, `.ds-c-FolderIcon`, `.ds-c-CheckIcon`, `.ds-c-ClockIcon`, `.ds-c-CircleAlertIcon`, `.ds-c-BarList`, `.ds-c-BarRow`, `.ds-c-Card`, `.ds-c-CardContent`, `.ds-c-Badge`, `.ds-c-TrendingUpIcon`, `.ds-c-StatIcon`, `.ds-c-UserIcon`, `.ds-c-KeyValueList`.

**Source.** `app/shared/ui/stat`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
