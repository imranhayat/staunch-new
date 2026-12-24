<!-- generated -->
Input: A 12px-radius box that holds the real input, with an optional icon, prefix, suffix and trailing button. Sizes sm 32, md 40, lg 48. Hover steps the edge to border-strong; focus is the purple edge plus the 3px ring; an invalid field turns the edge danger, adds a 3px danger ring and shakes once (no shake under reduced motion).

**Exports.** `Field`, `InputClear`, `Input`, all on `window.Staunch`.

**Override hook.** `.ds-c-Input`. A rule under `/* Input */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-MailIcon`, `.ds-c-LockIcon`, `.ds-c-ChevronDownIcon`, `.ds-c-Button`, `.ds-c-EyeIcon`, `.ds-c-Field`, `.ds-c-Label`, `.ds-c-CircleAlertIcon`.

**Source.** `app/shared/ui/input`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
