<!-- generated -->
Avatar Group: Overlapping avatars. Each avatar overlaps its neighbour by a fifth of its size and gets a 2px ring in the surface colour. Give every avatar in the stack the same size.

Overlapping avatars, each ringed in the surface colour. Give every avatar the same size.

**Exports.** `AvatarGroup`, all on `window.Staunch`.

**Override hook.** `.ds-c-AvatarGroup`. A rule under `/* AvatarGroup */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-Avatar`, `.ds-c-UserIcon`.

**Source.** `app/shared/ui/avatar-group`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
