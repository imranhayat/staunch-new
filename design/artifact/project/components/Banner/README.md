<!-- generated -->
Banner: Full-width message bar for the top of a page or section. The six tinted tones keep fg-default text and colour only the icon; primary is the solid fill, at most once per page. The title sits on its own line with the description below.

**Exports.** `Banner`, `BANNER_VARIANTS`, all on `window.Staunch`.

**Override hook.** `.ds-c-Banner`. A rule under `/* Banner */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-InfoIcon`, `.ds-c-Button`, `.ds-c-XIcon`, `.ds-c-CircleCheckIcon`, `.ds-c-TriangleAlertIcon`, `.ds-c-CircleAlertIcon`, `.ds-c-BellIcon`, `.ds-c-Link`.

**Source.** `app/shared/ui/banner`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
