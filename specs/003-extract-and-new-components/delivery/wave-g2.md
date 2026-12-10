# Wave G2 delivery log (E4, E5, E6)

Extraction only: no prop, default, DOM or class change. Rule zero: old exports, props, defaults and import paths keep working exactly.

## E4 avatar-group

- Created `app/shared/ui/avatar-group/{avatar-group.tsx,types.ts,constants.ts,utils.ts,index.ts}`; section `sections/avatar-group.tsx` (`AvatarGroupSection`, id `avatar-group`, 14 specimens `AvatarGroup-*`).
- Changed `avatar/index.ts` (re-exports `AvatarGroup` and type `AvatarGroupProps` from `../avatar-group`), `avatar/types.ts` (`AvatarGroupProps` re-exported from `../avatar-group/types`), `avatar/constants.ts` (`groupClass` moved). Removed `avatar/avatar-group.tsx` (no deep importer).

## E5 choice-list

- Created `app/shared/ui/choice-list/{choice-list.tsx,types.ts,constants.ts,utils.ts,index.ts}`; section `sections/choice-list.tsx` (`ChoiceListSection`, id `choice-list`, 4 specimens `ChoiceList-*`).
- Changed `choice-card/index.ts` (re-exports `ChoiceList`, type `ChoiceListProps` from `../choice-list`), `choice-card/types.ts` (type re-export), `choice-card/constants.ts` (`listClass` moved). Removed `choice-card/choice-list.tsx` (no deep importer).

## E6 field, input-clear, input-helper

- Created `app/shared/ui/field/`, `input-clear/`, `input-helper/` (each `<name>.tsx, types.ts, constants.ts, utils.ts, index.ts`); new exported types `FieldProps`, `InputClearProps`, `InputHelperProps`.
- Sections: `field.tsx` (`FieldSection`, id `field`, 7 specimens `FieldWrap-*`), `input-clear.tsx` (`InputClearSection`, id `input-clear`, 5 `InputClear-*`), `input-helper.tsx` (`InputHelperSection`, id `input-helper`, 6 `InputHelper-*`).
- Changed `input/index.ts` (`Field`, `InputClear` from the new folders), `input/constants.ts` (helper/clear classes moved), `input/input.tsx` (imports `../input-helper`). `input/input-helper.tsx` kept as a one-line shim `export { InputHelper } from '../input-helper'`: radio, otp, checkbox, switch, textarea, phone-input and `sections/combobox.tsx` deep-import `input/input-helper` and stay untouched. Removed `input/field.tsx`, `input/input-clear.tsx` (no deep importer).

## Checks

- Baseline vs after (Playwright, 1440x1024, reduced motion, light and dark) of `/design-system` `section#avatar`, `#choice-card`, `#input`: element screenshots and a dump of every element's attributes, box size and computed style (non-custom properties).
  - avatar, input: PNG and style dump byte-identical, light and dark (0 px diff).
  - choice-card: style dump identical after normalising React `useId` values (they shift because other sections were added to the page); PNG differs by 11 px (light) and 17 px (dark), all within 8 px of the page panel's rounded bottom corners, outside the section content. Section content pixel diff 0.
  - No console errors in either theme.
- New sections are not registered yet (coordinator). Rendered each through a throwaway dynamic import onto the live page: all specimens render, ids unique, 0 console errors/warnings, light and dark, screenshots reviewed.
- `npm run typecheck` clean, `npx eslint` clean, `npx prettier --check` clean on all changed and new files. Hardcoded-value grep on the 5 new folders: 0 hits (parent `avatar/constants.ts` `rounded-[2px]` is pre-existing). No Phosphor/lucide. All files <= 140 lines. `grep e2e`: no references to these components.

## Skipped / gaps

- No tokens or icons missing. No `cases/` file: these are extractions of existing components (DS cases stay on the parents' specimens).
- `ds-compare` not run (extraction; baseline/after compare used instead).
