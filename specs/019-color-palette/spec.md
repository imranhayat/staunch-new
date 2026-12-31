---
spec_issue_number:
spec_issue_url:
status: human-review # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: the one person who may set status: done
branch: main
---

# Colour palette: remove unused colours, merge duplicates, name the palette

## Clarifications

### Session 2026-12-15

- Q1: How far does the rename go? → A: Full rename everywhere. Every colour token and class in code moves to the new palette names.
- Q2: Which violet is primary? → A: `#7137fb` (marketing violet). The UI-kit violet `#8b5cf6` and its darker shades move to it.
- Q3: What about colour values written inline (hex, `rgb()` in TS and CSS)? → A: Turn them into tokens.

## Context

The colour audit (`/design-system` artifact, 2026-12-15) found 375 distinct colours in 537 tokens, 100 tokens nobody uses, 28 groups of tokens with the same hex, 7 near-identical pairs (ΔE ≤ 2.3) and 75 inline colour values. Names were a mix of `--color-site-*` (246), DS semantic names, legacy aliases (`brand-*`, `slate-*`, `surface-*`) and raw primitives (`gray-*`, `violet-*`). The user asked to delete the unused colours, merge the safe groups and same-hex duplicates, and name the palette (primary, success, warning, danger).

**Roles affected:** every visitor of the marketing site; the `/design-system` page.

## Acceptance Criteria

1. WHEN the app builds THE SYSTEM SHALL define every colour once, in `app/shared/styles/palette.css`, with the names `neutral-NNN`, `primary(-NNN)`, `info`, `success`, `warning`, `danger`, `accent`, `white`, `black` and `brand-*`; `-aNN` is the colour at NN% opacity.
2. WHEN a token is not used by any class, `var()` or other token THE SYSTEM SHALL NOT define it (89 deleted, including generated `ds-*` entries).
3. WHEN two tokens had the same hex THE SYSTEM SHALL resolve both to one palette name; semantic roles (`bg-bg-surface`, `text-fg-default`) stay as aliases to it.
4. WHEN two colours differ by ΔE ≤ 2.3 THE SYSTEM SHALL use the more used one (7 groups merged).
5. WHEN code or CSS needs the brand violet THE SYSTEM SHALL resolve to `#7137fb` (`primary`); `#8b5cf6` becomes `primary`, and `#7c3aed`, `#6d28d9`, `#5b21b6` become `primary-pressed` (`#5d2dce`).
6. WHEN CSS or a TSX class string holds a colour value THE SYSTEM SHALL use a palette token instead; the only exceptions are non-CSS uses (canvas probe in `nav-tone.ts`, chart attribute selectors in `chart.tsx`).
7. WHEN a page renders THE SYSTEM SHALL look the same as before, except where rules 4 and 5 change a colour.
8. WHEN the `/design-system` Colors section renders THE SYSTEM SHALL list the palette families, opacity tints and semantic tokens read from `palette.css` and the live computed colours.
9. WHEN a developer reads `.claude/rules/design-tokens.md` THE SYSTEM SHALL describe the two token layers (palette, semantic) and the new names.

## Out of scope

- Merging colours that differ by more than ΔE 2.3 (49 groups were reported; 43 remain). Each is a design decision.
- Dark theme redesign. Dark values keep their roles and now point at palette names.

## Files Reference

| File                                                                               | Change                                               |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `app/shared/styles/palette.css`                                                    | new, the only place with colour values               |
| `app/shared/styles/{ds-tokens,ds-design-file,ds-theme,site-theme*,motion-fx*}.css` | unused tokens removed, values point at palette names |
| `app/shared/styles/colors.css`                                                     | deleted (legacy aliases)                             |
| 160 `app/**` TS/TSX/CSS files                                                      | token and class renames                              |
| `app/features/design-system/components/sections/colors/`                           | rebuilt from the palette                             |
| `.claude/rules/design-tokens.md`, `scrollbar.md` and `.cursor` copies              | new names                                            |

## Merge pass 2 (similar colours)

Opaque colours inside the same family were merged when CIEDE2000 was at most 3.0 (2.3 for neutrals) and L* differed by at most 2.0, so large flat areas do not shift. Anchors, `brand-*`, `white` and `black` are never merged away. Tints of one base were merged when their alpha differed by 2 points or less. Tints are stored as 8-digit hex. Colours that nothing references any more were deleted. The palette went from 407 to 286 colours (180 opaque, 106 tints). Known visible effects: client chips that used `#6a47f0` or `#7d2cf6` now use `primary`; the disabled button grey is `#f4f4f6` (was `#f1f1f4`).

## Reopened scope: token files and generic names

All styles that were spread over `ds-tokens.css`, `ds-theme.css`, `ds-design-file.css`, `typography.css` and nine `site-theme-*.css` files now live in `app/shared/styles/tokens/`, one file per kind: `palette`, `theme-colors`, `theme-colors-dark`, `typography`, `radius`, `shadow`, `spacing`, `blur`, `timing`, `z-index`, `gradients`. Element defaults are in `base.css`, fonts in `fonts.css`, the dark glass form in `site-form.css`, custom utilities in `utilities.css`. Verified equal before the rename: 914 CSS variables in six contexts (light, dark by attribute, dark by OS, both, marketing scope, form scope, three widths) and the built utility classes.

Then token names lost their page and section parts, and values within about 3px merged into one step. Radius is 4, 8, 12, 16, 20, 24, 28, 32, 40 (6px became 8, 10 became 12, 14 became 16). Blur went from 16 tokens to 13 steps. Text went from 74 tokens to 25: one-off sizes joined the nearest standard step (line height within 4px, tracking within 1px), responsive sizes kept their phone steps. Shadows were renamed by shape (`float`, `lift`, `halo`, `soft`, `card`, `glow`, `ring`) and identical ones merged. Unused tokens were deleted, including the design-system type variables. Known visible effects: tags and rows are 2px rounder or squarer, nav labels lost their -0.25px tracking, pages are 4 to 8px taller where line heights merged.

## Merge pass 3 and design-system token sections

- Palette 286 to 235 (135 opaque, 100 tints). Rule: colours used 4+ times never move; only colours with fewer uses merge into a neighbour within delta E 6 (neutrals 4) and lightness within 3.5. Anchors, `brand-*`, white and black are never absorbed. Tint alpha tolerance 3.
- Visible effect: small shifts (largest channel difference 24 on Instashowing, 11 on home and Our Work). Password rule green is now `#15803d`.
- `/design-system` has a new Tokens group (text scale, radius, shadows, blur, spacing and sizes, gradients, timing and layers). Each page is read from the token CSS files, so the page cannot drift from the files.

## Numbered scales, merge pass 4 and generic names

- **Numbered scales.** Every colour in the `neutral`, `primary`, `info`, `success`, `warning`, `danger` and `accent` families is named by its position from light to dark in steps of 50 (`neutral-50`, `neutral-100`, `neutral-150`, ...). The named anchors stay as aliases of one numbered step each (`--color-primary: var(--color-primary-650)`), and code uses the name where one exists (`bg-primary`, not `bg-primary-650`). Tints of a named colour are named too (`primary-a20`). `white`, `black` and `brand-*` keep their names. Tints are `<base>-aNN`; a tint whose solid colour was merged away keeps a number in the sequence, so a family can skip a step.
- **Merge pass 4 (colour difference 8, neutrals 5).** Nine colours used once or twice were merged into a neighbour: opaque colours 135 to 126, tints stay at 100. Anchors, white, black and `brand-*` are never merged.
- **Verification.** The renumbering is pixel-identical on all eleven pages in light and dark (screenshot diff max 0); only the design-system page differs because its labels changed.
- **`font-mono`** now starts with DM Mono (spec 018 criterion 3). `--font-label` points at `--font-mono`.
- **`bg-site-glow`** is now `bg-radial-glow`, with `--radial-glow-rx`, `--radial-glow-ry`, `--radial-glow-y` and `--radial-glow-color`.

## Reopened scope: no arbitrary pixel values

1. WHEN a class name needs a size, offset, radius, blur, text size, tracking, breakpoint or shadow THE SYSTEM SHALL use the numeric scale or a design token, never an arbitrary pixel value such as `w-[27px]` or `min-[900px]:`.
2. WHEN a value is within 2px of an existing step THE SYSTEM SHALL use that step; otherwise a new token is added (`text-42`, `text-120`, `text-200`, `blur-48`, `blur-56`, `tracking-*`, `shadow-invalid`, `shadow-raised`, `shadow-focus-inset` and the pixel-named breakpoints in `tokens/breakpoint.css`).
3. WHEN a value sits inside `calc()`, `clamp()`, `min()`, a grid template or a custom property THE SYSTEM SHALL write it as `--spacing(N)` or a size token.
4. IF a class string contains an arbitrary pixel value THEN ESLint SHALL fail the build (`pxConfig` and `motionConfig` in `eslint.config.js`).

Result: 1143 plain values and 127 compound ones replaced across 160+ files. Values moved by at most 2px; screenshot diffs are in the task notes.

## Reopened scope: token guard (skill, rule, agent, audit script)

1. WHEN a developer or Claude finishes a style change THE SYSTEM SHALL provide one command that reports raw colours, default Tailwind colours, arbitrary pixel values, misplaced or page-specific tokens, missing tailwind-merge registrations and oversized files for the changed files (`node .claude/skills/design-token-audit/scripts/audit.mjs --changed`).
2. WHEN the palette changes THE SYSTEM SHALL check names, duplicates, 50-step light-to-dark numbering, near-duplicates (CIEDE2000 ≤ 3), tint format, alpha and base colour, and unused colours.
3. WHEN another app has no token system THE SYSTEM SHALL measure it (`--mode discover`: colours before and after merging at ΔE 3 and 8, size scales, arbitrary pixel classes) and point at the migration playbook.
4. WHEN Claude writes new styles THE SYSTEM SHALL follow `.claude/rules/token-discipline.md` (lookup order, never list, stop and ask for a new colour, step, shadow or breakpoint) and run the audit before saying the work is done.
5. WHEN a read-only review is wanted THE SYSTEM SHALL offer the `design-token-auditor` agent, which runs the audit and reports findings with fixes and open decisions, and edits nothing.

Files: `.claude/skills/design-token-audit/` (SKILL.md, `audit.config.json`, `scripts/`, `references/`), `.claude/agents/design-token-auditor.md`, `.claude/rules/token-discipline.md` and `.cursor/rules/token-discipline.mdc`; `design-tokens.md` and its `.mdc` copy link to them.

Baseline recorded on 2026-12-15 with the script (whole app, nothing changed since the pixel work): errors 11 (all `file-length`: dropdown 495, sidebar 401, table 393 lines in the design-system sections, `motion/catalog.ts` 355, `ui/combobox/combobox.tsx` 382, and others), warnings 48 (33 `css-px` in motion CSS, 9 `token-misplaced` easing and duration tokens in `motion.css`, 6 `palette-near-duplicate` in neutral), info 201 (`arbitrary-unit`: rem, vh and % values). Zero raw colours, zero arbitrary pixel classes, zero undefined colour classes, zero missing tailwind-merge registrations. Those are pre-existing and are not part of this scope.

## Notes

Those files no longer exist. The old `sync-tokens.mjs` script is gone from the repo (its `saas-ds-port` skill folder is not present), so nothing writes `ds-tokens.css` or `ds-theme.css` any more.

## Reopened scope: 2026-12-17: site button states

1. WHEN the site primary button is hovered THE SYSTEM SHALL fill it with `primary-hover` (an alias of `primary-600`, `#7b4dff`; the drawn `#8350fc` is ΔE 1.4 away, so no second colour was added), and WHEN it has keyboard focus THE SYSTEM SHALL fill it with `primary-focus` (`#4a1fb8`, `primary-750`) with a white label and no stroke or ring.
2. WHEN any other site button has keyboard focus THE SYSTEM SHALL fill it with `neutral-1950` and a white label and no stroke or ring.
3. The Dark button is `site-glass` (white 14% over the surface, which reads `#333333` on `#111111`; hover adds white 10%), Light is `site-outline` and On light is `site-soft` (black 3% fill, black 7% on hover). No further colour was added for them: `#333333`, `#4a4a4a`, `#ebe9f1` and `#dddae3` all resolve to existing tokens or overlays within ΔE 3.
4. The one new palette step is `primary-750` (`#4a1fb8`), between `primary-700` and `primary-800`. The old `primary-750-a22` tint (`#503ca0`, used once by `shadow-glass`) became `primary-focus-a22` on the new colour, so the glass shadow is a touch more saturated.

## Reopened scope: 2026-12-17: button colours from `btn.svg`

The designers' button sheet (`btn.svg`: primary, glass, outline and light, each large and small, at rest, hover and focus) is the source of truth for the site button colours. Every colour in it was within ΔE 2 of an existing token, so the tokens took the sheet's values instead of adding second colours.

1. THE SYSTEM SHALL use `#111111` for the focus fill of glass, outline and light (`neutral-1950`, was `#141414`; its tint `neutral-1950-a66` follows) and `#0e0e0e` for the light button's text and fill (`neutral-2200`, was `#040404`; `neutral-2200-a35` follows; new tints `neutral-2200-a04` and `-a10` are the light button's rest and hover fills).
2. `neutral-1900` and `neutral-1950` swapped numbers (`#0d131e` is now 1900, `#111111` is 1950) so the family still runs light to dark. `neutral-2050` (`#0d0d0f`) merged into `neutral-2200` and `neutral-2100` (`#180226`) became `neutral-2250`. Every reference was updated.
3. `white-a06` became `white-a05` (`#ffffff0d`) and `black-a16` became `black-a14` (`#00000024`), the hover gradient stop and the outline fill. `black-a03` became `neutral-2200-a04`.
4. `neutral-1950` and `neutral-2200` stay about ΔE 0.7 apart on purpose: the sheet uses both (`#111111` focus fill, `#0e0e0e` text and fill). The audit lists them as a near-duplicate; merging them is a one-line change if the owner prefers.

## Reopened scope 2026-12-21 (card-relative spacing)

- New spacing tokens `--size-card-sm|md|lg` (3.72cqw, 4.33cqw, 5.19cqw) with aliases `--spacing-card-*` in `tokens/spacing.css`, for padding and gaps that scale with a card's own width (the card is a size container). Registered in `extendTailwindMerge`, and shown in the Tokens group through the existing size list. Used by the AI Opportunities cards (`p-card-md`, `inset-x-card-lg`, `mt-card-sm`). Two margins moved a few pixels to reach a step: the banner card's visual margin (3.19cqw to `card-sm`) and the SOAP card's (4.81cqw to `card-lg`).

## Reopened scope 2026-12-21 (inset glow)

- New shadow token `--inset-shadow-glow` in `tokens/shadow.css` (`inset 0 0 22px 2px` in the colour of `--glow` at 55%), used as `inset-shadow-glow` with `[--glow:var(--color-primary-light)]` or `var(--color-success-350)` for the lit tiles of the Supply Chain order flow. It shows in the Tokens group through the existing `--inset-shadow-` handling.

## Reopened scope 2026-12-23 (Edtech hero)

- New blur step `--blur-22` (22px) in `tokens/blur.css` and new radius step `--radius-30` (30px) in `tokens/radius.css`, used as `backdrop-blur-22` and `rounded-30` by the Edtech hero. Both show in the Tokens group because those pages read the token files. The hero's 15px border uses the numeric scale (`border-15`) and its colour stays `black-a14` (the design has 16%; `black-a16` was merged into `black-a14` earlier).

## Reopened scope 2026-12-23 (marketing dark mode)

- The marketing site follows the theme. Sections that are dark in light mode stay dark in dark mode; sections that are light (logo wall, hero summaries, testimonials, FAQ, case-study overviews, legal pages) switch to dark surfaces with light text, written as `dark:` variants next to the light classes so light mode does not change.
- "White on a fixed dark surface" is now `text-white` (was `text-fg-inverse`, which turns dark in the dark theme and is only for the app UI such as tooltips and toasts).
- `tokens/theme-colors.css` maps its roles with `@theme static inline`, so a utility reads `var(--fg-...)` at the element instead of a value resolved once on `:root`. `base.css` autofill rules read `--fg-default`, `--bg-raised`, `--fg-muted` and `--bg-muted` directly.
- `scripts/screenshot-pages.mjs` takes `--theme light|dark` for the dark-mode audit.
- The theme preference defaults to `system` (the OS setting) instead of `light`, and `app/shared/lib/theme.ts` also follows the `storage` event so a theme change in one tab updates the others.
- The navbar keeps its light bar over a marked section only while that section stays a bright picture (`data-nav-tone-stays-light`, used by the case-study heroes); every other marked section turns dark in the dark theme, so the bar switches to its light-on-dark look there.
- Dark surfaces use `neutral-2200` (off-black) for page sections and `neutral-1850`/`neutral-1600` for raised cards; text is `white` for headings and `neutral-300` for secondary copy; logo images use `dark:brightness-0 dark:invert`; bright photos and heroes stay as designed, with the healthtech and AI capabilities backdrops dimmed.
- Logo images use `dark:invert dark:hue-rotate-180` (dark marks turn light, colours keep their hue). Cards whose artwork is light behind white copy get a dark scrim in the dark theme (`CardScrim` in `GlassCard.tsx`, and a gradient layer in `EdtechSolutionCard`).
- A small sun/moon button at the right of the marketing navbar (`SiteThemeToggle`) switches between light and dark on every page and stores the choice as the `light`/`dark` preference. `useResolvedTheme()` in `app/shared/lib/theme.ts` gives components the theme in use. The case-study overview headline reads it to pick its fill colours (white and grey steps in dark), and the hero video and picture frames carry `data-nav-tone-stays-light` so the navbar keeps its dark-text bar over them.

## Reopened scope 2026-12-24 (breakpoint)

- New breakpoint `1684` in `tokens/breakpoint.css`: five 308px cards with 24px gaps need a 1636px container, and no existing step sat between 1440 and 1920. The "Measurable Outcomes" section (About page) shows its five cards side by side from 1684px up and runs the marquee below that.

### Reopened scope: client deep tones (2026-12-28)

Twelve `brand-<client>-deep` colours were added to `tokens/palette.css` under the client brands (the dark end of each case study cover). They set `--case-tint` on the case cards, which colours the phone backdrop and shade. Approved by the user; none reuses an existing step.

### Reopened scope: EdTech card washes (2026-12-31)

A new `haze` family (pale blue-greys) was added to `tokens/palette.css` for the designer's light-mode card gradients on phones and tablets: `haze-50` (`#d9ddeb`), `haze-100` (`#b8d4e2`), `haze-150` (`#c3d0d7`), `haze-200` (`#a3bbc7`) and `haze-250` (`#6a98af`). The nearest existing steps were 5 to 14 ΔE away, and no free numbered slot in `info` fits (its in-between numbers already carry opacity tints, and a tint must share its base colour). Approved by the user ("add"); the family name and placement are a recommendation for them to confirm.
