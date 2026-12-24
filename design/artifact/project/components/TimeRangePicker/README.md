<!-- generated -->
Time Range Picker: A time field with a popover of scrolling columns: hour, minute and, for 12-hour time, AM or PM. The weekly availability editor below builds its ranges from the same field.

**Exports.** `TimePicker`, `TimePickerOption`, `DEFAULT_LABELS`, `TimeRangePicker`, all on `window.Staunch`.

**Override hook.** `.ds-c-TimeRangePicker`. A rule under `/* TimeRangePicker */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-TimePicker`, `.ds-c-Input`, `.ds-c-ClockIcon`, `.ds-c-CircleAlertIcon`, `.ds-c-Button`, `.ds-c-Label`, `.ds-c-DatePicker`, `.ds-c-CalendarIcon`, `.ds-c-Switch`, `.ds-c-DropdownMenuTrigger`, `.ds-c-ChevronDownIcon`, `.ds-c-TrashIcon`, `.ds-c-PlusIcon`.

**Source.** `app/shared/ui/time-range-picker`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
