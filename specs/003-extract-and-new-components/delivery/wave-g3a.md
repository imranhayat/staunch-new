# Wave G3a delivery log (E7, E8, E9)

Status: built, verified, not committed. Sections are not registered in `constants.ts` / `DesignSystemPage.tsx` (coordinator).

Verification method (all three units): a throwaway Playwright script (scratchpad `g3a/shoot.mjs`) mounts the real section components in a bare page that loads `app.css` through the dev server, Chromium headless, 1000x800, `prefers-reduced-motion: reduce`, light and dark. Every `[data-case]` specimen, every section, the open Country Select listbox, the Country Select after keyboard pick, and the Truncated Text hover tooltip are shot before and after the extraction and the PNG bytes compared. Before = original code (parent files at their pre-extraction state, specimens rendered through the old deep imports and `PhoneFieldContext`); after = new folders. Also compared: the normalised `innerHTML` of each section.

Result: 224 PNGs (new sections + the parent Progress, Phone Input, Tooltip sections, both themes), 224 byte-identical, 0 differing pixels. DOM: identical after removing `data-slot|data-size|data-tone|data-state` attributes; the only attribute differences are the additions listed per unit.

## E7 country-select/ (from phone-input/)

Files created: `app/shared/ui/country-select/{country-select.tsx (277), country-flag.tsx, types.ts, constants.ts, utils.ts, index.ts}`.
Files changed (phone-input, all behaviour-neutral):

- `country-select.tsx`: now a 10-line wrapper that reads `usePhoneField()` and renders the shared `CountrySelect` with `size`; same name, same props (`PhoneCountrySelectProps`), same file path. `phone-input.tsx` is untouched.
- `country-flag.tsx`: same wrapper pattern for `CountryFlag`.
- `constants.ts`, `utils.ts`: the moved class maps and helpers are re-exported from `country-select/` (same names).
- `types.ts`: `PhoneCountryOption` = `CountrySelectOption`, `PhoneCountrySelectProps` = `Omit<CountrySelectProps, 'size'>`.
  `phone-input/index.ts` unchanged (it never exported CountrySelect). `phone-field-context.ts` stays in phone-input.
  Only importers of the old paths: `phone-input.tsx` (compiles untouched). No e2e reference.

Props: new optional `size?: 'sm'|'md'|'lg'|'xl'` (default `lg`, the context default), because the standalone component cannot read `PhoneFieldContext` without an import cycle. In Phone Input behaviour is the same (the wrapper passes the context size).
DOM changes: `data-slot="phone-country"` renamed `country-select` (nothing referenced it); `data-size` added on root, prefix and flag.
Section: `sections/country-select.tsx`, export `CountrySelectSection`, id `country-select`, label `Country Select`, nav after Phone Input. Specimens (11): sizes sm/md/lg/xl (`CountrySelect-size-*`), values CA/GB/DE (`CountrySelect-value-*`), `-single`, `-readonly`, `-disabled`, `-empty`.
Not shown as a specimen: the open listbox (state is internal to the component and extraction may not add a prop). It is verified by script (click trigger, ArrowDown, Enter) and works on the page.

## E8 progress-circle/ (from progress/)

Files created: `app/shared/ui/progress-circle/{progress-circle.tsx, types.ts, constants.ts, utils.ts, index.ts}`.
Files changed: `progress/progress-circle.tsx` is now a one-line re-export shim (old path kept); `progress/constants.ts` re-exports `CIRCLE_SIZE`, `CIRCLE_STROKE_WIDTH`, `circleClass`, `circleToneClass` from the new folder; `progress/progress.tsx` imports `ProgressCircle` from `@/shared/ui/progress-circle`. `progress/index.ts` unchanged (never exported ProgressCircle; `ProgressCircleProps`/`ProgressCircleTone` live in the new index).
Props unchanged: `percent`, `tone` (default `default`). The tone union is redeclared as `ProgressCircleTone` (same four values as `ProgressTone`) so the new folder does not import from `progress/` (no cycle).
DOM changes: `data-slot="progress-circle"` + `data-tone` on the svg, `data-slot="progress-circle-track|arc"` on the circles.
Section: `sections/progress-circle.tsx`, export `ProgressCircleSection`, id `progress-circle`, label `Progress Circle`, nav after Progress. Specimens (21): tones default/success/danger/importing x 0/25/50/75/100 (`ProgressCircle-<tone>-<value>`) plus `ProgressCircle-with-text`. Ids do not clash with the parent's `Progress-circular-*`.

## E9 truncated-text/ (from tooltip/)

Files created: `app/shared/ui/truncated-text/{truncated-text.tsx, types.ts, constants.ts, utils.ts, index.ts}`.
Files changed: `tooltip/truncated-text.tsx` is a one-line re-export shim; `tooltip/index.ts` re-exports `TruncatedText` from `@/shared/ui/truncated-text`. The new component imports `Tooltip` from `@/shared/ui/tooltip/tooltip` (the file, not the barrel) so there is no cycle with the tooltip barrel.
Importers (`features/users/components/UserName.tsx`, `UserContact.tsx`, both `from '@/shared/ui/tooltip'`) compile untouched.
Props unchanged: `children: string`, `className?`.
DOM change: the text span carries `data-slot="truncated-text"` and `data-state="fits|truncated"`. Because `Tooltip` merges its trigger props onto the child (child wins), the span no longer shows `data-slot="tooltip-trigger"` (nothing references it; verified by grep).
Section: `sections/truncated-text.tsx`, export `TruncatedTextSection`, id `truncated-text`, label `Truncated Text`, nav after Tooltip. Specimens (5): `-fits`, `-truncated`, `-styled`, `-w-72`, `-w-32`. The hover tooltip is not forced open (it opens on real hover; verified by script, tooltip pixel-identical).

## Gates

- `npm run typecheck`: pass.
- `npx eslint` on country-select, progress-circle, truncated-text, phone-input, progress, tooltip, the three section files: 0 problems. `npx prettier --check`: clean.
- Hardcoded-value grep on the three new folders and the three sections: 0 hits. No `@phosphor-icons` / lucide. Max file 277 lines (`country-select.tsx`).
- e2e page objects: no reference to the three components.

## Gaps and decisions

- Token: the circle arc keeps `duration-200` (pre-existing, kept for identical rendering). The nearest tokens are `duration-base` (160ms) and `duration-slow` (240ms). Owner decision: switch to `duration-base`?
- `xl` stage in the Country Select section uses `h-14` (56px = control-lg + 8, as Input xl); no token for that height.
- Progress Circle section: the 0% ring and its track are barely visible in dark mode on the `bg-raised` example surface (track is `bg-muted`); same as in Progress.
- ProgressCircle is aria-hidden by design (the parent Progress carries `role="progressbar"`); standalone use needs its own label from the caller.
- Country Select section cannot show the open listbox as a static specimen (see above).
