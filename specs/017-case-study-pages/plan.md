---
review: draft
---

# Plan: Case study pages

## Approach

Rebuild each CSS scroll-driven effect with `motion/react` (`useScroll`, `useTransform`) in `app/shared/motion`, driven by one hook `useStickyProgress(trackRef, { top, length })` that returns pixels scrolled while a stage is stuck. Generic blocks live in `app/shared/site/case-study/` (props only), page content in `app/features/landing/case-study-content/*.ts`, assembled by `CaseStudyPage`. `/design-system` demos import the shared blocks (a feature never imports another feature).

New files (all at most 300 lines):

- `app/shared/motion/scroll/`: `use-sticky-progress.ts`, `scroll-rows.tsx`, `pinned-story.tsx`, `pinned-story-math.ts`
- `app/shared/motion/reveal/`: `hover-zoom.tsx`, `panel-accordion.tsx`, `connected-cards.tsx`, `tech-tile.tsx`
- `app/shared/motion/text/scroll-fill-text.tsx` (extended)
- `app/shared/site/case-study/`: `CaseHero`, `GlassSummary`, `OverviewBlock`, `StatsCard`, `ScreensMarquee`, `ChallengeRows`, `ChallengePanels`, `SolutionStory`, `StoryFlowDiagram`, `IntegrationsSection`, `TechStackSection`, `RelatedCaseStudies`, `types.ts`
- `app/features/landing/`: `CaseStudyPage.tsx`, `case-study-content/{bliv,instashowing,homebldr,index}.ts`
- `app/routes/case-study.tsx`, `app/routes.ts`, SEO and sitemap entries
- `app/features/design-system/components/sections/case-study-*.tsx`
- `e2e/page-object/CaseStudyPage.tsx`, `e2e/specs/landing/case-study.spec.ts`

## Alternatives Considered

| Option                           | Why not chosen                                                                         |
| -------------------------------- | -------------------------------------------------------------------------------------- |
| Keep CSS `animation-timeline`    | Spec 012 forbids CSS keyframes; no Firefox or older Safari support; hard to unit test. |
| One page component per study     | Triples the code; the three pages differ only in content and variant props.            |
| Ship the HTML as-is in an iframe | No SEO, no shared header, no maintainability.                                          |

## Risks & Mitigations

| Risk                                                         | Likelihood | Mitigation                                                                                 |
| ------------------------------------------------------------ | ---------- | ------------------------------------------------------------------------------------------ |
| Pinned stage heights differ from the source across viewports | Medium     | Same px scroll lengths; stage height `clamp(520px, 100vh - 60px, 980px)` as in the source. |
| Sticky breaks inside `overflow: clip` ancestors              | Medium     | Use `overflow: clip` only on leaf wrappers; check on every page.                           |
| Page weight (video 2.2 MB, large PNGs)                       | Medium     | Convert PNG/JPEG to WebP, lazy-load below the fold, poster frames, `preload="none"`.       |
| Light navbar over light hero legibility                      | Medium     | Check and report; no navbar change in this spec.                                           |
| Hover zoom without `object-view-box` support                 | Low        | Scale inside an `overflow-hidden` wrapper (no feature detection needed).                   |

## Review Sign-off

| Review        | Reviewer | Verdict | Date | Notes |
| ------------- | -------- | ------- | ---- | ----- |
| Eng review    |          |         |      |       |
| Design review |          |         |      |       |

## Open Questions

- [ ] Token table approval.
- [ ] Real copy for the "More Case Studies" intro and which two studies each page lists.
- [ ] Page SEO titles, descriptions, OG images.

## Baseline

n/a, new pages. Existing Playwright suite: 61 of 61 passing before this work.

## Release Gate

| Gate                             | Status  |
| -------------------------------- | ------- |
| typecheck, eslint, prettier      | pending |
| build                            | pending |
| Playwright (new + full suite)    | pending |
| Screenshots 390, 768, 1024, 1440 | pending |
| Reduced motion pass              | pending |

## Delivery Log

- 2026-12-15: spec written; sources read; assets extracted to a scratch folder.
- 2026-12-24: BackOps case study built from artifact boards BackOps1 and BackOps2 with the shared blocks (see spec, reopened scope 2026-12-24). Checked against a static render of the exported boards at 1440 (hero, overview, stats, marquee, challenge rows, solution steps) and at 390 and 768 (hero copy gets a tan wash below 900px for legibility; the source has no mobile rules). Playwright: case-study, seo, our-work and ai specs, 68 passed, including BackOps overflow at 320, 390, 768, 1024 and 1440. Hero film re-encoded from 21 MB to 5.8 MB (1280 wide) with a 1.9 MB phone copy. Not verified: the artifact boards were read as files, never opened in claude.ai.
- 2026-12-24: Safer Health case study built from artifact boards SaferHealth1 and SaferHealth2 with the shared blocks (see spec, reopened scope 2026-12-24). Assets pulled from the artifact (hero 1318 by 825 with its dark overlay panel, the laptop film re-encoded from 2.5 MB to 1.0 MB, six marquee pictures, six challenge pictures, tablet overview). Checked at 1440 (hero, product film fade, overview, stats, marquee, challenge, first solution step) and at 390 and 768 (hero copy gets a dark wash below 900px; the source has no mobile rules). Playwright: case-study, seo, our-work and healthtech specs, 75 passed, including Safer Health overflow at 320, 390, 768, 1024 and 1440. Source gaps: the boards have placeholders for the seven solution visuals and marquee slides 7 and 8; solution steps reuse real product pictures (owner decision) and the marquee has six slides. Not verified: the boards were read as files, never opened in claude.ai; solution steps 2 to 7 and the footer were not compared pixel by pixel.
