<!-- generated -->
Choice List: A vertical stack of choice cards with an 8px gap. Give it role radiogroup (radio cards) or group (checkbox cards) and an accessible name; it adds no state of its own.

Stack of choice rows (default), or a grid of `ChoiceTile`s with `layout="grid"`.
Give it `role="radiogroup"` (or `group`) and an accessible name.

**Exports.** `ChoiceList`, `ChoiceTile`, `CHOICE_LIST_COLUMNS`, `CHOICE_LIST_LAYOUTS`, all on `window.Staunch`.

**Override hook.** `.ds-c-ChoiceList`. A rule under `/* ChoiceList */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-ChoiceCard`, `.ds-c-Radio`, `.ds-c-UsersIcon`, `.ds-c-Label`, `.ds-c-BriefcaseIcon`, `.ds-c-Checkbox`, `.ds-c-CheckIcon`, `.ds-c-MailIcon`, `.ds-c-UserIcon`, `.ds-c-ChoiceTile`, `.ds-c-Toggle`.

**Source.** `app/shared/ui/choice-list`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
