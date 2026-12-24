# Tasks: Codebase audit and refactor (marketing site)

Each item references the Acceptance Criterion (AC#) it satisfies. Check items off as they land.

## Setup

- [x] Spec approved by the user on 2026-12-23 ("start"); BQ1 still open, cache-header task waits for it (AC3)
- [x] `npm run build`, serve on port 4180 (restart after every rebuild), baseline screenshots for 12 pages x light/dark x 1440/390 into the scratchpad (AC1)
- [x] Playwright metrics script (scratchpad, not committed): LCP, CLS, long tasks, observer count on `/`, `/industries/healthtech`, `/case-studies/bliv`, mobile profile; record in `plan.md` Baseline (AC3, AC9)
- [ ] Stop the 4180 server when the run is done

## Flows

Every batch ends with: `npm run typecheck`, `npx eslint app e2e`, `npx prettier --check app e2e specs scripts`, `node .claude/skills/design-token-audit/scripts/audit.mjs --changed`, rebuild, restart 4180, screenshot diff, `E2E_BASE_URL=http://localhost:4180 npx playwright test e2e/specs/landing`, stop the server, log in `plan.md` (AC1, AC12).

### Flow: Batch A, safe cleanup (AC2)

**Dev Notes**

- File refs: see `plan.md` Findings, Batch A.
- Constraints: re-grep every export and asset name (including template-string paths) before deleting `[Source: plan.md#risks--mitigations]`.

- [x] Delete `shared/lib/schemas/phone.ts` and the unused exports listed in `plan.md`
- [x] Delete the unused `public/` files listed in `plan.md`
- [x] Split `bliv.ts` into `bliv.ts` and `bliv-solution.ts`
- [x] Split `combobox.tsx`, `dialog.tsx`, `use-date-picker.ts` (hook and component behaviour unchanged)
- [x] Check: `wc -l` over `app` shows no file over 350 apart from `glyphs.tsx` and `karpa.ts`
- [x] Test strategy: typecheck, build and the screenshot diff catch broken imports; design-system e2e covers the split `ui` files

### Flow: Batch B, bytes and network (AC3, AC4, AC5)

**Dev Notes**

- File refs: `app/layouts/root/RootLayout.tsx`, `app/root.tsx`, `app/layouts/root/links.ts`, the six route files, `app/shared/styles/*.css`, image components listed in `plan.md`.
- Notes from previous flow: Batch A removes `copyWithToast`, the only `toast` helper that could be called from a marketing path.

- [x] Move `Toaster` and `NuqsAdapter` to the design-system route
- [x] One shared font-preload `links()` for the marketing layout; add the missing routes
- [x] Limit the Tailwind scan to `app/`
- [x] `loading="lazy"` and `decoding="async"` on the below-fold images listed; width and height where missing; keep `fetchPriority="high"` on each LCP image
- [x] `prefetch="intent"` on navbar and footer links; ~~`preconnect` for `player.vimeo.com`~~ skipped: Vimeo loads only on click
- ~~[ ] Cache headers~~ waiting on BQ1 (not done): Cache headers for `/fonts`, `/images`, `/videos` only if BQ1 says the deploy does not already do it
- [ ] Re-run the manifest byte totals and compare with the baseline
- [ ] Test strategy: manifest sums, built HTML attribute check, e2e

### Flow: Batch C, runtime fixes (AC6, AC7, AC8, AC9)

**Dev Notes**

- File refs: see `plan.md` Findings, Batch C.
- Constraints: shared media hook keeps the server value `false`; `OverviewIntro` takes dark colours from CSS, not `useResolvedTheme()`.

- [x] Pause `HeroLoopCard` loops off-screen (hidden tabs already stop rAF)
- [x] Add e2e (page object) for the hero loop pause
- [x] `OverviewIntro` dark colours through classes or CSS variables; check the built HTML with `wa-theme=dark`
- [x] `nav-tone` re-reads on theme change (cheaper scroll reads deferred: no measurement shows a need)
- [x] Add e2e (page object) that the navbar tone follows the theme toggle
- ~~[ ] `Appear`: observer only for in-view triggers~~ reverted: observed elements 43/16/13/65 to 43/16/13/63, no measurable help
- [x] Collapse the `matchMedia` hooks onto `useMediaQuery` (`shared/lib/use-media-query.ts`, stable subscribe per query); one reduced-motion source
- [x] Smaller items: `use-order-flow-step` timer list no longer grows; `PanelAccordion` reads the media query from a hook, not per scroll frame. Not done (no correctness risk or no measurement): `ScrollFolderDrop` clock (already gated by visibility), `use-replay-cycle`, `SiteNavLinks` effect, `robot-scene` pointermove, scroll-lock gutter (visible change), `LogoWall` tick
- [ ] Test strategy: new e2e, landing e2e, before and after observer and long-task counts

### Flow: Batch D, reuse (AC10)

**Dev Notes**

- File refs: see `plan.md` Findings, Batch D.
- Constraints: copy class strings byte for byte; a shared piece needs 3 or more call sites.

- [x] `CaseStudyStack`; move `caseStickyTop` out of `IndustryShell`
- [x] `SectionIntro` (four sites with the same title and lead pair)
- [x] `OpenScrim` (three sites). The near-copy of `CardScrim` stays: its gradient stops differ, so folding it would change pixels
- [x] `SubpageSection`
- [x] Dark logo-filter constant; `externalLinkProps()` (three nav sites with the same spread)
- ~~[ ] `HeroCtas`~~ skipped: the six sites differ in classes and props, a shared piece would not read cleaner
- [x] `BackgroundVideo` into `VideoLoop`
- ~~[ ] Hard-coded copy into content files~~ not done: copy moves are a content decision, listed as a follow-up
- [ ] Test strategy: screenshot diff and landing e2e; compare built HTML class strings for one page per pattern

### Flow: Batch E, bigger and visible items (reopened 2026-12-24)

**Dev Notes**

- Decisions: see `spec.md` Reopened Scope. Each item is measured and reverted if it does not help.

- [x] Sitemap lists built pages only (placeholders out); e2e asserts it
- [x] Own og image per industry page (screenshot of each hero, 1200x630)
- ~~[ ] Footer form submit~~ left as a flagged placeholder (decision: no code change)
- [x] Footer popover loads on first reach (`FooterNavPopover` lazy chunk): `/` JS 987,867 to 920,660 B
- ~~[ ] `LazyMotion` with `m.*`~~ built across 46 files, measured, reverted: raw JS -2 KB, gzip +1 KB
- ~~[ ] Design-system CSS split~~ measured, not done: excluding the design-system sources saves 1.1 KB gz (66.5 to 65.4), the 13 KB estimate was wrong
- [x] Phone-sized case-study videos (960px, 30 fps, CRF 23) for four files, picked by `VideoLoop` `mobileSrc`; originals untouched
- [x] 800px `srcset` for 11 case-study pictures through `CaseImg`
- [x] Hero fade 1.8 s to 900 ms (median mobile LCP 2204 to 1604 ms on the same build)
- [x] Navbar blur 200px to 80px (`backdrop-blur-6xl`), footer form 68px to 40px (`backdrop-blur-3xl`); frame time on scroll 50-66 ms to 33 ms in the test browser
- [x] `scrollbar-gutter: stable` set on `html` only while a menu or lightbox locks the scroll (an always-on gutter shifted every layout in the test browser and would leave a strip on short pages)
- [x] `Marquee` Pause / Play button (`pausable`, default on; hidden under reduced motion)
- [x] `shared/ui` no longer imports `shared/motion` (`HeightCollapse`, `PlusMinusIcon` moved to `shared/ui/motion`); lint rule keeps it that way
- [x] Test strategy: screenshot diff (navbar, footer form and marquee regions change on purpose), e2e (new marquee pause test), bytes before and after

## Other Tests

- [ ] Unit: none needed; no new logic outside components and hooks
- [ ] Integration: none

## Deep Regression Pass (before shipping)

Uses my own 4180 build only. Synthetic data only; the footer form is already simulated and sends nothing.

- [ ] Functional pass plus inverse: every Must Not Change item still behaves as before (copy, URLs, meta, structured data, sitemap, theme toggle)
- [ ] Break-it pass: keyboard-only through the navbar, accordions, carousels; rapid theme toggling; resize 390 to 1440
- [ ] Error and log check: no new console errors or warnings on the 12 pages
- [ ] Resource check: observers and listeners do not grow after scrolling a page top to bottom twice
- [ ] Overlays: open and close the mobile menu, lightbox, footer popover repeatedly; scroll lock released
- [ ] Performance check: metrics against the Baseline, no new long tasks
- [ ] Findings logged in `plan.md` Delivery Log

## Docs / Cleanup

- [ ] Add a dated note to spec 012 only if a motion hook API changes
- [ ] Remove scratchpad scripts from consideration; nothing temporary is committed

---

If a task turns out unnecessary, strike it through with a one-line reason instead of deleting it: `~~[ ] task~~ — skipped: reason`.
