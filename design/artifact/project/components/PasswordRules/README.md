<!-- generated -->
Password Rules: The checklist under a new-password field. It stays collapsed until the field is focused or has a value. An unmet rule is a gray minus; a met rule is a green check. The words are the app password policy (8 or more characters, upper, lower, and a special character).

Checklist under a new-password field. Hidden until the field is focused or has a value.

**Exports.** `PasswordRules`, all on `window.Staunch`.

**Override hook.** `.ds-c-PasswordRules`. A rule under `/* PasswordRules */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-MinusIcon`, `.ds-c-CheckIcon`.

**Source.** `app/shared/ui/password-rules`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
