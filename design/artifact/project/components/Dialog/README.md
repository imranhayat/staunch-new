<!-- generated -->
Dialog: A window overlaid on the page that renders the content underneath inert. Header, body, and footer compose the dialog; the footer can be sticky.

Compound dialog slots share overlay state and layout, so they stay in one file.

**Exports.** `Dialog`, `DialogClose`, `DialogContent`, `DialogTrigger`, `DialogBody`, `DialogDescription`, `DialogFooter`, `DialogFooterActions`, `DialogHeader`, `DialogHeaderText`, `DialogMedia`, `DialogTitle`, all on `window.Staunch`.

**Override hook.** `.ds-c-Dialog` did not appear in this preview: either it only renders when opened or running, or it does not take a class on its root. Hooks present: `.ds-c-Typography`, `.ds-c-Button`, `.ds-c-XIcon`, `.ds-c-DrawerHeader`, `.ds-c-DrawerHeaderText`, `.ds-c-DrawerTitle`, `.ds-c-DrawerDescription`, `.ds-c-DrawerFooter`, `.ds-c-DrawerFooterActions`, `.ds-c-DrawerTrigger`. Change it through the tokens, or ask the developer.

**Source.** `app/shared/ui/dialog`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
