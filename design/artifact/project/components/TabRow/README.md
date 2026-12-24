<!-- generated -->
Tab Row: Underline tabs on the left, filters on the right, over one hairline. While an ancestor carries data-detail=open (the detail canvas) the tabs close up and the filters fold into one button.

Underline tabs on the left, filters on the right, over one hairline. While an ancestor carries
`data-detail="open"` (the detail canvas) the tabs close up and `TabRowFilters` folds into its
`TabRowFilterButton`.

**Exports.** `TabRow`, `TabRowFilterGroup`, `TabRowFilters`, all on `window.Staunch`.

**Override hook.** `.ds-c-TabRow`. A rule under `/* TabRow */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-Tabs`, `.ds-c-TabItem`, `.ds-c-TabRowFilters`, `.ds-c-TabRowFilterGroup`, `.ds-c-Button`, `.ds-c-FilterIcon`.

**Source.** `app/shared/ui/tab-row`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
