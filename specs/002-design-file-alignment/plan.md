---
review: draft
---

# Plan: Design file alignment

> This is the analysis plan from `design-file-analysis/PLAN.md`, with the owner's decisions applied (see spec.md Clarifications): design file wins, layout values in, new components out. Section 3 below is superseded by the Clarifications; kept for traceability.

## Release Gate

| Gate                                                | Status  | Evidence | Date |
| --------------------------------------------------- | ------- | -------- | ---- |
| All Acceptance Criteria met                         | pending |          |      |
| No regression; every Must Not Change item unchanged | pending |          |      |
| Behaviour audit (exports/props/hooks vs main) clean | pending |          |      |
| Deep visual pass, light + dark                      | pending |          |      |
| No secrets, keys, or credentials in the diff        | pending |          |      |
| (UI) Accessibility: contrast and focus rings kept   | pending |          |      |

## Delivery Log

Written for: the owner of the SaaS Temp design system and the engineers who will implement it.
Date: 2026-11-27. Status: proposal, nothing implemented.

Source evidence (all in `design-file-analysis/reports/`): `foundation-diff.md` [FD], `components-actions-forms.md` [AF], `components-display-overlays.md` [DO], `components-nav-layout-data.md` [NL], `components-to-add.md` [TA]. Section numbers below point into them. Raw measurements are in `raw/`; the renderer is `scripts/render-boards.mjs`.

---

## 1. What the design file is, and what the analysis found

- **Link:** `https://claude.ai/artifact/VL3H3chMmMHShda3azb8yV?sk=0ubrvjtciQdxRZJTiTopuw` is enough. All 471 published files are readable with the Artifact tool, so no downloaded folder is needed. A downloaded folder would only help for screenshots of the live canvas, which the local renderer already produces.
- **It is a screen design file, not a component library.** 414 artboards on 6 pages (Attorney role 129, Super Admin 120, Providers portal 116, Archive 36, Auth flows 8, Mobile app 5).
- **How a screen is styled:** the file's installed copy of the design system (`ds/sina`, older than our 0.33) + `revamp.css` (designers' overrides, hex literals, `!important`) + `flows.css` / `treatment.css` / `review.css` / `mobile.css`. The true design intent is that cascade, which the agents measured by rendering the boards.
- **Our design system 0.33 is ahead of the file's installed copy** (radius scale, dialog band, stat-tile glow) but **behind the designers' final `revamp.css`** in many values.
- **Web tokens are byte-identical to DS 0.33** [FD §0]. So every gap is design file vs DS. Fixing a token means changing the DS bundle `:root` first and re-running `sync-tokens.mjs`.
- **The web already matches the design in several places** [NL §0, §1]: white current-page sidebar pill, 8px panel inset, 24 radius, page gradient, calendar theme, card and table-card radius per DS. Do not "fix" these.
- **Size of the gap:** about 80 design-only differences in forms/actions [AF §1], about 80 in display/overlays [DO], about 120 in navigation/layout/data [NL], 8 token deltas + 13 radius deltas + 97 off-scale type combos + 374 colour literals + 45 missing icons [FD], and 19 components worth adding [TA §8].

## 2. Ground rules (apply to every phase)

1. **Design only. Functionality must not change.** Same rule as the earlier revamp (`.claude/skills/saas-ds-port/SKILL.md`, "Rule zero"): keep every prop, default, export, file, hook, keyboard and focus behaviour. Add optional props only. If the design and existing behaviour conflict, behaviour wins and the gap is reported.
2. **Tokens only.** No new hex or px literals in components. A value with no token gets a token (named, with a light and a dark value) before it is used.
3. **Order of change:** DS bundle first (the design team's source), then `sync-tokens.mjs` / `sync-icons.mjs` regenerate `ds-tokens.css`, `ds-theme.css`, `glyphs.tsx`. Component class maps (`app/shared/ui/*/constants.ts`) then use the token. Never hand-edit generated files.
4. **Do not adopt** (decided by the analysis, see section 9): disabled buttons drawn as enabled, removed focus rings, dead shadow rules, `revamp.css` rules that are overridden later.
5. **Layout-changing values go last and behind a decision** (page padding, table row height, header sizes), because they reflow every screen.
6. **Conventions:** this repo's rules (`.claude/rules/*`), Tailwind translation guide, files at most 300 lines, named exports, conventional commits, a spec under `specs/` (Full tier) before code (spec-driven-development rule).

## 3. Decisions needed before Phase 1

| #   | Decision                                                                                                                                                                            | Why it matters                                                         | Recommendation                                                                                              |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| D1  | Who wins where the design file's `revamp.css` and DS 0.33 disagree (button radius, popup radius 14 vs 16, row radius 10 vs 12, xs 6 vs 4, per-type dialog band vs one purple band)? | Decides about half the radius and surface items [AF §17, DO §20]       | Design file wins, because it is the product design. Record each choice in the DS Changelog.                 |
| D2  | Dark mode: the design has none. Invent dark values for every new/changed token, or ship light-only changes?                                                                         | Web and DS have dark mode; a light-only token would break dark [FD §4] | Invent dark values from the existing charcoal/violet ramps; have the designer approve them.                 |
| D3  | Adopt layout-changing values: page padding 24 (now 20), table row 52-57 (now 48), th 13px, sidebar top padding 20, stat 36/500?                                                     | Every page reflows [FD §9 P3]                                          | Adopt, in one dedicated phase (Phase 4), after visual restyles are done.                                    |
| D4  | Type scale: add 13px label/body styles (3,790 text elements) and 11px badge text, or snap to 12/14?                                                                                 | 25% of text matches no DS style [FD §1.7]                              | Add `label-13` / `body-13` and `badge 11` as DS styles (additive).                                          |
| D5  | Avatars: rounded squares (10px) with an 8-colour pastel palette chosen by row index, vs the DS single neutral colour                                                                | Most visible change (326 boards) [DO §7]                               | Adopt rounded squares; adopt the palette only if design confirms. Colour choice stays a pure prop (`tone`). |
| D6  | Toast: dark inverse toast (400px, radius 16) replaces the light toast?                                                                                                              | Most visible single component [DO §4]                                  | Adopt, as the default toast look; keep the `toast()` API unchanged.                                         |
| D7  | Primary-button hover: lift -1px + large purple shadow on every primary button; pressed `#6D28D9`                                                                                    | New token needed (`#6D28D9` has no token) [AF §4]                      | Adopt hover/pressed with a new token `bg-primary-pressed-deep` or re-point `bg-primary-pressed`.            |
| D8  | Accessibility conflicts: grey `#8A8A94` for inactive tabs/placeholders fails AA; DS reserves `fg-muted` for disabled only                                                           | [FD §9 P1-3]                                                           | Keep AA: use `fg-secondary`-family; add `fg-placeholder` only if it passes 4.5:1.                           |
| D9  | Which components to add (section 7) and in what order                                                                                                                               | Each adds code and tests                                               | Start with P1: icon tile, status dots, entity header; command palette only with its behaviour spec.         |
| D10 | Body-region list (22 / 29 / 46 regions in three builds) and the chosen dashboard/import variants (Open decision 65)                                                                 | Blocks body picker and parts of dashboard [TA §10]                     | Product owner confirms before any work on those.                                                            |

## 4. Phase 0: reference and process (1 to 2 days)

Goal: be able to prove each later change against the design, as the earlier revamp did with `ds-compare.mjs`.

1. Create the spec `specs/002-design-file-alignment/` (Full): spec.md (acceptance criteria per phase), plan.md (this plan), tasks.md.
2. **Update the DS bundle in the SaaS Temp Design System source** (the design team's artifact; the local export is `~/Downloads/SaaS Temp Design System`). Decide whether the web repo carries a checked-in copy of the DS bundle for `sync-tokens.mjs` (today it reads `../SaaS Temp Design System/components/bundle.css`). Put the DS export path in the skill's SKILL.md so any session can regenerate.
3. **Design-file reference cases:** extend `.claude/skills/saas-ds-port/scripts/ds-compare.mjs` so a case can use the design-file CSS stack as reference (`ds/sina/tokens.css` + `bundle.css` + `revamp.css` + `flows.css` from the downloaded project) with markup copied from a real board. One case file per component, e.g. `cases/DF-Button.html`. States are driven as before (hover, focus-visible, pressed); disabled and error are separate cases.
4. Keep a **do-not-adopt list** next to the cases (section 9) so the harness never "fixes" a deliberate keep.
5. Re-download the design file whenever it changes (it is edited live; a new version appeared during this analysis). Record the artifact version used in the spec.

## 5. Phase 1: foundations (3 to 5 days)

All visual-only except where noted. DS bundle change, then regenerate the web layer, then adjust class maps.

**1a. Token value changes** [FD §9 P1]

| Change                                                                                                                                                                                                                      | Files                                                                                                          | Notes                                                |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `--fg-secondary` `#636366` to `#55555E`                                                                                                                                                                                     | DS bundle `:root`, then `ds-tokens.css`                                                                        | 81 consumers; contrast improves; check dark pairing  |
| Add `--fg-tertiary #6B6B76` (3,535 text elements: table th, sidebar label, captions, helper text)                                                                                                                           | DS bundle, `ds-theme.css` (`--color-fg-tertiary`); then re-point th, sidebar-label, field-hint, cell-secondary | needs a dark value (D2)                              |
| Placeholder/inactive grey `#8A8A94`                                                                                                                                                                                         | decision D8                                                                                                    | do not use `fg-muted` for readable text              |
| `--bg-primary-subtle` vs neutral lilac `#ECEBF5`                                                                                                                                                                            | add `--bg-neutral-subtle`                                                                                      | neutral badges (269 elements), tree leaf, icon tiles |
| Snap hexes to existing tokens in components (about 100 literals): `#17171A` to `fg-default`, `#EDE9FE` to `bg-primary-subtle`, `#F6F5FA` to `bg-primary-faint`, success/warning/danger families to `fg-*` and `bg-*-subtle` | component `constants.ts`                                                                                       | no token work                                        |
| `--bg-canvas` `#F4F4F6`                                                                                                                                                                                                     | optional                                                                                                       | only visible under translucent items                 |

**1b. New tokens (additive)** [FD §9 P2]: `--radius-row 10`, `--radius-tag 6` (or reuse `radius-xs` after D1), `--fill-icon-brand rgba(139,92,246,.18)`, `--border-{success,warning,danger}-subtle`, `--bg-{warning,danger}-faint`, `--bg-primary-pressed-deep #6D28D9` (D7), `--state-primary-hover` / `--state-primary-pressed` (see note), avatar tone set (D5), optional `--space-6/10/14`, optional `label-13` / `body-13` styles (D4).
Note: the DS 0.33 Changelog lists `--state-primary-hover/pressed`, but they are missing from `bundle.css` and the web, so the dropzone hover overlay is inert/grey [AF §1, §15]. Adding them (violet at 6% and 14%, dark variants) fixes a DS bug and matches the design.

**1c. Icons** [FD §5]: add the 30 missing Lucide glyphs to the DS sprite (phone, user-plus, activity, clipboard-list, receipt, user-check, stethoscope, send, calendar-plus, shield-check, qr-code, calendar-x, paperclip, circle-x, star, zoom-in/out, share-2, home, sparkles, calendar-check, flask-conical, package, repeat, heart, smile, flame, message-square, smartphone, truck); regenerate with `sync-icons.mjs`. 3 custom `st-*` icons: decide. Dual-tone nav icons use `--fill-icon-brand` (Phase 2, sidebar).

**1d. Assets** [FD §8]: logo is identical. Auth video, `auth-bg-2.jpg`, avatar photos and font files are missing from the export: ask the designer for them before the auth work.

Gate for Phase 1: `npm run typecheck`, `lint`, `prettier --check`, mocked e2e, the DS-vs-web `ds-compare` run still at its current pass counts, and a visual check of the design-system page in light and dark.

## 6. Phase 2: component restyles (design-only), in order

Each item names the report section with the property-level table. Do them in waves; each wave ends with the gate above plus the new design-file reference cases for the touched components. Component files: `app/shared/ui/<component>/constants.ts` (class maps) unless stated.

### Wave A: small, safe, high visibility

1. **Dialog** [DO §1]: radius 20 to 24; add size `xl` (880px); decide band (D1: one purple band for all types vs per-type); info icon colour follows `--fg-primary`. Behaviour untouched. Files: `dialog/constants.ts`.
2. **Status tag and badge tones** [DO §6]: `rv-tag` / `v2-tag` family is a 22px, radius-6 soft tag in 6 tones (not our 24px pill). Map to `tag-status` with tokens from 1b; neutral tone uses `--bg-neutral-subtle`. Files: `tag/constants.ts`, `badge/constants.ts`.
3. **Checkbox / switch / radio / choice rows** [AF §10]: checkbox radius 6 (D1), checked fill purple, switch dimensions; 6 plus 4 diffs. Files: `checkbox`, `switch`, `radio`, `choice-card`.
4. **Toast** [DO §4], D6: dark inverse (`#17171A`), 400px, radius 16, no border or shadow, 32px tinted icon tile. Keep the sonner config and the public API; do not change timers, actions or dismissal. Files: `toast/constants.ts`.

### Wave B: buttons and fields

5. **Button** [AF §4]: primary hover (-1px lift + `0 8px 20px` purple shadow) and pressed colour (D7); secondary/ghost/icon press scale (.97/.96) and purple-tinted hover `rgba(76,29,149,.06)`; page-header lift stays. **Do not** adopt the design's enabled-looking disabled state or the removed focus rings. The press scale is decorative but touches every button; add it as a class, not logic. Files: `button/constants.ts`, `button/button-parts.tsx` (no logic).
6. **IconButton** [AF §5], **Field wrapper** [AF §6] (label/hint/error colours with the new tokens, `#D6453D` vs `#C0453A` invalid border: decide), **Input / Textarea / Search** [AF §7], **FilterChip / count / chip-x** [AF §12], **Segmented** [AF §13], **OTP** [AF §14], **FileUpload / dropzone** [AF §15] (needs `--state-primary-hover/pressed`).
7. **Custom dropdown / multi-select / popover filter** [AF §8, §9] together with menus (Wave C), because they share the pop-up surface decision.

### Wave C: menus, popovers, sheet

8. **One shared pop-up surface** [DO §11, §12, AF §8]: design is opaque white, radius 14, padding 6, rows 40px with radius 10, black text with 20px violet icons, danger `#B4342C`. Ours is frosted, radius 16, padding 4, rows radius 12, grey text. Change `popupSurfaceClass` and item classes once (`dropdown-menu`, `popover`, `dropdown`, `multi-select`, `combobox`, `command`, `hover-card`). Decide D1 first. Keep Radix behaviour.
9. **Sheet / side panel / detail drawer** [DO §2]: popup shadow, widths 520/800/1120 as sizes; the non-modal transparent scrim and detached close rail are BEHAVIOUR-adjacent: list as optional (section 7 C8).

### Wave D: display

10. **Avatar** [DO §7], D5: rectangular radius 10 (`--radius-row`), weight 600, optional pastel palette via the existing `tone` prop; keep circle for the sidebar user and patient header. Files: `avatar/constants.ts` (`rectangularRadiusClass`, default shape stays a prop default: do not change the default; callers opt in, or change the default only if design requires it and every caller is checked).
11. **Card, stat tile, summary card, empty state, stepper wizard variant** [DO §8, §9, §16, §13]: stat value 36/500 (layout, Phase 4), card hover tint, empty-state dashed card with 180px illustration, stepper without connectors for the import wizard.
12. **Progress** [DO §14]: radius 6; gradient + shine while importing; violet at 100% (no success tone in the design: keep our tone).

### Wave E: navigation and data

13. **Sidebar** [NL §3]: hover tint token (`rgba(76,29,149,.035)` vs `--state-nav-hover`), dual-tone icons at rest (`--fill-icon-brand`), solid violet count badge, nav item inset/width, logo mark. Search row, notification dot, Help item and user block position: layout/behaviour, listed in section 7 (not part of the restyle). Keep the collapsible/mobile behaviour. Files: `sidebar/sidebar-menu.tsx` classes, `sidebar-shell.tsx`.
14. **Tabs and tab row** [NL §5]: selected `--fg-accent`, unselected grey (D8), no hover wash, press scale .96, count badge 11px translucent fill. Pill tabs are unused in the design: keep ours.
15. **Table and pagination** [NL §7, §8]: card radius 14, header 13px (Phase 4), selected row `#F6F5FA` (to `bg-primary-faint`), sort affordance, hover tint, bordered current page, icon-only prev/next. The per-page select is new behaviour (excluded).
16. **Page header, TableScreen composition, dashboard cards, calendar theme** [NL §4, §11, §18, §15]: colours and spacing; today-marker colour and event tint on FullCalendar.

### Wave F: screen-level compositions (feature code, not shared/ui)

17. **Auth layout** [NL §12]: framed split panel; hero stat carousel/video are behaviour/assets (excluded until assets arrive).
18. **Settings layout** [NL §13]: vertical 260px nav replaces tabs: MARKUP change, so confirm with the owner; implement in `features/settings` only.
19. **Detail split/drawer, records grid, notifications list** [NL §10, §16, §17]: only after the matching components in section 7 exist.

## 7. Phase 3: components to add [TA §8]

Add generic, reused primitives to `app/shared/ui` with a section in the design-system page. Each needs its own spec task, a case file, and tests. Ranked as in the analysis; items flagged "behaviour" are not design-only and need their own acceptance criteria.

| Rank     | Component                                                                                                                | Priority | Effort      | Behaviour to build                                 | Note                                                                               |
| -------- | ------------------------------------------------------------------------------------------------------------------------ | -------- | ----------- | -------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 1        | Icon tile (unify panel/stat/empty/file icon holders, 242 boards)                                                         | P1       | S           | none                                               | tones decision                                                                     |
| 2        | Status dots strip (62 boards)                                                                                            | P1       | S           | text alternative (a11y)                            |                                                                                    |
| 3        | Command palette (210 boards)                                                                                             | P1       | M DS, L web | Cmd/Ctrl+K, focus trap, listbox ARIA, search API   | base: `shared/ui/command` (cmdk); needs a product decision (the mock has no logic) |
| 4        | Entity header (page-header variant)                                                                                      | P2       | S           | none                                               | meta line under title conflicts with the DS "no secondary line" rule: D1           |
| 5        | Step dots (Stepper `dots`)                                                                                               | P2       | S           | none                                               |                                                                                    |
| 6        | Date tile                                                                                                                | P2       | S           | none                                               |                                                                                    |
| 7        | Document row / file tile (record)                                                                                        | P2       | S           | download link                                      |                                                                                    |
| 8        | Sheet detached close rail                                                                                                | P2       | S           | none                                               |                                                                                    |
| 9        | Sub-navigation / vertical tabs                                                                                           | P2       | S           | route links                                        | tied to the settings layout decision                                               |
| 10       | Empty-state illustration set (2 SVGs)                                                                                    | P2       | S           | reduced motion                                     | Open decision 63                                                                   |
| 11       | Timeline                                                                                                                 | P2       | M           | `ol`, `aria-current`                               |                                                                                    |
| 12       | Rich tree rows                                                                                                           | P2       | M           | exists in Tree                                     | DS Tree was dropped from the web: confirm re-adding                                |
| 13       | Heatmap grid, week strip, legend                                                                                         | P2       | M           | hover/select, per-cell text                        | needs warning fill token (Open decision 1/41)                                      |
| 14       | Body-region picker                                                                                                       | P2       | L           | SVG toggles, Front/Back, chips sync, value mapping | blocked on D10 and SVG assets                                                      |
| 15 to 19 | Feed row, frozen table columns, password rules list (promote `PasswordRequirements`), choice tile grid, auth media video | P3       | S           | per item                                           |                                                                                    |

Not added (why) [TA §9]: journey steps, milestones, pipeline kanban, notification matrix (0 or Archive-only boards); stat cards and status tags (DS covers; style diffs only); calendar views, viewers, review panels, import flow (feature compositions); phone frame, mascot, mobile cards (separate mobile app); confetti, sounds, fake validation (mock plumbing); layout helpers (`.stack`, `.row`: Open decision 3); decorative animations.

## 8. Phase 4: layout-changing values (after D3)

Applied together, in their own PR, with before/after screenshots of the main screens:

- `.page` padding 20 to 24 (`page-layout.tsx`).
- Table row 48 to 56 for two-line rows, td padding `8 12 8 20`; th 12 to 13px.
- Sidebar top padding 12 to 20.
- Badge text 12 to 11px; off-scale icon sizes 14/18 to 16/20.
- Stat value 700/32 to 500/36 with -0.02em tracking; page title tracking -0.01em; auth h1 28.
  Check at 640px and 1024px breakpoints and the mobile sidebar sheet.

## 9. Do not adopt / excluded from the design-only plan

- **Disabled controls drawn as enabled** [AF §16-6]: the design has no disabled look; keep DS disabled.
- **Removed focus rings** on secondary/filter buttons [AF §16-7]: keyboard accessibility.
- **Dead rules** (`revamp.css` lines 26 and 29 shadows; rules overridden at lines 76-86) [NL header]; pill tabs.
- **BEHAVIOUR** [NL §20, AF §16, DO]: search width grow on focus, filter label ":" when selected, per-page select, hover-expand rail and pin removal, notification live dot, command-palette search logic, detail drawer open/close and scrim, auth carousel/video/entrance animation, settings Cancel-only-when-dirty, records tag/share/upload, notification mark-read, confetti and success check, sound, press/bounce animations if implemented in JS (CSS-only is fine).
- **MARKUP changes to confirm** (not design-only): settings vertical nav, split/drawer grid, auth hero.
- **Stale spec text:** the FL-C01 Popover board's text no longer matches what it renders [AF header]; use measured values.
- **Stale boards:** `AT-01`, `SA-L01b`, `SA-L01c` embed an old revamp copy with a black primary button; ignore them.

## 10. Verification and rollout

- **Per change:** typecheck, lint, prettier, mocked Playwright e2e (the 2 known environment-dependent failures aside), the design-system page in light and dark.
- **Visual proof:** `ds-compare.mjs` with the design-file reference cases (Phase 0) at 0 differing pixels per state for components that now have a design reference; where the web keeps existing behaviour that conflicts, record it as a known gap (as the earlier revamp did).
- **Regression guard:** run `behaviour-audit` style checks (exports, props, hooks per folder versus `main`) before each merge so no prop or export is lost.
- **PR slicing:** Phase 0 + 1 (DS bundle, tokens, icons) as one PR; one PR per wave in Phase 2; one PR per new component in Phase 3; Phase 4 alone. Commit style `type(scope): message`, no AI trailer.
- **Rollback:** every phase is token/class-only, so reverting a PR restores the previous look.

## 11. Effort (rough)

Phase 0: 1-2 days. Phase 1: 3-5 days. Phase 2: about 10-15 days (waves A-C about 6 days, D-E about 6, F deferred). Phase 3: P1 items about 3-5 days plus the command palette separately; P2 about 10 days; body picker blocked. Phase 4: 2-3 days plus review. The largest uncertainty is D1 to D3 and the dark values.

## 12. Not determined (carry into the spec as open questions)

Web sidebar icon pixel size; single-line table row height; overlay scrim opacity and drawer shadow; auth video, poster and avatar photos (missing from the export); dark values for every new token; the OTP digit font size; one-off segmented variants (`fl-seg`, `dw-seg`, `hx-seg`); which small-button radius is authoritative (12 in design, 8 in DS 0.30); whether the "(optional)" label offset and the circular secondary icon button are intended; hover/pressed states of static pills and cards (not drawn).
