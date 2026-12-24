---
review: draft # draft | eng-reviewed | design-reviewed (the spec's lifecycle lives in spec.md's status, not here)
---

# Plan: Codebase audit and refactor (marketing site)

## Approach

Measure first, change in small batches, and prove each batch with the same four checks: static gates (typecheck, eslint, prettier, token audit), screenshot diff in both themes and two widths, the landing e2e suite, and a before/after number for whatever the batch claims to improve. Batches are ordered by impact over risk (A, B, C, D) and none depends on another, so any can be dropped or reverted alone.

## Alternatives Considered

| Option                                          | Why not chosen                                                                          |
| ----------------------------------------------- | --------------------------------------------------------------------------------------- |
| One large refactor PR                           | Cannot be reviewed or reverted piece by piece, and a visual regression is hard to trace |
| Add Lighthouse or knip as dev dependencies      | The rules say no new dependency without asking; Playwright plus grep covers the need    |
| Start with `LazyMotion`                         | Biggest single byte win but touches 55 files; moved to follow-ups until A to D are done |
| Rewrite the motion library or move off Tailwind | Not justified by the audit; the code is healthy                                         |

## Architecture / Data Model Notes

- Batch B moves `Toaster` and `NuqsAdapter` out of the root. The design-system route is the only consumer (crud, search, toast helpers), so it mounts both. Verify that `shared/lib/clipboard.ts` `copyWithToast` is removed in Batch A first, since it is the only helper that would call `toast` on a marketing path.
- Batch C replaces JS-chosen colours in `OverviewIntro` with `dark:` classes. `ScrollFillText` takes colours as inline values, so it needs CSS variable support (`var(--...)` already works) with the dark values set through `[data-theme='dark']` custom properties on the heading, not through `useResolvedTheme()`.
- Batch C `nav-tone`: subscribe to the same theme store the toggle uses, so a theme change schedules one read.
- Batch D moves a class string only after copying it byte for byte; the screenshot diff plus a DOM class-string comparison (grep of the built HTML for the section) confirm it.

## Risks & Mitigations

| Risk                                                            | Likelihood | Mitigation                                                                                                |
| --------------------------------------------------------------- | ---------- | --------------------------------------------------------------------------------------------------------- |
| A deleted export or asset is used through a template string     | Medium     | Grep for the base name and for `${...}` paths; the build, typecheck and e2e run after each deletion batch |
| Moving `Toaster` removes toasts from a marketing flow           | Low        | Grep shows no marketing `toast(` call; e2e covers the footer form                                         |
| Hook consolidation changes the SSR snapshot (`null` vs `false`) | Medium     | Keep the shared hook's `false` server value; test reduced-motion and mobile on first paint                |
| Pausing hero loops changes how the first frame looks            | Low        | Screenshot diff at the first frame; loops resume on re-entry                                              |
| Screenshot noise from the hero video frame                      | Certain    | Documented exception; compare everything else                                                             |
| Cache headers break asset updates                               | Low        | Only fingerprinted `/assets` is immutable today; gated on BQ1                                             |

## Review Sign-off

| Review        | Reviewer | Verdict | Date | Notes                                     |
| ------------- | -------- | ------- | ---- | ----------------------------------------- |
| Eng review    |          |         |      |                                           |
| Design review |          |         |      | (omit row if no UI/design-system surface) |

## Dependencies & Sequencing

A, then B, then C, then D. A removes dead code that would otherwise be refactored. B's font `links()` hoist must precede any per-route preload edits. D's `SubpageSection` should land after C's `OverviewIntro` change so the dark classes are written once.

## Open Questions

- [ ] BQ1 in `spec.md`: how are static files cached on the live deploy?
- [ ] Who is the approver for this spec?

## Findings

Ranked tables from the 2026-12-23 audit. Estimates were not profiled; everything else was read from code or measured from the build.

### Batch A: cleanup

- Dead files and exports: `shared/lib/schemas/phone.ts`; `shared/lib/clipboard.ts:44` `copyWithToast`; `shared/lib/dates.ts:31,36`; `shared/lib/reportError.ts:9`; `shared/lib/schemas/auth.ts:35,37,45`; `shared/lib/schemas/form-helpers.ts:3`; `shared/ui/date-picker/utils.ts:84`; `shared/ui/phone-input/format-helpers.ts:59`; `shared/ui/table/tanStackTableSelection.tsx:56`; `shared/ui/dialog/constants.ts:57`; `shared/ui/avatar/constants.ts:5`; `shared/ui/tooltip/constants.ts:5`; `shared/ui/crud/crud-mobile-list.tsx:82`; `landing/industry-types.ts:31`; `edtech-content.ts:18` alias. Each is re-grepped across `app/`, `e2e/`, `scripts/` and configs before deletion.
- 36 unused glyphs in `shared/ui/icons/glyphs.tsx` are generated: prune through `sync-icons.mjs` only if the script supports it; otherwise leave.
- Unused files in `public/` (about 2.2 MB): `images/auth/auth-professionals.png`, `auth-pattern.png`, `onboarding-bg.png`, `auth-avatars.png`, `images/card/card-cover.png`, `images/illustrations/csd-workflow-bg.svg`, `under-maintenance.svg`, `services-hero.webp`.
- Over-limit files: `bliv.ts` 365 (split `solution`, lines 190-351), `combobox.tsx` 381 (extract handlers at 168-225 and menu at 318-370), `dialog.tsx` 329 (move the 8 small parts at 228-329), `use-date-picker.ts` 328 (extract input handlers 257-300 and selection logic 93-190).

### Batch B: bytes and network

- `RootLayout.tsx:24` `<Toaster />` (50 KB raw, 15 KB gz) and `root.tsx:3,13` `NuqsAdapter` mounted for every route.
- Six identical font-preload `links()` in `routes/{ai,case-study,landing,healthtech,edtech,proptech}.tsx`; `our-work`, `privacy-policy`, `coming-soon`, `not-found` have none. Shared base is `app/layouts/root/links.ts`.
- Tailwind auto-scans `specs/**` and `public/**/*.svg` (stray rules `bg-primary-650`, `h-124`).
- Eager below-fold images: `HealthtechCapabilitiesSection.tsx:13`, `ShowcasePanel.tsx:29`, `NetworkCard.tsx:60`, `WhyStaunchSection.tsx:19`, `PanelAccordion` and `ScreenCycle` frames, `EdtechHeroSection.tsx:74`, hidden reel images in `LogoWall.tsx`.
- No `prefetch` on any `<Link>` in layouts, landing and shared/site. No `preconnect` for `player.vimeo.com`.
- No `Cache-Control` for pages; `/fonts`, `/images`, `/videos` are served by an `express.static` without `maxAge` (`@react-router/serve/dist/cli.js:116-121`).

### Batch C: runtime

| #   | Finding                                                                                  | Files                                                                                                                                                         |
| --- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Hero loops never pause (`animate={undefined}` does not stop `motion-dom` animations)     | `hero-loop/HeroLoopCard.tsx:11-27`, `LoopMotionBox.tsx:27-45`                                                                                                 |
| 2   | `OverviewIntro` JS colours flash light on dark SSR                                       | `shared/site/case-study/OverviewIntro.tsx:28-37`, `lib/theme.ts:84`                                                                                           |
| 3   | `nav-tone` ignores theme changes; scroll cost (`elementsFromPoint` + `getComputedStyle`) | `shared/layout/nav-tone.ts:66-125`                                                                                                                            |
| 4   | `Appear` always creates an observer                                                      | `shared/motion/reveal/appear.tsx:79`                                                                                                                          |
| 5   | `matchMedia` hook copied 5 times; two `useReducedMotion` sources; inline `subscribe`     | `use-media-query.ts`, `use-mobile.ts`, `fan-carousel.tsx:28-46`, `scroll-stage-3d.tsx:28-40`, `use-fine-pointer.ts`, `shared/ui/motion/use-reduced-motion.ts` |
| 6   | Folder-drop clock runs for the whole track                                               | `scroll/scroll-folder-drop.tsx:84-98`                                                                                                                         |
| 7   | Timer array grows unbounded; 3 observers per card                                        | `use-order-flow-step.ts:28-35`, `use-replay-cycle.ts:19-21`                                                                                                   |
| 8   | `matchMedia` on every scroll frame                                                       | `reveal/panel-accordion.tsx:223`                                                                                                                              |
| 9   | Parent state synced by effect                                                            | `SiteNavLinks.tsx:20-22`                                                                                                                                      |
| 10  | Unthrottled `pointermove` projection                                                     | `ai/hero/robot/robot-scene.ts:171-189`                                                                                                                        |
| 11  | Scroll lock shifts layout (no scrollbar gutter)                                          | `use-menu-drop-behavior.ts:25`                                                                                                                                |
| 12  | Hidden logo reel loads eager; each tick re-renders all slots                             | `LogoWall.tsx`, `LogoReelSlot.tsx`                                                                                                                            |

### Batch D: reuse

| #   | Pattern                                 | Call sites                                                                                                                                                               |
| --- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | `CaseStudyStack` (RecedeStack of cards) | `IndustryShell.tsx:100-108`, `PageCasesSection.tsx:49-60`, `HealthtechCasesSection.tsx:18-28`, `AiCasesSection.tsx:39-47`                                                |
| 2   | `SectionIntro` (h2 + p `Appear`)        | `ServeSection`, `PageCasesSection`, `ProptechSolutionsSection`, `EdtechSolutionsSection`, `AiCasesSection`, `HealthtechCapabilitiesSection`, `HealthtechShowcaseSection` |
| 3   | `OpenScrim`                             | `ComplianceCard.tsx:60-63`, `EdtechSolutionCard.tsx:95-99`, `OpportunityCard.tsx:129-135`                                                                                |
| 4   | `SubpageSection` shell                  | `FaqSection.tsx:21`, `SiteNotFoundPage.tsx:19`, `ComingSoonPage.tsx:18`, `PrivacyPolicyPage.tsx:9`                                                                       |
| 5   | `HeroCtas`                              | 4 industry heroes, `HeroSection.tsx`, `IndustryShell.tsx`                                                                                                                |
| 6   | Dark logo-filter constant               | `LogoReelSlot.tsx:12`, `CaseStudyCard.tsx:80`, `ShowcasePanel.tsx:31`, `HeroPress.tsx:17`                                                                                |
| 7   | `externalLinkProps()`                   | `SiteNavLinks.tsx:49`, `SiteMobileMenu.tsx:95`, `FooterNavLinks.tsx:95`, `CaseStudyCard.tsx`, `FeaturedCard.tsx:63`                                                      |
| 8   | `BackgroundVideo` into `VideoLoop`      | `landing/components/BackgroundVideo.tsx`, `shared/motion/media/video-loop.tsx`                                                                                           |

## Baseline

Required: performance work. Captured before any code change (Phase 2 step 2) and written here.

| What                                                  | Method (repeatable)                                                                   | Before                                      | Date       |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------- | ---------- |
| Route JS gz: `/`, healthtech, case-study, ai, privacy | Sum of manifest imports in `build/client/assets/manifest-*.js`, gzip each chunk       | 227, 232, 219, 246, 112 KB                  | 2026-12-23 |
| Root CSS                                              | `ls -l`, `gzip -c` on `build/client/assets/root-*.css`                                | 454,612 B raw, 66,499 B gz                  | 2026-12-23 |
| LCP, CLS, long tasks on 3 pages                       | Playwright mobile profile, 4x CPU, slow 4G, `PerformanceObserver`                     | to be captured                              |            |
| Screenshots, 12 pages x 2 themes x 2 widths           | `node scripts/screenshot-pages.mjs --widths 1440,390 --theme light\|dark --out <dir>` | to be captured (baseline dir)               |            |
| Landing e2e                                           | `E2E_BASE_URL=http://localhost:4180 npx playwright test e2e/specs/landing`            | 110 passed, 1 known flaky (`ai.spec.ts:53`) | 2026-12-23 |

## Release Gate

| Gate                                                           | Status  | Evidence | Date |
| -------------------------------------------------------------- | ------- | -------- | ---- |
| All Acceptance Criteria met                                    | pending |          |      |
| No regression; every Must Not Change item unchanged            | pending |          |      |
| Deep regression pass clean (see tasks.md)                      | pending |          |      |
| No secrets, keys, or credentials in the diff                   | pending |          |      |
| (UI) Accessibility scan clean at mobile and desktop widths     | pending |          |      |
| (UI) Mobile network check: no hidden or oversized assets load  | pending |          |      |
| (UI) Overlays and scroll lock clean after repeated open/close  | pending |          |      |
| Screenshot diff identical in light and dark at 1440 and 390    | pending |          |      |
| Byte totals lower than baseline on `/`, healthtech, case-study | pending |          |      |
| Typecheck, eslint, prettier, token audit clean                 | pending |          |      |

## Requirement Traceability

| AC#  | Test                                                               | Result  | Date       |
| ---- | ------------------------------------------------------------------ | ------- | ---------- |
| AC1  | Screenshot diff, all batches                                       | pending |            |
| AC2  | `wc -l` check and unused-export grep after Batch A                 | passed  | 2026-12-23 |
| AC3  | Manifest byte totals after Batch B                                 | passed  | 2026-12-23 |
| AC4  | Route `links()` check after Batch B                                | passed  | 2026-12-23 |
| AC5  | Built HTML `loading` and `fetchpriority` check                     | passed  | 2026-12-23 |
| AC6  | `e2e/specs/landing/home.spec.ts` hero loop pause test (new)        | passed  | 2026-12-24 |
| AC7  | Built HTML for `/case-studies/bliv` with `wa-theme=dark`           | passed  | 2026-12-24 |
| AC8  | `e2e/specs/landing/navbar.spec.ts` tone follows toggle test (new)  | passed  | 2026-12-24 |
| AC9  | Playwright observer count on `/` before and after                  | passed  | 2026-12-24 |
| AC10 | Screenshot diff and landing e2e after Batch D                      | passed  | 2026-12-24 |
| AC11 | Delivery Log entries for any reverted change                       | passed  | 2026-12-24 |
| AC12 | Check commands after every batch                                   | passed  | 2026-12-24 |
| AC13 | `git diff` shows no `package.json` dependency or `tokens/*` change | passed  | 2026-12-24 |

## Delivery Log

### 2026-12-23: audit and spec

Phase 1 audit done (read-only): three reviews of structure and duplication, React and runtime, and SSR and assets, plus measurements from the existing build. Agent claims on `Toaster`, `NuqsAdapter` and dead code were spot-checked against the source. No app code changed. Scope decisions are in `spec.md` Clarifications.

### 2026-12-23: baseline and Batch A

Baseline captured on the build of `b2a7c67`. Transfer on mobile (uncompressed bytes): `/` JS 1.04 MB, CSS 455 KB, images 3.1 MB, media 0.9 MB, 126 requests; healthtech JS 1.04 MB, images 2.0 MB, 114 requests; bliv JS 1.02 MB, media 2.7 MB, 72 requests. Observer counts: IntersectionObserver 9, 5, 2.

New finding: healthtech has **CLS 0.473** on mobile while scrolling (the other two pages are about 0). Not in the audit; look at it in Batch B or C (likely an image or section without reserved size).

Batch A done (AC2). Removed `phone.ts`, 18 unused exports, the `crud-mobile-list` component (kept `crudCellValue` in `crud-cell-value.ts`), the `EDTECH_PAGE_CASES` alias, and 8 unused `public/` files (2.2 MB). Split `bliv.ts` 365 to 197 + `bliv-solution.ts` 167 + `bliv-image.ts`, `dialog.tsx` 329 to 199 + `dialog-parts.tsx` 131, `use-date-picker.ts` 328 to 266 + `use-date-picker-input.ts` 115, `combobox.tsx` 381 to 297 + `combobox-menu.tsx` 100 + `use-combobox-handlers.ts` 104. Left as documented: `glyphs.tsx` (generated), `karpa.ts` 333 (data file), design-system sections. The 36 unused glyphs and `public/images/avatar/unknown.png` (its `UNKNOWN_SRC` constant was unused) are left for follow-up.

Evidence: typecheck, eslint and prettier clean, token audit 0 errors. Screenshots: every `full.png` is identical to the baseline at 1440 and 390 in light and dark; the `pinned-*` shots that differ (healthtech compliance stage, karpa step 2) differ the same way between two runs of the same build, so they are animation timing, not a change. E2E (landing + design-system + seo): 134 passed, 0 failed.

### 2026-12-23: Batch B

Done (AC3, AC4, AC5). `Toaster` and `NuqsAdapter` now mount in `DesignSystemPage` only. One `links()` in `layouts/marketing/links.ts` (re-exported by `MarketingLayout`) replaces six copies. Tailwind scan limited to `app/`. `loading="lazy"` and `decoding="async"` on six below-fold images. `prefetch="intent"` on navbar and footer links. Skipped: `preconnect` to Vimeo (loads only on click) and cache headers (waiting on BQ1).

Evidence (mobile, 4x CPU, 1.6 Mbps, median of 3): JS on `/` 1,035,584 to 987,394 B (-48 KB), healthtech 1,041,259 to 993,101, bliv 1,019,795 to 971,515; CSS 454,612 to 453,857 B (only stray classes from docs removed; variant forms such as `md:text-200` still present); healthtech requests 114 to 110, images 2.05 to 2.03 MB. LCP and long-task differences are within run-to-run noise. Healthtech CLS stays 0.47 (fixed in Batch C).

Screenshots: every `full.png` identical to a baseline build of the same commit in light and dark at 1440 and 390. The first `base-*` shots of `home/390` and `ai/390` differ from every later run (the headline in the compliance card was 36px there and is 40px in all later runs, including the baseline code), so they were re-shot from a throwaway build of `b2a7c67`; against those, Batch B is identical. Typecheck, eslint and prettier clean; token audit 0 errors (warnings are old arbitrary values in files this batch touched for `loading`). E2E (landing + design-system + seo): 134 passed, 0 failed, so the design-system page still renders and toasts.

### 2026-12-24: Batch C and Batch D

Built and verified together after one rebuild (the first scratchpad was lost in a restart, so baselines were re-shot from a throwaway build of `b2a7c67`).

Batch C (AC6 to AC9): `LoopMotionBox` drives its loops with controls and pauses them off screen (probe: the old build keeps changing opacity and transform off screen, the new one freezes and resumes); `OverviewIntro` takes its dark colours from CSS variables (built HTML is the same for both themes, the look comes from `dark:` classes); `nav-tone` re-reads when the theme changes; the scroll-pill stage moves with `transform` and container units instead of `left` and `top`. Five `matchMedia` copies now sit on one `useMediaQuery` (stable `subscribe` per query), one reduced-motion source; `PanelAccordion` no longer calls `matchMedia` per scroll frame; the order-flow timer list stays one cycle long. New e2e through page objects: hero loop pauses (fake clock), navbar tone follows the toggle (fails on the old build). Reverted: `Appear` observer gating (observed elements 43/16/13/65 to 43/16/13/63, not worth it).

Evidence: healthtech mobile CLS 0.529 (baseline build) to 0.000; pill geometry before and after differs by at most 0.1px over 1,512 samples; JS and request counts unchanged from Batch B.

Batch D (AC10): `CaseStudyStack` (4 sites), `SectionIntro` (4), `OpenScrim` (3), `SubpageSection` (4), `DARK_LOGO_FILTER` (4), `externalLinkProps` (3), `BackgroundVideo` now wraps `VideoLoop`, three direct `motion/react` `useReducedMotion` calls moved to the shared hook. Skipped: `HeroCtas` (sites differ), the `CardScrim` fold (gradient stops differ), copy into content files.

Regression found and fixed: the first Batch C+D screenshots showed the hero loop card missing on `home` when motion is off. The loop and settled branches of `LoopMotionBox` shared one element, and switching from looping to settled left it hidden. Each branch now has its own `key`. After the fix every `home` screenshot is identical to the baseline in both themes.

Screenshots (light and dark, 1440 and 390, all 12 pages): every `full.png` identical to the baseline build except the `home` card above, fixed and re-shot. Pinned shots are animation-timing noise as before. E2E (landing + design-system + seo, now 135 tests): all passed; `ai.spec.ts:53` (known flaky robot test) failed once under load and passed on re-run, 3 of 3 and on the baseline build. Typecheck, eslint and prettier clean, token audit 0 errors, no `package.json` or `tokens/*` change.

---

Before shipping: every Release Gate row above is `passed` or `waived`, and every Acceptance Criterion in `spec.md` has at least one Delivery Log entry evidencing it. Then set `spec.md`'s status to `human-review`. Only the named approver moves it to `done`.

### 2026-12-24: Batch E

Built on the 4180 production build. Items and results:

- **Sitemap and og images:** placeholders removed from the sitemap; healthtech, edtech and proptech each have their own 1200x630 og image. SEO e2e asserts the placeholders are absent.
- **Footer form:** left alone on purpose; it still simulates a submit (`window.setTimeout`). Flagged for a product decision.
- **Footer popover lazy-loaded:** `/` JS 987,867 to 920,660 B raw.
- **Measured and reverted:** `LazyMotion` with `m.*` (raw -2 KB, gzip +1 KB, not worth 46 files); design-system CSS split (saves 1.1 KB gz, not the 13 KB estimated).
- **Phone videos:** four case-study videos re-encoded for phones (960px, 30 fps, CRF 23); bliv hero 2.29 MB to 0.66 MB, karpa hero 0.85 to 0.49 MB, instashowing hero 1.89 to 1.50 MB, bliv solution-6 0.77 to 0.45 MB. A phone viewport loads `hero-mobile.mp4`, desktop the original (checked with `currentSrc`).
- **800px srcset:** 11 case-study pictures. A DPR 3 phone still picks the large file (390 x 3 = 1170 px wide); DPR 1 to 2 picks the small one.
- **Hero fade 1.8 s to 900 ms:** median mobile LCP 2204 to about 1604 ms.
- **Blur:** navbar 200px to 80px, footer form 68px to 40px; software-render scroll frame 50-66 ms to about 33 ms.
- **Scroll lock:** `scrollbar-gutter: stable` is set only while a menu or lightbox locks scroll. An always-on gutter shifted layouts, so it was dropped. The test browser has overlay scrollbars, so the layout shift itself could not be reproduced; only the style being set and removed was checked.
- **Marquee Pause / Play button:** new, on by default, hidden under reduced motion. New e2e passes (it had to scroll the strip into view; the first run failed for that reason).
- **Layering:** `HeightCollapse` and `PlusMinusIcon` moved to `shared/ui/motion`; ESLint now forbids `shared/ui` importing `shared/motion`.

Checks: typecheck, eslint and prettier clean; token audit shows no errors (info-level arbitrary-unit notices only); e2e landing, design-system and seo: 136 passed, then the healthtech spec 15 of 15 after the page-object fix.

Screenshot diff against the baseline (light and dark, 1440 and 390): differences only in the navbar band and the footer form band (blur values changed on purpose). On mobile karpa and homebldr, other boxes differ: the hero video (a different frame of a playing video, and the re-encoded phone file) and the 800px picture variants (different resampling of the same image). The page layout is unchanged. Not verified: video quality at 960px on a real phone, scroll-lock shift with classic scrollbars, real-device frame rate.

Harness note: the same build can give different `home/390` and `ai/390` full-page shots between runs (a headline flips between 36 and 40 px), so a single such difference is treated as noise.

Transferred bytes on 4180 (iPhone 13 profile): `/` JS 925,885 B.
