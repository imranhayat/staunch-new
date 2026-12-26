---
spec_issue_number:
spec_issue_url:
status: human-review # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: to be named by the user; only the approver sets status: done
branch:
---

# About Us page on /company

## Clarifications

### Session 2026-12-24

- Q1: The design's leadership sub-line is a placeholder. → A: moot. The user asked to drop the design's thought-leadership reel and reuse the home page's "Real team, real offices, real deal." reel (2026-12-24).
- Q2: The design's "Today" story chapter says "$70M+ funding raised by our clients" but the stats card and the home page say "$50M+". → A: `$50M+` is final (user, 2026-12-24). The story chapter now says `$50M+`, matching the stat card and the home page.

## Blocking Questions

None open. The two questions above are unanswered, with the defaults stated.

## Context

`/company` is a "coming soon" placeholder. The design file `Staunch About Us.html` defines the real page: hero, intro, client logos, outcome stats, culture and values (card deal), our story (orbiting book ring), engagement models (animated diagrams), team reel (the home page's, in place of the design's thought-leadership reel), the shared closing banner and footer. The page replaces the placeholder and reuses the pieces the site already has.

## Audience & Roles

| Role                 | Where they meet this                       | Can they use it? |
| -------------------- | ------------------------------------------ | ---------------- |
| Visitor (signed out) | `/company`, from the navbar and the footer | Yes              |

## Expected Behaviour per Role

- Happy: the page renders every section in light and dark theme, at 1440 and 390 wide.
- Loading / empty / error: none (static content).
- Permission denied: none.
- Reduced motion: every animated section shows its finished state; nothing moves on its own.

## Source of Truth

The exported design file `~/Downloads/Staunch About Us.html` (copy and layout). Numbers and client names match the home page.

## Acceptance Criteria

1. WHEN a visitor opens `/company` THE SYSTEM SHALL render the About page (one H1 "About Us") instead of the coming-soon notice, with its own title, description, canonical and breadcrumb data, and list it in `sitemap.xml`.
2. WHEN the page renders THE SYSTEM SHALL show, in order: hero, intro with two calls to action, client logo wall, outcome stats, culture and values, our story, engagement models, the home page's team reel, closing banner (`#cta`) and the site footer.
3. WHEN the intro "Our story" button is used THE SYSTEM SHALL scroll to the story section; WHEN "Book a discovery call" is used THE SYSTEM SHALL scroll to the closing banner.
4. WHEN the outcome stats scroll into view THE SYSTEM SHALL show five cards (50+, 9+, $50M+, 15+, 100K+) with count-up and charts, reusing the AI page card; on phones and tablets they sit in a swipeable row.
5. WHEN the values section scrolls through its pinned stage on a wide screen THE SYSTEM SHALL deal four cards from a stack into a row, flip each to a violet back, and then show the headline; on phones the four cards flip as they enter view.
6. WHEN the story section is on screen THE SYSTEM SHALL orbit books around the heading, settle six chapter books after the visitor presses "Open the chapters" (or after a few seconds), and open a chapter panel on hover, focus or tap; IF the screen is under 900px THEN THE SYSTEM SHALL list the six chapters instead.
7. WHEN the engagement section is on screen THE SYSTEM SHALL animate the three diagrams (bars, cubes, tile grid) and keep them still when off screen or under reduced motion.
8. WHEN the team reel is on screen THE SYSTEM SHALL show the home page's "Real team, real offices, real deal." carousel (the same component, drag included).
9. IF a visitor prefers reduced motion THEN THE SYSTEM SHALL render the end state of every new motion item with no timers.
10. WHEN any new motion item is added THE SYSTEM SHALL list it in the motion catalog, the motion README and a design-system demo.

## Must Not Change

- Copy and numbers on other pages, other routes, the home page logo wall and CTA banner (reused as is).
- Other coming-soon pages keep working (`.data` loader fix stays).
- Design tokens: no new colour, size, radius, blur, text, shadow or breakpoint token without asking.

## Out of Scope

- The design's thought-leadership reel and its sub-line (replaced by the home page's team reel), the contact form behaviour in the footer, a bespoke nav (the real navbar floats over the hero).
- Redesigning the other coming-soon pages.

## Done When

`/company` shows the page in both themes at 1440 and 390, typecheck / eslint / prettier / token audit are clean, e2e landing + design-system + seo pass, and the approver has reviewed.

## Reopened scope 2026-12-26: sand hero

The hero follows the artifact board "Prototype — sand swirl + Who we are" (top section only; the intro below keeps its current content).

- WHEN `/company` opens THE SYSTEM SHALL show a 1080px hero with a drifting sky, a planet of sand with rings of grains travelling out from a flagpole, a waving Staunch flag with its shadow, and "About Us" centred in white; loose grains fall past the hero edge into the intro and fade out.
- WHEN the hero is off screen or the tab is hidden THE SYSTEM SHALL stop drawing; IF the visitor prefers reduced motion THEN THE SYSTEM SHALL draw one still frame; IF WebGL2 is missing THEN THE SYSTEM SHALL show a plain gradient behind the title.
- Code: `components/company/sand-hero/` (shaders, sand renderer, flag renderer, hook), `CompanyHero.tsx`. The GL helpers (`createProgram`, `createFrameLoop`, `useViewportGate`) are now exported from `@/shared/motion/gl`.
- Colours: the artwork's sky, sand and flag colours are constants inside the shader and flag files, not palette tokens (owner's choice, 2026-12-26). The title shadow uses the existing `text-shadow-soft` (the board's is a blue-tinted 28px shadow). The no-WebGL gradient uses palette steps.
- Page-specific, so it stays in the landing feature and is not in the motion catalog or the design-system showcase.
- Dark theme (not drawn on the board): the scene is the same; its lower part fades into the dark page background.
- The old `public/images/about/hero.webp` is no longer used.
