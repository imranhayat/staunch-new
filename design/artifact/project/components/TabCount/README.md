<!-- generated -->
Tab Count: The count pill inside a tab. A string or number passed as a tab's badge is drawn as one. It reads the tab's selected state, so it is shown here on real tabs.

**Exports.** `TabCount`, `TAB_COUNT_VARIANTS`, all on `window.Staunch`.

**Override hook.** `.ds-c-TabCount` did not appear in this preview: either it only renders when opened or running, or it does not take a class on its root. Hooks present: `.ds-c-Typography`, `.ds-c-Tabs`, `.ds-c-TabItem`. Change it through the tokens, or ask the developer.

**Source.** `app/shared/ui/tab-count`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
