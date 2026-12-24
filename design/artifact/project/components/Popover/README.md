<!-- generated -->
Popover: An anchored panel for a choice that needs more than a menu: search, grouped options, a no-results state and a short inline form. Shares the opaque pop-up look of menus and listboxes (radius 16 here); 320px wide, up to 360px.

**Exports.** `Popover`, `PopoverAnchor`, `PopoverContent`, `PopoverDescription`, `PopoverFoot`, `PopoverHead`, `PopoverHeader`, `PopoverLabel`, `PopoverOption`, `PopoverSection`, `PopoverTitle`, `PopoverTrigger`, all on `window.Staunch`.

**Override hook.** `.ds-c-Popover` did not appear in this preview: either it only renders when opened or running, or it does not take a class on its root. Hooks present: `.ds-c-Typography`, `.ds-c-PopoverTrigger`, `.ds-c-Button`, `.ds-c-PlusIcon`. Change it through the tokens, or ask the developer.

**Source.** `app/shared/ui/popover`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
