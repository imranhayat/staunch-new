---
review: draft
---

# Plan: motion system from the design file

## Approach

CSS-first (see the approved plan at `~/.claude/plans/serene-jingling-bentley.md`). `app/shared/styles/motion.css` holds the pending-DS tokens, `mo-*` keyframes and `enter-*` / stagger utilities, all gated by `prefers-reduced-motion: no-preference`. `app/shared/ui/motion/` holds `PageEnter`, `Reveal`, `Stagger`, `CountUp`, `DrawPath`, `GrowBar`, `usePresence` and `useReducedMotion`. Layouts and primitives apply them once: `AuthFrame`, `AppChrome`, `CrudScreen`, `Dialog`, `Drawer`, `Sheet`, `EmptyState`, `Skeleton`, `Progress`. Order: foundation, auth, app shell, overlays, states, showcase recipes.

## Alternatives Considered

| Option                        | Why not chosen                                                               |
| ----------------------------- | ---------------------------------------------------------------------------- |
| framer-motion / `motion`      | No spring, gesture or layout need; SSR flash risk; adds bundle weight        |
| Per-page animation classes    | Drifts between screens of the same type                                      |
| React Router view transitions | Cross-fades the whole page; cannot stagger content or animate inside layouts |

## Risks & Mitigations

| Risk                                         | Likelihood | Mitigation                                                    |
| -------------------------------------------- | ---------- | ------------------------------------------------------------- |
| Persistent layouts only animate once         | High       | `PageEnter` keyed by pathname                                 |
| Hidden start state flashes under reduce      | Medium     | Gate every `enter-*` utility with `no-preference`             |
| Dialog exit leaves focus trap or scroll lock | Medium     | Release lock on `open` false, unmount after presence ends     |
| E2E flakiness                                | Medium     | Playwright `reducedMotion: 'reduce'`                          |
| Files over 300 lines                         | Low        | Split `motion.css` sections if needed; one primitive per file |

## Release Gate

| Gate                                 | Status  | Evidence | Date |
| ------------------------------------ | ------- | -------- | ---- |
| lint passes                          | pending |          |      |
| typecheck passes                     | pending |          |      |
| reduced-motion check                 | pending |          |      |
| auth screens share one entrance      | pending |          |      |
| dialog open and close, no stuck lock | pending |          |      |
| e2e suite                            | pending |          |      |

## Requirement Traceability

| AC  | Evidence |
| --- | -------- |

## Delivery Log

### 2026-11-29

- Built: `motion.css`, `shared/ui/motion/*`, `AuthFrame` and `AppChrome` wrapped in `PageEnter`, `CrudScreen` `data-stagger`, `Dialog` enter and exit through `usePresence`, Skeleton shimmer, EmptyState float, showcase section, `.claude/rules/motion.md`, ESLint `no-restricted-syntax` for features and routes, Playwright `reducedMotion: 'reduce'`. `npm run build` passes and the compiled CSS carries the `no-preference` gating.
- Not verified in a browser: dialog exit with focus trap and scroll lock, auth and shell entrances, e2e. Needs approval to use localhost.
- Deviation: Skeleton now shimmers (design file `skShine`) instead of the DS pulse, so the showcase skeleton cases differ from the DS reference render.
- Deferred: hero blob and float (auth hero panel is empty), success-check ring and draw on `AuthMessagePanel` (icon pops; `DrawPath` is ready for a check glyph), drawer and sheet already use tokens so no change, dashboard card wiring (placeholder page).

### DS proposal (add upstream, Open-decisions 80 "Shell motion")

| Token                 | Value                             | Use                      |
| --------------------- | --------------------------------- | ------------------------ |
| `ease-emphasized`     | `cubic-bezier(0.22, 1, 0.36, 1)`  | entrances                |
| `ease-pop`            | `cubic-bezier(0.34, 1.6, 0.5, 1)` | badge and icon pop       |
| `duration-enter`      | `500ms`                           | page and block entrances |
| `duration-enter-slow` | `700ms`                           | auth frame               |
| `stagger-step`        | `70ms`                            | delay between siblings   |

Changelog line: "Add entrance motion tokens (ease-emphasized, ease-pop, duration-enter, duration-enter-slow, stagger-step)."

### 2026-11-29 (verification, user-approved localhost)

- Default-parallelism run had 3 failures (users drawer save, onboarding unknown step, later users menu items detaching). Each passes alone and at 2 workers; failures were page stuck on "Loading" or a menu detaching until the 30s timeout. Not compared against the pre-change code, so "load flakiness" is the likely cause, not proven.
- Dialog unmount took about 400ms in headless dev mode against a 160ms exit timer; likely the blurred scrim animating in software rendering. Lock and focus restore happen at unmount.
- Checked: /login entrance, dialog open and close, reduced motion. Not checked by eye: other auth screens, CrudScreen stagger, empty state float, skeleton shimmer.
