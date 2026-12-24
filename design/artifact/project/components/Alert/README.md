<!-- generated -->
Alert: Inline, persistent message on a tinted fill. Text is always fg-default; only the icon takes the tone. A title and description use 12px corners, and so does the compact one-line alert.

**Exports.** `Alert`, `AlertAction`, `AlertClose`, `AlertDescription`, `AlertTitle`, `AlertIcon`, `ALERT_VARIANTS`, all on `window.Staunch`.

**Override hook.** `.ds-c-Alert`. A rule under `/* Alert */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-InfoIcon`, `.ds-c-AlertTitle`, `.ds-c-AlertDescription`, `.ds-c-AlertAction`, `.ds-c-Button`, `.ds-c-AlertClose`, `.ds-c-XIcon`, `.ds-c-CircleCheckIcon`, `.ds-c-TriangleAlertIcon`, `.ds-c-CircleAlertIcon`, `.ds-c-BellIcon`.

**Source.** `app/shared/ui/alert`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
