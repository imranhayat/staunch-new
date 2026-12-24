<!-- generated -->
Label: Field label in label-base. A required field carries the red asterisk; an optional one carries (optional) in body-sm secondary, 4px after the text. Never both on one label.

**Exports.** `ChoiceIcon`, `Label`, all on `window.Staunch`.

**Override hook.** `.ds-c-Label`. A rule under `/* Label */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-InfoIcon`, `.ds-c-Checkbox`, `.ds-c-CheckIcon`.

**Source.** `app/shared/ui/label`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
