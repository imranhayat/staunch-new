# Wave B delivery log (button, input, textarea, search, label, chip, segmented, otp, file-uploader, copy-input, phone-input)

Measured on /design-system (light and dark), computed styles at rest / hover / pressed.

## Button (B1-B4, B7 partial, B8, B10, B11, B12, B14, B16, I1, I2)

- Primary hover: no overlay, `shadow-primary-hover`, lift translateY(-1px): measured `0 8px 20px rgba(139,92,246,.32), 0 2px 6px .2`, matrix(1,0,0,1,0,-1) (dark uses the dark token values).
- Primary pressed: fill `bg-primary-pressed-deep` rgb(109,40,217), `shadow-primary-pressed` inset, transform none (dark rgb(76,29,149)).
- Secondary press: `scale(.97) translateY(1px)`: matrix(.97,0,0,.97,0,.97). Ghost press `scale(.96)`; tertiary press `scale(.97)`.
- Ghost / ghost icon hover: `state-ghost-hover` tint layer under the grey overlay (measured both layers); pressed keeps the tint.
- sm radius 12 (`rounded-md`), 6 (`rounded-tag`) inside `data-slot=table-toolbar`; empty-state action also 12.
- Page-actions lift (all variants, also icon-only): translateY(-1px); primary header shadow now comes from `shadow-primary-hover` (design), other header shadows unchanged.
- Disabled / aria-disabled / busy: untouched look; hover/press lift, shadow and scale explicitly neutralised for disabled (measured disabled primary hover: bg-muted, no shadow, no transform). Focus rings untouched.
- Skipped: B7 secondary hover fill `#FBFBFC` / border `#E4E4E8` / small shadow (no tokens; kept overlay + shadow-md), B9 and B19 (do not adopt), B15 sm text 13/14px (mixed context, not determinable), B17 busy look, B18 done ring (needs `border-success-subtle` inset ring, left), B20 44px/18px one-offs, B22 confetti (BEHAVIOUR).
- Files: button/constants.ts, button/utils.ts.

## Input / Textarea / Search / Field / Label / Copy-input / Phone-input (F2, F3, N3, N7, N10-N12)

- `fg-secondary` is now #55555E: label optional, hint, description, affix, icons, addon, placeholder, clear glyph, phone/copy inherit it (measured helper rgb(85,85,94)).
- Input hover fill `bg-primary-hover` (violet-50 #FAF8FF; dark rgba .1): measured rgb(250,248,255).
- Invalid border `dot-danger` (= `--status-red` #D6453D) for input, textarea, OTP; ring tint follows. Measured rgb(214,69,61). Shake and ring kept (owner decision below).
- Search clear: bg `bg-neutral-subtle` (rgb(236,235,245), design #ECECF0), press scale .9; hover fill kept `bg-primary-subtle` (design `#E4E1F0` has no token).
- Skipped: N4 44px height, N5/N6 select 500 weight (dropdown is other wave), N8 locked fill (`#FAFAFB` no token), N13/N14 BEHAVIOUR/MARKUP, F6 auth error `#B4342C` (no token), N7 OR-04 no red border (kept DS), textarea hover fill (design shows input/select only).
- Files: input/constants.ts, textarea/constants.ts.

## Chip (K1-K5)

- K1/K4 via `fg-secondary`. K2/K3: removed hover and pressed overlays on enabled chips (unpressed hover only darkens text): measured overlay transparent. Disabled lines left as before. chip-x radius `rounded-tag` 6px.
- Files: chip/constants.ts.

## Segmented (S1)

- Unselected text via `fg-secondary` (token change only); `fl-seg` one-off not adopted. No file change.

## OTP (O1)

- Invalid border `dot-danger`, hover fill as input. Skipped O2 (error text `#B4342C` no token), O3 (not determinable). File: otp/constants.ts.

## File uploader (U2, U5, U7)

- Dropzone hover/pressed `state-primary-hover/pressed`: measured rgba(139,92,246,.06) / .14 (dark rgba(185,164,251,.1/.18)).
- Invalid dropzone: bg `bg-danger-faint` + border `border-danger-subtle` (measured rgb(255,251,251) / rgb(246,207,203)); radius 16 of the design error tile not applied (stays 20).
- File icon tile radius `rounded-tag`. Skipped U3, U4 (MARKUP), U8 compact upload row (NEW).
- File: file-uploader/constants.ts.

Not done: cases-df DF cases + ds-compare --ref df run (time); design-system section files unchanged (class-driven).
