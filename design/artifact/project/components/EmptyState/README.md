<!-- generated -->
Empty State: Placeholder for lists and pages with no items. Icon chip, heading-sm title (18/600), tertiary body description, actions drawn 40px high and up to two actions; say what to do next. bordered is the design file's dashed card (violet edge, 96/24 padding), lg fills its parent with the 180px lavender illustration (full-page and in-table states).

**Exports.** `EmptyState`, `EMPTY_STATE_SIZES`, all on `window.Staunch`.

**Override hook.** `.ds-c-EmptyState`. A rule under `/* EmptyState */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-Button`, `.ds-c-FolderIcon`, `.ds-c-PlusIcon`, `.ds-c-InboxIcon`, `.ds-c-BellIcon`.

**Source.** `app/shared/ui/empty-state`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
