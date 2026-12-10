# Wave C delivery log (pop-up surface, menus, popover, dropdown, combobox, command, hover-card, sheet, drawer)

## popover/constants.ts (shared surface) + dropdown-menu/constants.ts + context-menu + popover.tsx

- M1/P1/D4: `popupSurfaceClass` frosted -> opaque `bg-bg-elevated`, no backdrop blur/saturate; radius `rounded-popup` (14) (M2); padding p-1.5 (M3); `shadow-popup` kept (M4).
- Popover keeps radius 16 (`rounded-lg`, P2 measured 16 on FL-C01 and FL-C02) via a radius-less base.
- M5/M6/M7/M8/D5/P7: new `popupRowClass` / `popupRowIconClass`: min-h 40, `rounded-row`, px/gap 10, 14/500 `text-fg-default`, 20px icons `--border-focus` (violet-500 light, violet-300 dark). Applied to menuItemClass, popoverOptionClass.
- M11: danger text+icon `fg-danger` kept on hover (hover flip is a cascade accident, not copied). M14 disabled `fg-muted` kept.
- M12: separator inset `mx-2`. Sub-menu chevron and check indicators stay 16px (new `menuSubChevronClass`).
- P4/P5/P6/P10: head min-h 44 + padding 6/6/6/10, title font-semibold, section top divider (`not-first:border-t`), label 12/500 `fg-tertiary` padding 6/10/4, foot top border.
- Skipped: M10 (design lacks focus; keep ours), M15 kbd (ui/kbd not mine), M17 motion, P3/P8-P12 trigger-open, count pill (NEW), popover offset 8 (default value stays 4), widths.

## dropdown (constants.ts; combobox and multi-select inherit it, no file change)

- D4: listbox `menuClass` opaque `bg-bg-elevated`, `rounded-popup`, list padding 6. D5: `itemClass` uses `popupRowClass` (40/10/14-500 black) and 20px violet icons; check glyph stays 16px (`size-icon-sm!`); disabled stays `fg-muted`. Item description stays 14... body-sm regular secondary.
- D1: `sm` trigger padding 12/10; chevron colour `fg-tertiary` (design #8A8A94 would be `fg-muted`, AA risk). D3: open state bg `bg-primary-hover` (#FAF8FF), ring `shadow-focus`, chevron rotates 180 (CSS only).
- Skipped: D2 hover bg + 2-layer shadow (no token), D6 checkbox radius (forms wave), D7 dot colours (owner decision), D9, menu offset 6 (MENU_OFFSET is positioning logic, stays 4), D10/D11 (MARKUP/BEHAVIOUR).
- Measured (light/dark, ds-case pages): list radius 14, white / charcoal-800, no backdrop-filter, shadow-popup; item 40px, radius 10, 14/500, padding 10, gap 10, text fg-default, icon 20px rgb(139,92,246) / violet-300 dark; open trigger bg rgb(250,248,255), border violet, ring 3px, chevron 180deg.

## command, hover-card

- Share `popupSurfaceClass` and `popupRowClass`/`popupRowIconClass` (command items). Not drawn in the design; kept consistent with menus. Measured command item 40px/10/14-500.

## sheet, drawer

- S1: `shadow-md` -> `shadow-popup` (sheet and drawer). S2 radius 20 and border already matched. S3: additive sizes `w520`, `w800`, `w1120` (max-w-130/200/280); defaults md/lg/xl unchanged.
- Skipped: S4 non-modal transparent scrim, S5 detached close rail (BEHAVIOUR/NEW).
- Measured: sheet radius 20, shadow = popup (both themes), width 420 / 960 for md / xl.

## design-system sections

- popover.tsx, dropdown.tsx descriptions no longer say "frosted"; sheet-cases.tsx description mentions the new widths. No specimen markup changed.
