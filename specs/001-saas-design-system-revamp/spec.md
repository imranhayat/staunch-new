---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: imran
branch: feature/case-watch-design-system-revamp
---

# SaaS Temp Design System revamp

## Clarifications

### Session 2026-11-23

- Q1: "Follow the conventions of saas-api" → A: saas-api is a Rails GraphQL API with no frontend conventions; follow the saas-setup rules in `.claude/rules/`.
- Q2: Icons (DS draws Lucide 24 grid / 1.5 stroke; web rule is Phosphor only) → A: port the DS's 50 sprite symbols into local typed React icon components in `app/shared/ui/icons`; no new npm package. The `phosphor-icons` rule is updated to match.
- Q3: Scope → A: build every DS component the web lacks, rebuild every existing one to match the DS exactly, and restyle web-only components (accordion, carousel, chart, slider, sortable, resizable, command, hover-card, drawer…) on the new tokens. Prop APIs stay; nothing is deleted. The green brand palette is replaced app-wide.
- Q4: Verification → A: the user's running dev server (`localhost:5173`) and headless Playwright may be used for visual diffing; scratchpad scripts only, no server restart.
- Q5: Styling approach → A: translate DS CSS to Tailwind utilities in each component's `constants.ts` (current web style). What Tailwind cannot express (`@property`, keyframes, spinning glow, page gradient) lives in `app/shared/styles/ds-motion.css`.

## Context

`SaaS Temp Design System/` (HTML + CSS, `components/bundle.css` 0.33.0) is the target look. `app/shared/ui` implements an older design system (teal brand, pill buttons, Phosphor icons, resting shadows). The app must look exactly like the DS in light and dark, in every interaction state.

## Source of truth

`SaaS Temp Design System/components/bundle.css` plus the component READMEs. NOT the `preview.html` files (44 of 45 embed a stale indigo copy of the CSS) and NOT `tokens.css`/`tokens.json` (stale; `fg-default` etc. are misaligned). Where bundle.css and a README disagree, bundle.css wins and the disagreement is logged in `plan.md` Open Questions.

## Acceptance Criteria

1. WHEN the app loads in light or dark theme THE SYSTEM SHALL expose every DS token (`--fg-*`, `--bg-*`, `--border-*`, `--state-*`, `--space-*`, `--radius-*`, `--shadow-*`, type, motion, size, z) with the DS values, and no component SHALL use a hardcoded colour, size, radius, shadow or duration.
2. WHEN a DS component is rendered in the web's design-system page from the DS README markup THE SYSTEM SHALL produce a screenshot that matches the DS reference render with 0 differing pixels, per state (rest, hover, focus-visible, pressed, disabled, plus error/busy/selected/open where the DS defines them), in light and dark.
3. WHEN a component has a computed-style difference from the reference for a verified element THE SYSTEM SHALL list it as a failure and the component SHALL NOT be marked done.
4. WHEN an icon is rendered THE SYSTEM SHALL draw it from the local icon components ported from `icons.svg` (24 grid, 20px, 1.5 stroke) and no Phosphor import SHALL remain in `app/shared/ui`.
5. WHEN a DS component is missing from `app/shared/ui` THE SYSTEM SHALL provide it as `app/shared/ui/<kebab-name>/` with typed props, `data-slot`, named exports and a design-system page section.
6. WHEN a web-only component is restyled THE SYSTEM SHALL keep its public props and behaviour and use only DS tokens.
7. IF the user has `prefers-reduced-motion: reduce` THEN THE SYSTEM SHALL stop DS animations (error shake, glow, breathing, slides).
8. WHEN `npm run typecheck`, `npm run lint` and `npm run e2e` (mocked specs) run THE SYSTEM SHALL pass as before.

## Must Not Change

- Public props, exports and behaviour of existing `app/shared/ui` components (callers keep compiling).
- Routes, GraphQL operations, auth and session flows.
- The theme mechanism (`data-theme` on `<html>`, `app/shared/lib/theme.ts`).

## Out of Scope

- Marketing site, mobile app, Figma file updates.
- New product screens or copy ("put nothing on a screen the SOW has not stated", DS README).
- Changing the DS itself. Problems found in the DS are logged in `plan.md`, not fixed.

## Done When

- [ ] Every AC above met; `plan.md` Release Gates `passed` or `waived`
- [ ] `docs`-style report from the verifier agent: 0 failing components (light and dark)
- [ ] `npm run typecheck`, `npm run lint`, `npm run format`, mocked e2e green
- [ ] `status: human-review` set; only the approver sets `done`

## Reopened scope (2026-11-25): parity audit against the updated artifact

User manual testing (`notes.md`) found 23 gaps. A side-by-side audit is recorded in `audit-2026-11-25.md`. Remaining work: close every P0/P1 item there; mount unmounted sections; add static state matrices (hover/pressed/focus) per component; re-run light, dark and 390px comparison.
