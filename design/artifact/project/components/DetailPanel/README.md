<!-- generated -->
Detail Panel: The detail canvas beside a list: header, stats, sections and an optional pinned foot. A presentational surface: the caller picks the record, moves focus in, closes it with the button it puts in DetailHead, and handles Escape.

The detail canvas: a white surface beside a list. Give it an `aria-label`. The caller decides
which record it shows, where focus goes when it opens and how it closes (put the close button
in `DetailHead`).

**Exports.** `DetailActions`, `DetailFoot`, `DetailHead`, `DetailPanel`, `DetailSection`, `DetailStat`, `DetailStats`, `DetailTitle`, all on `window.Staunch`.

**Override hook.** `.ds-c-DetailPanel`. A rule under `/* DetailPanel */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-DetailHead`, `.ds-c-DetailTitle`, `.ds-c-DetailActions`, `.ds-c-DetailStats`, `.ds-c-DetailStat`, `.ds-c-DetailSection`, `.ds-c-DetailFoot`, `.ds-c-Avatar`, `.ds-c-Button`, `.ds-c-XIcon`, `.ds-c-PencilIcon`, `.ds-c-EllipsisIcon`.

**Source.** `app/shared/ui/detail-panel`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
