<!-- generated -->
Checkbox: 18px box with 8px radius. Hover fills the box with bg-primary-subtle and a purple edge; checked and indeterminate are solid bg-fg-primary with a white mark; invalid turns the edge danger (and shakes once).

**Exports.** `Checkbox`, all on `window.Staunch`.

**Override hook.** `.ds-c-Checkbox`. A rule under `/* Checkbox */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-CheckIcon`, `.ds-c-Label`, `.ds-c-MinusIcon`, `.ds-c-CircleAlertIcon`.

**Source.** `app/shared/ui/checkbox`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
