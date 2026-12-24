<!-- generated -->
List: A list of records where each row is its own card. Hover firms the edge, a selected row tints primary. Rows render as a link, button or li with asChild. Selection and unread are shown, never changed, by the component.

A record list: an optional head (count and sort), then a body of rows.

**Exports.** `List`, `ListBody`, `ListHead`, `ListRowDot`, `ListRowEnd`, `ListRowMessage`, `ListRowName`, `ListRowWho`, `ListRow`, `ListRowGo`, `ListRowMain`, `ListRowMeta`, `ListRowSub`, `ListRowTitle`, `LIST_BODY_VARIANTS`, `LIST_DOT_TONES`, `LIST_ROW_VARIANTS`, all on `window.Staunch`.

**Override hook.** `.ds-c-List`. A rule under `/* List */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-ListRow`, `.ds-c-ListRowMain`, `.ds-c-ListRowTitle`, `.ds-c-ListRowSub`, `.ds-c-ListRowMeta`, `.ds-c-ListRowGo`, `.ds-c-ChevronRightIcon`, `.ds-c-ListHead`, `.ds-c-ListBody`, `.ds-c-Avatar`, `.ds-c-Badge`, `.ds-c-CircleCheckIcon`, `.ds-c-ListRowDot`, `.ds-c-ListRowWho`, `.ds-c-ListRowName`, `.ds-c-ListRowMessage`, `.ds-c-ListRowEnd`, `.ds-c-Button`, `.ds-c-EyeIcon`, `.ds-c-ArrowRightIcon`, `.ds-c-CheckIcon`.

**Source.** `app/shared/ui/list`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
