<!-- generated -->
Input Helper: The message under a control: body-sm text with a 16px icon, 4px gap and a 4px top margin. A hint is secondary text with the info icon; an error is danger text with the alert icon. Input, Textarea, Checkbox, Radio, Switch, OTP and Phone input use it.

Message under a control. `icon` works as before: `undefined` shows the default icon (the info icon,
or the alert icon for an error), `null` hides it, any node replaces it.

**Exports.** `InputHelper`, all on `window.Staunch`.

**Override hook.** `.ds-c-InputHelper` did not appear in this preview: either it only renders when opened or running, or it does not take a class on its root. Hooks present: `.ds-c-Typography`, `.ds-c-InfoIcon`, `.ds-c-CircleAlertIcon`, `.ds-c-CheckIcon`. Change it through the tokens, or ask the developer.

**Source.** `app/shared/ui/input-helper`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
