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

## Reopened scope (2026-12-11): designer changes

The designers changed the site after commit `bed09e4` (animations, hover effects, a footer video, a testimonials marquee with video lightbox). Their versions were one-off CSS classes and per-feature components. This scope rebuilds every change except the logo wall as named catalog items in `app/shared/motion/` (README, catalog, barrels, `/design-system` demos), then uses those items on the page so the result looks and behaves like the designers' folder.

1. WHEN a CTA is hovered or focused THE SYSTEM SHALL run a light around its border and roll its label letters, without changing its size (`cta-button`).
2. WHEN the home page first paints THE SYSTEM SHALL roll the hero heading in letter by letter and rise or fade the copy, buttons, stat card and background, and drop the navbar in (`letters-in`, `entrance`).
3. WHEN a Featured card is hovered or focused THE SYSTEM SHALL sweep the blur down over it and slide the quote and arrow in (`blur-sweep`, `hover-slide`).
4. WHEN an industry section, feature card or case study scrolls into view THE SYSTEM SHALL grow the glow, lift the cards 48px and grow the colour wash (`grow-in`, `appear` preset `lift`); covered case studies SHALL recede and darken (`recede-stack`).
5. WHILE the safeguards card is on screen THE SYSTEM SHALL step its pills through the slots every 2.2 seconds (`slot-cycle`); the Proptech diagram SHALL carry a travelling light (`path-light`).
6. THE testimonials SHALL drift as a draggable seamless marquee that arrows nudge by one card, and a video card SHALL open its video in a lightbox (`drag-marquee`, `lightbox`).
7. THE CTA banner SHALL drift and carry a sheen; the footer SHALL play its sphere video in view, rotate its heading word, run a light around the form border and pop its social icons (`drift`, `sheen`, `video-loop`, `rotating-word`, `border-light`, `icon-pop`).
8. WHEN `prefers-reduced-motion: reduce` is set THE SYSTEM SHALL show the static end state of every new item.

Not in this scope: the designers' logo wall (the 28-logo reel stays), their five-card Featured layout.

## Reopened scope (2026-12-14): AI page items

Added `tick-dial` (media), `use-card-carousel` (pointer), `use-replay-counter` (loop) and a `grouping` prop on `CountUp`, all used by the `/ai` page (spec 013). Each has a catalog entry, README row and design-system demo.

## Out of scope

Applying animations to landing sections (done per request later, by catalog name); the Unicorn Studio hero background.

## Reopened scope (2026-12-17): capabilities stage

Added `scroll-pill-stage` (scroll), `screen-cycle` (media) and `use-media-query` (media hook), used by the Healthtech capabilities section (spec 020). Each has a catalog entry, README row and design-system demo.

## Reopened scope (2026-12-17): button focus and duplicate cleanup

1. WHEN a site CTA (`fx-cta`) has keyboard focus THE SYSTEM SHALL show the solid focus fill from the button variant and no running border light; hover keeps the border light, letter roll and 1px lift.
2. WHEN two motion items do the same job THE SYSTEM SHALL keep one: `stack-cards` folds into `recede-stack` as a `tilt` look, and the interval-driven cyclers use `useAutoplayInterval` so they pause off-screen and on a hidden tab.

## Reopened scope (2026-12-17): folder drop

Added `scroll-folder-drop` (scroll), used by the Healthtech compliance section (spec 020). It has a catalog entry, README row and design-system demo. The glass folder front is drawn in code (SVG path with a backdrop blur), so no folder picture is needed.

## Reopened scope (2026-12-17): site button label roll

The label roll now lives in the base site Button (`ButtonRollLabel`, built on `motion/react`): on hover or keyboard focus the label slides up one line (24px, 20px at the small size) over 0.4s on `cubic-bezier(0.2, 0, 0, 1)`, and at the large size the glass and outline labels grow from 14px to 16px while the box keeps the 16px width. `cta-button` is now only the link-or-button wrapper, and its border light, lift and per-letter roll (`fx-cta`, `fx-rollbox`) are gone. `roll-button` keeps its diagonal icon swap and is no longer a pill by default.
