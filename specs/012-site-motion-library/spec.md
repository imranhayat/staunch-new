---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD
branch: main
---

# Site motion library (named animations)

## Context

`Staunchglobal/design-studio` (Next.js) has a set of hand-tuned animations: rolling-text buttons, letter-roll links, scroll-filled headlines, blur-in headings, marquees, a rotating ticker, scale-in slideshows, a hover fan carousel, sticky stacked cards, pinned horizontal scroll, a 3D scroll stage, Lenis smooth scroll, a dual-ring cursor and two WebGL backgrounds. We want them here as reusable, **named** pieces so a request like "add `roll-button` to the hero CTA" or "use `marquee` for the logo row" is one step.

## Decisions

- Home: `app/shared/motion/` (shared layer; no feature imports). It sits beside the existing `app/shared/ui/motion` (Reveal, Stagger, CountUp...) and reuses its `useReducedMotion`.
- Every animation has a catalog name (`MOTION_CATALOG` in `app/shared/motion/catalog.ts`, mirrored in `app/shared/motion/README.md`) and a demo in `/design-system` under "Motion library".
- `motion/react` only. No CSS `@keyframes` (Marquee and CircleTicker are driven by `motion`). Hover micro-transitions may stay Tailwind `transition-*`.
- No raw hex in components: colours come from props or `currentColor` and site tokens; shader colours are props (strings).
- Reduced motion: every piece renders its static end state (no loops, no scroll linking, no cursor, no smooth scroll).
- Off-screen pause: loops and WebGL stop when out of view or the tab is hidden.
- New dependency (approved by request): `lenis` (smooth scroll). Not mounted globally; opt in per request.
- Not ported: the hero "Folds" background, because it needs the vendored Unicorn Studio script and a remote project (third-party runtime). `gradient-lava` is the native WebGL replacement.

## Acceptance criteria

1. WHEN a developer imports a catalog name's component from `@/shared/motion` THE SYSTEM SHALL render the animation with typed props and no feature imports.
2. WHEN `prefers-reduced-motion: reduce` is set THE SYSTEM SHALL show the static end state for every catalog item.
3. WHEN an animation is off-screen or the tab is hidden THE SYSTEM SHALL pause loops and WebGL.
4. WHEN `/design-system` loads THE SYSTEM SHALL show every catalog item with its name, props summary and a live demo.
5. THE SYSTEM SHALL keep typecheck, eslint, prettier, build and Playwright green, and no file over 300 lines.

## Out of scope

Applying animations to landing sections (done per request later, by catalog name); the Unicorn Studio hero background.
