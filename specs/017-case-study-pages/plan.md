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
- [ ] Real copy for the "More Case Study" intro and which two studies each page lists.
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
