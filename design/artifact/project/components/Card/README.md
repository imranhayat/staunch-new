<!-- generated -->
Card: White surface with a subtle hairline, radius-xl, no shadow, padding 20. Header, body and footer are optional slots; a card inside a card becomes a nested tile. The summary card sits below; stat tiles and bar lists have their own Stat section.

**Exports.** `Card`, `CardAction`, `CardContent`, `CardDescription`, `CardFooter`, `CardFooterActions`, `CardHeader`, `CardHeaderText`, `CardMedia`, `CardTitle`, `SummaryCard`, `SummaryCardHead`, `SummaryRow`, `SummaryRowMain`, all on `window.Staunch`.

**Override hook.** `.ds-c-Card`. A rule under `/* Card */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-CardHeader`, `.ds-c-CardHeaderText`, `.ds-c-CardTitle`, `.ds-c-CardDescription`, `.ds-c-CardAction`, `.ds-c-Badge`, `.ds-c-CardContent`, `.ds-c-CardFooter`, `.ds-c-Button`, `.ds-c-SummaryCard`, `.ds-c-SummaryCardHead`, `.ds-c-SummaryRow`, `.ds-c-Avatar`, `.ds-c-SummaryRowMain`, `.ds-c-Link`, `.ds-c-CircleCheckIcon`, `.ds-c-TagList`, `.ds-c-Tag`.

**Source.** `app/shared/ui/card`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
