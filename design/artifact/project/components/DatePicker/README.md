<!-- generated -->
Date Picker: A date field with a calendar popover for one date or a range. Dates read 14 Oct 2026. Days are 40px; the selected day fills with primary, a range draws a band between its two ends. The popover floats above the page, so no container clips it.

**Exports.** `DatePicker`, `DatePickerInline`, `DATE_PICKER_MODES`, `DATE_PICKER_MONTHS`, `DatePickerDay`, all on `window.Staunch`.

**Override hook.** `.ds-c-DatePicker`. A rule under `/* DatePicker */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-Input`, `.ds-c-CalendarIcon`, `.ds-c-CircleAlertIcon`, `.ds-c-DatePickerInline`, `.ds-c-Button`, `.ds-c-ChevronsLeftIcon`, `.ds-c-ChevronLeftIcon`, `.ds-c-ChevronRightIcon`, `.ds-c-ChevronsRightIcon`, `.ds-c-Label`.

**Source.** `app/shared/ui/date-picker`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
