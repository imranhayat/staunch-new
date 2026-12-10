# Wave A delivery log (dialog, tag, badge, checkbox, switch, radio, choice-card, toast)

Status: done (pending coordinator review). Evidence: analysis/components-display-overlays.md 1, 4, 6; components-actions-forms.md 10.

## Dialog (D1, D2, D3, D8)

- D1 radius 20 -> 24: `dialogRadiusClass` (`rounded-2xl`) applied in `dialog.tsx` only; `contentClass` keeps `rounded-xl` because the drawer reuses it (drawer stays 20).
- D2 one purple band: per-type `--_band` and `--_l` removed; the existing purple gradient is the single band for every type (design measured identical on info/warning/success/danger). `plain` still hides the band (default type, caller opt-in unchanged). Band stops stay design literals (no token).
- D3 info icon colour: `data-[type=info]:[--_tone:var(--fg-default)]` (design `#17171A`; nearest token fg-default). plain/drawer keep fg-primary.
- D8 size `xl` (880): `DialogSize` + `contentSizeClass.xl = max-w-220`.
- Skipped: D13 (callers must pass `type`), D9/D11 (Button area), 900/820/760/960/1120 board one-offs (className overrides).
- Files: dialog/constants.ts, dialog/dialog.tsx, dialog/types.ts.

## Tag + Badge (G1-G3, B1, B4)

- Tag status: `rounded-tag`, `sm` 20 -> 22 (`h-5.5`), `lg` stays 24; neutral = `bg-bg-neutral-subtle text-fg-secondary`; other tones use existing tokens (success/warning/danger/info subtle, brand = fg-accent 12%). Descriptor kind, props and defaults unchanged.
- Badge: text `text-badge` (11/16); brand tone `bg-bg-neutral-subtle` + `fg-default` (design B1 `#ECEBF5/#17171A`). Neutral badge stays `bg-muted` (design B2 `#F1F1F4` = match) - NOT bg-neutral-subtle: the report row B2 shows neutral unchanged.
- Skipped: B4 tab count badge / B5 nav count (tabs / sidebar wave), G4/G5.

## Checkbox / Switch / Radio / Choice (C1-C8)

- C1 checkbox box `rounded-tag`; C2 hover fill `--bg-neutral-subtle`. C3/C6 equal.
- C7/C8 switch: off track has no edge ring, hover ring removed (overlay only); on-hover halo `0 0 0 4px --ring-focus` (design `#E4DDFB`, no token; ring-focus is the same violet at 20%); focus ring `0 0 0 2px surface, 0 0 0 4px border-focus`. Disabled unchanged.
- C5 choice row selected: bg mix of bg-primary 8% on surface, border bg-primary 40%, leading icon `bg-primary`.
- Radio: no design-only delta (C4/C6 equal); unchanged.

## Toast (T1-T8)

- Inverse surface (`bg-bg-inverse`, `text-fg-inverse`), 400px (`--width`), `rounded-lg` 16, no border/shadow, padding 14/12/14/14, 32px tile (`rounded-row`, 18px glyph) tinted via `--_tile`/`--_glyph` (success: dot-success 22% + green-300 (green-800 in dark); others fg-inverse 12% + fg-inverse), title fg-inverse, description fg-inverse 80% at `text-body-13`, dismiss fg-inverse 80% with 10%/18% overlay. Sonner API, timers, actions, dismissal unchanged.
- Specimen wrapper `toast-specimen.tsx` w-90 -> w-100.

## Measurements (computed styles on /design-system?ds-case=..., Chromium, light and dark)

- Dialog: radius 24/24 (bottom sheet 24/0), xl width 880, band identical on info/success/danger/plain header; icon info `rgb(28,28,30)` (light), success `21,128,61`, danger `192,69,58`. Dark: icons follow tokens, band same; no breakage (screenshot read).
- Tag (default size sm): 22px, 6px, tones neutral `236,235,245/85,85,94` (dark `56,56,62/236,234,242`), success `228,246,234/21,128,61`, warning `253,240,210/138,90,0`, danger `251,228,225/155,44,34`, info `226,235,248/47,72,87`, brand fg-accent 12%.
- Badge: 11px, h20/24; brand `236,235,245/28,28,30`; neutral unchanged `241,241,244`.
- Checkbox: 6px; hover bg `236,235,245`, edge `139,92,246`; checked `139,92,246`.
- Switch: 40x24; on hover halo `rgba(139,92,246,.2) 0 0 0 4px`; focus `0 0 0 2px #fff, 0 0 0 4px #8B5CF6`; off track `241,241,244`, no ring.
- Choice row: selected bg `246,242,254`, border `rgba(139,92,246,.4)`, icon `139,92,246`, radius 12, heights 62.
- Toast: 400x69, bg `28,28,30` (design `#17171A`: token approximation), radius 16, border 0, no shadow, padding 14; tile 32px r10, success `rgba(46,158,107,.22)` + glyph `134,239,172` (design `#6EE7B7`, token green-300), others white 12% + white; title 14/500 white; description 13/19 white 80%; dismiss white 80%. Dark: surface `236,234,242` (inverse), text `28,28,30`, success glyph `21,128,61`.
- Not run: ds-compare `--ref df` cases (no `cases-df` board lifted; time).
- Specimens: `toast-specimen.tsx` width w-100; `dialog-cases.tsx` + `Dialog-info-xl`.
