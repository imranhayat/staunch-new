---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: imran
branch: feature/motion-system
---

# Motion system from the design file

## Clarifications

### Session 2026-11-29

- Q1: Library or reusable code? → A (owner, by approving the plan): CSS-first. No framer-motion or `motion`. Keyframes and utilities in one stylesheet, thin React wrappers in `app/shared/ui/motion/`.
- Q2: One animation per screen type? → A (owner): yes. The animation is applied once in the layout or shared primitive (`AuthFrame`, `AppChrome`, `CrudScreen`, `Dialog`), never in a page file.
- Q3: Motion tokens the DS lacks (`ease-emphasized`, `duration-enter`, `stagger-step`)? → A (owner): temporary local tokens in `motion.css` under a "pending DS" block, plus a DS proposal to add upstream.
- Q4: Scope? → A (owner): all phases 0-6 of the approved plan (`~/.claude/plans/serene-jingling-bentley.md`).
- Source of truth: the design file folder `~/Downloads/New Design File-project` (`flows.css`, `revamp.css`, board-embedded keyframes). Design wins where it differs from today's app (spec 002 ruling).

## Context

The app has almost no entrance motion and `Dialog` has no enter or exit. The design file animates auth frames, page content, overlays, empty and loading states, and result screens, using about 100 keyframes that repeat across screen families. This spec adds those animations once, as a reusable system, and applies them at the layout and primitive level so every screen of one type behaves the same.

## Audience & Roles

Engineers building pages (they get the motion for free from layouts and primitives) and every role that sees auth, onboarding, in-app and super-admin screens (they see the entrance motion).

## Acceptance Criteria

1. WHEN any auth or onboarding route renders THE SYSTEM SHALL play the same frame, column and staggered-child entrance, defined only in `AuthFrame`, and no page under `features/` SHALL carry an animation class.
2. WHEN the pathname changes inside `AuthFrame` or `AppChrome` THE SYSTEM SHALL replay the page entrance, and WHEN only the query string changes THE SYSTEM SHALL NOT replay it.
3. WHEN an in-app route renders THE SYSTEM SHALL play one page entrance from `AppChrome`, and WHEN a `CrudScreen` renders THE SYSTEM SHALL stagger its header, toolbar, table and footer.
4. WHEN a `Dialog` opens THE SYSTEM SHALL fade the scrim and pop the content (slide up on `max-sm`), and WHEN it closes THE SYSTEM SHALL play the exit before unmounting, releasing focus trap and scroll lock without a stuck lock.
5. WHILE the user prefers reduced motion THE SYSTEM SHALL show every entrance in its final state with no hidden start state and no looping decoration.
6. WHEN a success, sent, empty or loading state renders THE SYSTEM SHALL use the matching shared primitive (check pop and draw, empty float, skeleton shimmer, progress shine).
7. WHERE a motion token is missing from the DS THE SYSTEM SHALL define it once in the "pending DS" block of `motion.css` and nowhere else.
8. WHEN a dev adds `animate-*`, `enter-*` classes or `@keyframes` in `features/` or `routes/` THE SYSTEM SHALL fail lint (`no-restricted-syntax`), except the documented in-card `Reveal` and `Stagger` components.

## Must Not Change

- Component props, behaviour and exports (design-only change).
- Existing animations: drifting canvas, button busy and done, error shake, drawer and popover motion (only token alignment).
- The generated files `ds-tokens.css`, `ds-theme.css`, `ds-motion.css`.

## Out of Scope

- Split-pane layout (`rvSplitIn`), inactivity warning screen, mobile swirl, hero artwork (the auth hero is an empty panel today, so the hero blob and float animations wait for its artwork).
- Replacing every inline `LoaderIcon animate-spin` (about 20 sites).
- Wiring dashboard cards (no real dashboard yet): primitives and a showcase recipe only.
- Committing to git.
