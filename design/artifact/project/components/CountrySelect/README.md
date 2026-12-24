<!-- generated -->
Country Select: The country picker inside Phone Input: flag and calling code as one trigger that opens a listbox (combobox role). Sizes sm to xl set the flag and text size. With one country, read-only or disabled it is a plain prefix with no menu.

**Exports.** `CountryFlag`, `CountrySelect`, `COUNTRY_SELECT_SIZES`, all on `window.Staunch`.

**Override hook.** `.ds-c-CountrySelect` did not appear in this preview: either it only renders when opened or running, or it does not take a class on its root. Hooks present: `.ds-c-Typography`, `.ds-c-CountryFlag`. Change it through the tokens, or ask the developer.

**Source.** `app/shared/ui/country-select`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
