<!-- generated -->
Chip: Fully rounded pill that filters a list. Selected chips take a subtle primary fill, a primary border and a leading check. The choice variant is for form answers. Removable chips hold entered values.

Staunch chip: a filter toggle (`aria-pressed`), a form choice (`variant="choice"`) or, with
`onRemove`, a removable value. `size` sm is 28px and md 32px.

**Exports.** `Chip`, `CHIP_COUNT_TONES`, `CHIP_INTERACTIONS`, `CHIP_SIZES`, `CHIP_VARIANTS`, all on `window.Staunch`.

**Override hook.** `.ds-c-Chip`. A rule under `/* Chip */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-CheckIcon`, `.ds-c-Badge`, `.ds-c-XIcon`, `.ds-c-ImageIcon`.

**Source.** `app/shared/ui/chip`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
