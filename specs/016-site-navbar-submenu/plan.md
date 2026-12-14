---
review: draft
---

# Plan: Site navbar with submenus

## Approach

Menu data moves to `app/shared/site/nav.ts` (typed groups and links, icons as `SERVICE_ICONS` assets) so the desktop bar and the mobile menu read one list. The desktop group is a small component with a trigger button and an absolutely positioned glass panel animated by `motion/react`; open state lives in a hook that handles hover, focus, Escape and outside clicks. The mobile menu keeps `MenuDrop` and renders each group as a disclosure built on `HeightCollapse`. The footer keeps `SITE_NAV_LINKS`.

## Alternatives Considered

| Option                                    | Why not chosen                                                                                                                                                          |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Radix `NavigationMenu` / DS dropdown-menu | The DS components are styled for the dashboard and portal their content; hover-open plus the glass look would need more overrides than a small purpose-built component. |
| CSS-only `:hover` dropdown                | No keyboard or touch support, no Escape.                                                                                                                                |

## Risks & Mitigations

| Risk                                                             | Likelihood | Mitigation                                                                             |
| ---------------------------------------------------------------- | ---------- | -------------------------------------------------------------------------------------- |
| Panel closes while the pointer crosses the gap under the trigger | Medium     | The panel wrapper starts at the trigger's bottom edge and carries its own top padding. |
| Mobile panel taller than the screen                              | Medium     | Panel scrolls inside the viewport.                                                     |

## Review Sign-off

| Review        | Reviewer | Verdict | Date | Notes |
| ------------- | -------- | ------- | ---- | ----- |
| Eng review    |          |         |      |       |
| Design review |          |         |      |       |

## Open Questions

- [ ] Our work: keep the old Behance link, or point to the new `/our-work` page when it is built?

## Baseline

n/a, new behaviour.

## Release Gate

| Gate                                    | Status |
| --------------------------------------- | ------ |
| typecheck, eslint, prettier             | passed |
| build                                   | passed |
| Playwright (new nav specs + full suite) | passed |
| Screenshots at 1440, 1024, 768, 390     | passed |

## Delivery Log

- 2026-12-14: built. Desktop dropdowns (hover, click, keyboard, Escape, outside click), mobile accordion, and a footer links row that opens the same submenus in the shared DS `Popover`. The mobile menu links no longer use the letter-roll `RollLink` (it showed doubled text on touch hover). Old `SITE_NAV_LINKS` and `FOOTER_LINKS` removed; the footer now reads `SITE_NAV`. e2e: `navbar.spec.ts` (12 tests) green; AI spec nav test updated to `/company`.
- 2026-12-14: AI stat charts no longer redraw every 7 s; they sit in their end state and breathe (CSS, paused off screen, off under reduced motion). The figure still counts up and replays. The breathing values are not taken from Figma (MCP seat limit reached), so they are an estimate.
- 2026-12-14: content synced to the owner's Google Docs (home and AI). Home: logo wall shows the nine clients in the doc's order (Cliniloop renamed Sparrowell; no new logo file yet, so the old mark still shows; all other logos stay in `CLIENT_LOGOS`), seven FAQ answers replaced. AI: five hover descriptions, eleven capabilities with the heading "Our AI Capabilities", FAQ cut to the eight doc questions with answers 1-5 from the doc (answers 6-8 are still drafts because the doc has none). Typos fixed from the doc: "don;t".
