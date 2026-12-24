---
spec_issue_number:
spec_issue_url:
status: human-review # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: the one person who may set status: done
branch: main
---

# Codebase audit and refactor (marketing site)

## Clarifications

### Session 2026-12-23

- Q1: Which batches are in scope? → A: A (safe cleanup), B (bytes and network), C (runtime fixes), D (reuse). Done in that order, one batch at a time.
- Q2: How is the performance baseline measured? → A: Playwright on the 4180 production build, mobile profile with CPU and network throttling, reading LCP, CLS and long tasks through `PerformanceObserver`, plus route byte totals from the route manifest. No new dependency, no Lighthouse.
- Q3: What happens to the bigger or visible items (Batch E)? → A: Report only. They are listed under Out of Scope as follow-ups and are not built.

## Blocking Questions

- BQ1: How does production serve `/fonts`, `/images` and `/videos` (the `staunch` remote deploys to Vercel and the repo has no `vercel.json`)? Recommended: confirm with the approver before the cache-header task in Batch B; skip that task if Vercel already sets long cache headers. Why: `react-router-serve` does not, but a platform CDN may.

## Context

The marketing site (React Router 8 SSR, React 19, Tailwind v4, `motion/react`) grew quickly: three industry pages, AI, case studies, dark mode and a motion library. A read-only audit on 2026-12-23 found the code healthy (no `any`, no `@ts-ignore`, no cross-feature imports) but heavy on bytes and a few runtime costs, plus small duplications and four files over the size limit. The goal is fewer bytes and less runtime work with no change to what visitors see, and less code to maintain.

## Audience & Roles

| Role                | Where they meet this                                  | Can they use it?                            |
| ------------------- | ----------------------------------------------------- | ------------------------------------------- |
| Visitor (any)       | Every marketing page, both themes, mobile and desktop | Gets smaller, faster pages, identical look  |
| Developer           | `app/shared`, `app/features/landing`, layouts         | Less duplicated code, files under the limit |
| Approver (spec 023) | This spec, per-batch reports                          | Chooses what ships and when to commit       |

## Current State

Verified on 2026-12-23 against the working tree at `b2a7c67` and the build in `build/client`.

- 1,077 TS/TSX files, 74k lines. 0 `any`, 0 `@ts-ignore`, 12 non-null assertions, 15 eslint-disable, 89 `useEffect`.
- Route JS (gzip): `/` 227 KB, healthtech 232 KB, case-study 219 KB, ai 246 KB (+147 KB lazy robot scene), privacy and coming-soon 112 KB.
- Shared chunks on every page: motion 60 KB gz, Radix popper (footer popover and dropdown) 56 KB gz, sonner `Toaster` 15 KB gz mounted in `app/layouts/root/RootLayout.tsx:24` although no marketing code calls `toast()`, `NuqsAdapter` in `app/root.tsx:3` used only by crud, search and the design system.
- `root-*.css` is 454 KB raw and 66 KB gz and blocks rendering. About 93 KB raw (about 13 KB gz, estimate) is utilities used only by the design system. Tailwind scans the whole repo, including `specs/` and `public/*.svg`.
- Files over 300 lines: `bliv.ts` 365, `combobox.tsx` 381, `dialog.tsx` 329, `use-date-picker.ts` 328, `karpa.ts` 333 (documented exception), `glyphs.tsx` 870 (generated).
- Dead code: `shared/lib/schemas/phone.ts`, about 20 unused exports, 36 unused glyphs, about 2.2 MB of unused files in `public/`.
- Runtime: `HeroLoopCard` loops never pause, `nav-tone` ignores theme changes and does layout reads on every scroll frame, `Appear` always creates an IntersectionObserver, five copies of the `matchMedia` hook, `OverviewIntro` paints light colours on a dark SSR page until hydration.
- Duplication (3 or more call sites): case-study stack (4), section heading pair (7), open scrim (3), subpage shell (4), hero CTA pair (6), dark logo filter (4), external link props (5).

Full findings with file and line references are in `plan.md` under Findings.

## Proposed Change

Four batches, each independently shippable and revertable, in this order.

- **A: safe cleanup.** Delete dead code and unused assets, split the over-limit files. No rendered change.
- **B: bytes and network.** Move `Toaster` and `NuqsAdapter` to the design-system route, hoist the duplicated font `links()`, limit the Tailwind scan to `app/`, lazy-load below-fold images, add link prefetch and a Vimeo preconnect, and (if BQ1 allows) long cache headers for static files.
- **C: runtime fixes.** Pause the hero loops, fix the `OverviewIntro` dark flash and the stale navbar tone, gate `Appear` observers, collapse the `matchMedia` hooks, and the smaller items listed in `plan.md`.
- **D: reuse.** Shared `CaseStudyStack`, `SectionIntro`, `OpenScrim`, `SubpageSection`, `HeroCtas`, a dark logo-filter constant, `externalLinkProps`, and `BackgroundVideo` folded into `VideoLoop`.

### Implementation Details

- Reuse first: `shared/motion/hooks/use-media-query.ts` is the one media-query hook; `useLoopingValue` shows how to pause loops; `VideoLoop` is the one video component; `CardScrim` in `industry/GlassCard.tsx` is the scrim to extend.
- New shared pieces live where the folder rule says: used by one feature stays in that feature, used by two or more moves to `app/shared/site`, `app/shared/motion` or `app/shared/lib`.
- Tailwind classes stay full static strings. Moved class strings are copied byte for byte.
- Each batch ends with the checks in `tasks.md`; a change that does not measurably help is reverted.

## Expected Behaviour per Role

| Role      | Happy path                                              | Empty | Loading                                    | Error                               | Permission denied |
| --------- | ------------------------------------------------------- | ----- | ------------------------------------------ | ----------------------------------- | ----------------- |
| Visitor   | Pages look and behave exactly as before, in both themes | n/a   | Fewer bytes and fewer requests than before | Not-found and error pages unchanged | n/a               |
| Developer | Imports and file layout follow the folder rules         | n/a   | n/a                                        | Lint, typecheck and e2e stay green  | n/a               |

## Source of Truth

- Page copy, URLs and content files (`*-content.ts`) own what is shown; this work never edits copy.
- `app/shared/styles/tokens/*` owns every colour, size and radius; no token is added without asking.
- The route manifest in `build/client/assets/manifest-*.js` owns the per-route byte totals used as evidence.

## Acceptance Criteria

1. WHEN any batch lands THE SYSTEM SHALL render every page pixel-identical to the baseline screenshots in light and dark at 1440 and 390 (`scripts/screenshot-pages.mjs`), apart from the hero video frame, which differs between any two runs.
2. WHEN Batch A lands THE SYSTEM SHALL have no file over 350 lines outside the documented exceptions (`glyphs.tsx`, `karpa.ts`), no export without an importer from the Batch A list, and none of the listed unused assets.
3. WHEN Batch B lands THE SYSTEM SHALL ship less JavaScript and CSS on `/`, healthtech and case-study than the baseline, measured from the route manifest, with `Toaster` and `NuqsAdapter` absent from marketing routes.
4. WHEN Batch B lands THE SYSTEM SHALL load fonts from one shared preload definition on every marketing route.
5. WHEN a marketing section is below the fold THE SYSTEM SHALL load its images lazily, and the LCP image of each page SHALL keep `fetchPriority="high"`.
6. WHEN the hero loop cards leave the viewport or the tab is hidden THE SYSTEM SHALL stop their animations, and resume them on return.
7. WHEN a visitor with the dark theme loads a case-study page THE SYSTEM SHALL render the overview headline in dark colours in the server HTML, with no light-colour flash.
8. WHEN the theme is toggled without scrolling THE SYSTEM SHALL update the navbar tone immediately.
9. WHEN `Appear` uses `trigger="mount"` THE SYSTEM SHALL NOT create an IntersectionObserver.
10. WHEN Batch D lands THE SYSTEM SHALL produce the same DOM and class names for every refactored section as before (checked by the screenshot diff and the landing e2e suite).
11. IF a change does not improve its measured metric or breaks any check THEN THE SYSTEM SHALL have it reverted before the batch is reported.
12. Typecheck, eslint, prettier, the token audit and `e2e/specs/landing` pass after every batch, apart from the known flaky `ai.spec.ts:53`.
13. No new dependency and no new design token is added.

## Done When

A visitor sees no difference on any page in either theme, the marketing routes download fewer bytes and the hero loops stop when off-screen (shown by before and after numbers in `plan.md`), and no file over the limit remains outside the two documented exceptions.

## Testing Plan

| Layer      | What                                                                                                          | Count      |
| ---------- | ------------------------------------------------------------------------------------------------------------- | ---------- |
| Screenshot | `scripts/screenshot-pages.mjs` before and after each batch, 12 pages, light and dark, 1440 and 390            | 96 per run |
| E2E        | Existing `e2e/specs/landing` suite after each batch                                                           | 111        |
| E2E (new)  | Page-object tests only for behaviour touched: navbar tone follows the theme toggle; hero loop pause           | 2          |
| Metrics    | Playwright throttled mobile run on `/`, `/industries/healthtech`, `/case-studies/bliv` (LCP, CLS, long tasks) | 3 pages    |
| Static     | Route byte totals from the manifest, CSS size, unused-export grep                                             | per batch  |

## Rollback Plan

Each batch is a separate set of commits (when the approver asks for commits), so any batch reverts on its own with `git revert`. No data, schema or URL changes are involved.

## Effort Estimate

| Batch | Size            | Notes                                                        |
| ----- | --------------- | ------------------------------------------------------------ |
| A     | Small           | Mostly deletions and four file splits                        |
| B     | Small to medium | Root and layout changes need a careful build and route check |
| C     | Medium          | Hero loop and nav-tone need runtime verification             |
| D     | Medium          | Seven small shared pieces, byte-identical classes            |

## Files Reference

| File                                                                | Change                                                          |
| ------------------------------------------------------------------- | --------------------------------------------------------------- |
| `app/layouts/root/RootLayout.tsx`, `app/root.tsx`                   | `Toaster` and `NuqsAdapter` move to the design-system route (B) |
| `app/routes/{ai,case-study,landing,healthtech,edtech,proptech}.tsx` | Duplicated font `links()` replaced by one shared definition (B) |
| `app/shared/styles/*.css`                                           | Tailwind source scan limited to `app/` (B)                      |
| `app/features/landing/components/hero-loop/*`                       | Pause loops off-screen (C)                                      |
| `app/shared/site/case-study/OverviewIntro.tsx`                      | Dark colours through CSS classes, not JS (C)                    |
| `app/shared/layout/nav-tone.ts`                                     | Re-read on theme change, cheaper scroll reads (C)               |
| `app/shared/motion/reveal/appear.tsx`                               | Observer only for in-view triggers (C)                          |
| `app/shared/motion/hooks/use-media-query.ts` and its copies         | One media-query hook (C)                                        |
| `app/features/landing/components/industry/*`, `shared/site/*`       | New shared pieces from Batch D                                  |
| `app/features/landing/case-study-content/bliv.ts`                   | Split `solution` into `bliv-solution.ts` (A)                    |
| `app/shared/ui/{combobox,dialog,date-picker}/*`                     | Split into smaller files (A)                                    |

## Must Not Change

- Page copy, URLs, route paths, meta tags, structured data and the sitemap.
- Every visible pixel in both themes at 1440 and 390, including colours, spacing, blur, motion timing and scroll behaviour.
- Reduced-motion behaviour (static end state) and keyboard behaviour of the navbar, accordions, carousels and dialogs.
- The theme toggle, the theme preference storage key and the init script.
- Public APIs of `app/shared/ui` components used by the design system.
- Design tokens (no additions, no value changes).

## Out of Scope

Follow-ups reported for later, not built here:

- `LazyMotion` with `m.*` across 55 files (60 KB gz motion chunk).
- Lazy-loading the footer popover and dropdown (56 KB gz Radix).
- Mobile video sources and re-encoding the 1080p and 60 fps hero videos.
- Splitting design-system-only utilities into a second stylesheet.
- Responsive `srcset` for the 40+ webp files over 100 KB.
- The `fx-hero-bg` 1.8 s fade on `/` (possible LCP delay; any change is visual).
- A pause control for auto-moving marquees (WCAG 2.2.2).
- Navbar `backdrop-blur-8xl` and footer form blur reduction.
- Product questions: breadcrumbs and placeholder pages in the sitemap, the simulated footer form submit, the shared `og/home.jpg` on three industry pages.
- The `shared/ui` and `shared/motion` import cycle, and the two similarly named folders.
- The design-system showcase pages (`app/features/design-system`) except counts.

## Related

- Spec 014 (SEO, SSR and performance), spec 012 (site motion library), spec 018 (font consolidation), spec 019 (colour palette, dark mode).

## Reopened Scope

### Reopened 2026-12-24: Batch E

The approver-side owner asked for every Batch E item to be built. Decisions: footer form stays a flagged placeholder (no code change); placeholder pages leave the sitemap; each industry page gets its own og image cropped from its hero; blurs are lowered to the nearest existing blur token; `scrollbar-gutter` is added; marquees get a pause button; the hero fade is shortened if measuring shows an LCP delay. Items in "Out of Scope" above are now in scope except the footer form and the design-system showcase pages. Same rules apply: no change to copy, URLs or tokens without asking first; visible changes show before and after screenshots; each item is measured and reverted if it does not help. Batch E is delivered as batches E1 (SEO and content), E2 (bytes: LazyMotion, lazy footer popover, CSS split), E3 (assets: video, srcset), E4 (visible changes), E5 (layering).
