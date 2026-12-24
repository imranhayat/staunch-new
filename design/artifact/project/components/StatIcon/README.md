<!-- generated -->
Stat Icon: A round 48px chip that tints an icon by status. The tint is never the only signal: the icon and the words next to it carry the status.

Round 48px chip tinted by status. Status is still carried by the icon and the words next to it.

**Exports.** `StatIcon`, `STAT_ICON_TONES`, all on `window.Staunch`.

**Override hook.** `.ds-c-StatIcon`. A rule under `/* StatIcon */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-CheckIcon`, `.ds-c-ClockIcon`, `.ds-c-CircleAlertIcon`, `.ds-c-UserIcon`.

**Source.** `app/shared/ui/stat-icon`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
