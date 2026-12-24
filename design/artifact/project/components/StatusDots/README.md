<!-- generated -->
Status Dots: A strip of small dots for recent history, oldest to newest. It is one image with a spoken label; colour never carries the state alone, so show the same words beside it.

A strip of small dots showing recent history, oldest to newest. Always give it a text `label`.

**Exports.** `StatusDots`, `STATUS_DOT_SIZES`, `STATUS_DOT_STATES`, all on `window.Staunch`.

**Override hook.** `.ds-c-StatusDots`. A rule under `/* StatusDots */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`.

**Source.** `app/shared/ui/status-dots`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
