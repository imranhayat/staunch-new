---
review: draft
---

# Plan: About Us page on /company

## Approach

All code lives in the landing feature (`app/features/landing/components/company/`), like the other marketing pages, because features cannot import each other and the logo wall, stat card, CTA banner and team photos already live there. The route is a thin `routes/company.tsx` with `buildMeta`.

Reused as is: `LogoWall`, `CtaBanner`, `CtaButton`, `Appear`, `Entrance`, `ScrollFillText`/`ScrollReveal`, `useDragMarquee`, `TeamPhotoLayer`, footer layout. Generalised: `AiStatsSection` takes `stats`, `copy` and a `layout` so the About page reuses the same card and charts.

New motion items (shared, generic):

- `CardDeal` (scroll group): pinned stage, children dealt from a stack into a row, each flips to a back face; phones flip on enter.
- `OrbitRing` (loop group): items orbit an ellipse in a container-sized stage, an `settled` flag moves the hero items to given spots. One rAF loop writes transforms through refs (no per-frame React render), pauses off screen, static under reduced motion.

Page-specific (in the feature): the three engagement diagrams as responsive SVG components with CSS keyframes (paused until `data-breathing="true"`, same pattern as the stat charts).

## Alternatives Considered

| Option                                                         | Why not chosen                                              |
| -------------------------------------------------------------- | ----------------------------------------------------------- |
| Port the design's 1440px canvas with CSS `zoom`                | Not responsive, breaks tokens and the 390px checklist       |
| Build story ring with per-frame React state (design does this) | 36 re-rendering books per frame; refs + one rAF is cheaper  |
| New feature folder `features/company`                          | Would need landing pieces; features may not import features |

## Risks & Mitigations

| Risk                                            | Likelihood | Mitigation                                                 |
| ----------------------------------------------- | ---------- | ---------------------------------------------------------- |
| Story ring cost on low-end phones               | Med        | Only ≥900px; pause off screen; list on phones              |
| Pinned deal stage clashes with Lenis/hash links | Low        | Same pattern as `ScrollPillStage`                          |
| Colours in SVG not in palette                   | Low        | Map to nearest primary steps (50, 100, 300, 450, 650, 700) |

## Review Sign-off

| Review | Reviewer | Verdict | Date | Notes |
| ------ | -------- | ------- | ---- | ----- |

## Dependencies & Sequencing

Route + SEO first, then hero/intro, stats, values, story, engagement, leadership, tests.

## Open Questions

- [ ] Approver for this spec. ($50M+ is final everywhere.)

## Baseline

n/a, new behaviour.

## Release Gate

| Gate                                     | Status  | Evidence |
| ---------------------------------------- | ------- | -------- |
| typecheck, eslint, prettier, token audit | pending |          |
| e2e landing + design-system + seo        | pending |          |
| screenshots light/dark 1440 + 390        | pending |          |

## Delivery Log

### 2026-12-24

Built on a 4180 production build. Differences from the design: no leadership sub-line (placeholder copy), leadership reel has pause instead of drag, The story chapter's $70M+ was changed to $50M+ to match the stat card and home page (user decision).

### Reopened 2026-12-24: exact match to the design

Scope: every new section (hero, intro, values, story ring, engagement, thought leadership) matches the design's sizes, behaviour and timings; reused components (LogoWall, stat cards, CtaBanner, CtaButton, navbar, footer) keep the site look.

- Values: `CardDeal` rewritten. Not pinned. A 1440 by 1050 stage, scaled down below 1440. Progress runs as the stage top moves from 55% down the viewport to 65% of a viewport further up. Stack above the row, spread, fan, flip per card, then header fade-up. Hover lifts 14px and tilts 1.5deg; front border and shadow change.
- Story ring: slot order, centre block, heading thumbnail (cycles the six covers every 0.7s and closes up as the ring settles), open book (spine, text on the page), and all timings from the design. Escape closes an open book.
- Engagement: one 1180 by 330 canvas with the design's keyframes (bars 0.84 scale, cube 4px, cap 8px, glow 190px, tile fade to 0.15).
- Hero H1 and intro (left aligned, grey pill) follow the design. Scroll reveals the design does not have were removed from these sections.
- Deviations kept (no matching token, approved to stay on existing text tokens): value card title 20px (design 22), value card text 14px (design 15), chapter text 12px (design 13), chapter tags 10px (design 11), intro pill 12px (design 13). No card or cover shadow tokens match, so existing shadows stand in. Lift duration uses an arbitrary 350ms.
- Evidence: reference renders of the design (JS removed) compared with the 4180 build at 1440 for values p 0 to 1, story ring and open book, engagement, hero and intro; section heights 728 / 515 / 1050 / 900 / 840 against the design's 728 / 513 / 1050 / 900 / 840. e2e: landing, design-system, seo, motion.

### 2026-12-24: team reel replaces thought leadership

The design's thought-leadership reel is removed. The page reuses the home page's `TeamCarousel` ("Real team, real offices, real deal."), followed by 120px above and 64px below the closing banner as in the design (the 64px is the space above the footer). Dropped: `LeadershipSection`, its content, the leadership sub-line question, the pause-button check (the home reel drags instead).
