<!-- generated -->
Event Chip: An event's title and time as the calendar draws them inside an event box, with a small repeat icon when the event is one of a series. The icon is named for the rule (Repeats: Weekly on Mon). Colour, size and clipping come from the calendar that hosts the chip.

An event's title and time, with a small repeat icon when it is one of a series.

**Exports.** `EventChip`, all on `window.Staunch`.

**Override hook.** `.ds-c-EventChip` did not appear in this preview: either it only renders when opened or running, or it does not take a class on its root. Hooks present: `.ds-c-Typography`, `.ds-c-RepeatIcon`. Change it through the tokens, or ask the developer.

**Source.** `app/shared/ui/event-chip`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
