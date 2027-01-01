---
review: draft
---

# Plan: Custom software development page

## Approach

Page code lives in the landing feature (`components/custom-software/`), like the Web App and Mobile pages. The route is a thin `routes/custom-software.tsx`; the placeholder entry is removed and the page joins `SEO_PAGES` and the sitemap with its old title and description.

Reused: `LogoWall`, `StatsPanel`, `CtaCard`, `BookCallKeycap`, `PinnedProcessSection`, `PageCasesSection`, `EngagementSection`, `FaqSection` (new `custom-software` category), `CtaButton`, `Entrance`. The stats-plus-keycap block that Web App and Mobile repeat becomes one shared `KeycapResults`, used by all three.

New: `CustomSoftwareHero` (panel, two orbits, ten tiles, two cards) and `custom-software-hero.css`. The designers turn the wheel with a script; here one CSS animation of a registered angle property turns it (outer one way, inner the other) and the tiles are counter-rotated so they stay upright. Under reduced motion the animation is off.

The footer headline reads a route `handle` (`footerAccent`) so only this route fixes the word; the layout stays page-agnostic.

The Maintain wording per page (DC-0044) comes from `processStages(subject)`, so one process list serves three pages.

## Alternatives Considered

| Option                                           | Why not chosen                                                               |
| ------------------------------------------------ | ---------------------------------------------------------------------------- |
| Turn the wheel with a script, as the design does | One React or style write per frame on every tile; CSS runs on the compositor |
| Third copy of the stats + keycap block           | The reuse rule forbids copying; two copies already exist, so extract it      |

## Risks & Mitigations

| Risk                                                      | Likelihood | Mitigation                                           |
| --------------------------------------------------------- | ---------- | ---------------------------------------------------- |
| `@property` angle animation unsupported in an old browser | Low        | Tiles stay at their start angles, still readable     |
| Dark hero is the build's own decision                     | Medium     | Flagged in the hand-off for the designers to confirm |
