# Tasks: Case study pages

## Phase 1: design system (motion + blocks)

- [x] `useStickyProgress`, extend `ScrollFillText` (`softFrom`, `softColor`, `progress`), `Appear` `rise-sm`, `Marquee` `fade` (AC3, 4)
- [x] `HoverZoom`, `ScrollRows`, `PinnedStory`, `PanelAccordion`, `ConnectedCards`, `TechTile` + catalog + README (AC5-9, 14)
- [x] Shared blocks in `app/shared/site/case-study/` (AC2-10)
- [x] `/design-system` sections: hero, overview, challenge, solution, integrations and tech (AC14)

## Phase 2: assets and content

- [x] Extract, convert and place assets under `public/images|videos/case-studies/<slug>/`
- [x] Content files for bliv, instashowing, homebldr

## Phase 3: pages

- [x] `CaseStudyPage`, route, 404 for unknown slugs, SEO + sitemap (AC1, 13)
- [x] Link swaps on home and AI case cards (AC13)

## Phase 4: verify

- [x] e2e page object and spec (AC1-13)
- [ ] typecheck, eslint, prettier, build, full Playwright, responsive and reduced-motion screenshots (with the user's OK for localhost)

## Coming soon pages

- [x] Registry, route branch, noindex meta, link swaps on every case card, e2e

## BackOps (reopened 2026-12-24)

- [x] Assets (webp, seven videos), `backops.ts`, registry, coming soon removal
- [x] `CaseHeroBanner.blurClassName`, `brand-backops` colour, SEO entry and OG image
- [x] e2e: BackOps sections and overflow, coming soon and SEO checks moved to Fiverr

## Safer Health (reopened 2026-12-24)

- [x] Assets (webp, hero film), `saferhealth.ts`, registry, coming soon removal
- [x] `CaseHeroBanner` overlay image, brand logo and frame class; SEO entry and OG image
- [x] e2e: Safer Health sections and overflow, SEO sitemap
