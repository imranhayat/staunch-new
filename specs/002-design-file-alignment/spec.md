---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: imran
branch: feature/design-file-alignment
---

# Design file alignment

## Clarifications

### Session 2026-11-27

- Q1: Who wins when the design file and the DS 0.33 disagree? → A: **the design file is correct and the design system is not** (owner). Every disagreement is resolved in favour of the design file's computed values.
- Q2: Dark mode (the design has none)? → A: dark values are invented from the existing charcoal/violet ramps (owner delegated: design file is correct; no dark spec exists). They need designer sign-off before release.
- Q3: Layout-changing values (page padding 24, table rows 52 to 57, th 13px, sidebar top padding 20, stat 36/500)? → A: **in scope** (Phase 4, kept in its own commit-sized change so it can be reverted alone).
- Q4: New components (Phase 3, 19 candidates)? → A: **out of scope** for this spec (owner did not include them).
- Q5: Verification? → A: the dev server on :5173 may be started and driven with headless Playwright for this work.
- Defaults taken from the plan's recommendations where the owner did not answer: add 13px/11px type styles; avatars become rounded squares (palette tones are optional props, no automatic row-index logic); toast becomes the dark inverse look (API unchanged); primary hover lift + deeper pressed purple; keep AA contrast (never use `fg-muted` for readable text).

## Context

`design-file-analysis/` (kept outside the repo; copies of the five reports are in `analysis/` here) compares the shared design file (414 screens, 6 pages) with DS 0.33 and with `app/shared/ui`. The web tokens equal DS 0.33; the design file's final `revamp.css` differs in about 280 measured values. This spec brings the web components in line with the design file. It is **design only**.

## Source of truth

The design file `https://claude.ai/artifact/VL3H3chMmMHShda3azb8yV` as rendered (computed styles), not the DS bundle and not the file's installed DS copy. Use the measured values in `analysis/*.md`.

## Acceptance Criteria

1. WHEN the app loads in light or dark THE SYSTEM SHALL expose the new and changed tokens of `app/shared/styles/ds-design-file.css` with a light and a dark value each, and no component SHALL use a hardcoded colour, radius, shadow or font size for them.
2. WHEN a component listed in plan waves A to F is rendered THE SYSTEM SHALL match the design file's measured values (colour, radius, spacing, type, shadow) for rest, hover, focus-visible, pressed and selected states, in light and dark, except the items listed under "Do not adopt".
3. WHEN any existing component is used by a caller THE SYSTEM SHALL behave exactly as on `main`: every prop, default, export, file, hook and keyboard/focus behaviour is unchanged (new props are optional).
4. WHEN an icon from the design file is needed THE SYSTEM SHALL provide it as a local icon component (30 added).
5. WHEN the layout values of Phase 4 are applied THE SYSTEM SHALL keep every screen usable at 640px and 1024px breakpoints with no horizontal overflow.
6. IF the design file draws a disabled control as enabled, or removes a focus ring, THEN THE SYSTEM SHALL keep the existing disabled look and focus ring.
7. WHEN `npm run typecheck`, `npm run lint`, `npx prettier --check` and the mocked Playwright specs run THE SYSTEM SHALL pass as on `main` (the Google sign-in spec is environment-dependent).

## Must Not Change

- Public props, defaults, exports, files, hooks and behaviour of existing components; routes, GraphQL, auth, session; the `data-theme` mechanism; the collapsible/mobile sidebar behaviour.

## Do not adopt

Disabled controls drawn as enabled; removed focus rings on secondary/filter buttons; dead `revamp.css` rules; pill tabs (unused in design); every BEHAVIOUR item in `analysis/*` (search width grow, per-page select, notification dot, command-palette search, detail drawer open/close, carousel/video, confetti, sound, settings Cancel-only-when-dirty); stale boards AT-01, SA-L01b, SA-L01c.

## Out of Scope

New components (Phase 3); body-region picker; mobile app screens; marketing hero (auth carousel/video until assets exist); editing the DS bundle itself (it needs the same update from the design team; this spec adds `ds-design-file.css` as an overlay).

## Done When

- [ ] Every AC met; plan release gates `passed` or `waived`
- [ ] Per-wave verification report in `plan.md` Delivery Log (reference vs web, light and dark)
- [ ] `npm run typecheck`, `lint`, `prettier --check`, mocked e2e green
- [ ] `status: human-review`; only the approver sets `done`
