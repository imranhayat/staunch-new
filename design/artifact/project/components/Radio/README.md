<!-- generated -->
Radio: 20px circle. Checked is solid bg-fg-primary with a white dot; an unchecked radio rests on border-subtle and firms to border-strong on hover, pressed adds the pressed overlay. Groups stack with 12px gaps, or 24px in a row. The DS has a single size.

**Exports.** `Radio`, `RadioGroup`, all on `window.Staunch`.

**Override hook.** `.ds-c-Radio`. A rule under `/* Radio */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-RadioGroup`, `.ds-c-Label`.

**Source.** `app/shared/ui/radio`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
