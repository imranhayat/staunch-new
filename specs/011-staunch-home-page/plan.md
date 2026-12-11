---
review: draft # draft | eng-reviewed | design-reviewed
---

# Plan: Staunch marketing home page

## Approach

Build in the existing React Router + Tailwind v4 stack. Visuals come from Figma data, never guessed: where data is missing (seat limit), that section waits. Re-skin through a scoped token layer (`[data-site='staunch']`) so existing DS components inherit the Figma palette without touching generated DS files or dashboard defaults. Add explicit Button variants only where Figma's shape differs. Page content is a typed constants file; sections are small components under `app/features/landing/components/`, with Healthtech/Proptech/Edtech sharing one `IndustrySection`. Motion uses `motion` with the Figma-exported timelines; CSS handles simple hovers. Verification is an automated Playwright + pixelmatch diff against Figma exports, run only after the user approves starting the dev server.

## Alternatives Considered

| Option                                    | Why not chosen                                                                      |
| ----------------------------------------- | ----------------------------------------------------------------------------------- |
| Edit `ds-tokens.css` to the Figma palette | Generated file, and would re-skin the dashboard                                     |
| Figma-exported HTML/CSS                   | Absolute positioning, not responsive, no tokens or reuse; conflicts with repo rules |
| Replace `/` with the page                 | Risks the auth redirect; can follow later                                           |
| CSS-only motion                           | More hand-written translation of the 6s timeline; `motion` approved                 |
| Use screenshots as assets                 | Forbidden by the Figma-to-code workflow and bad for quality                         |

## Architecture / Data Model Notes

- `data-site="staunch"` is set on `MarketingLayout`'s root; fonts are applied through `--font-heading`/`--font-body` overrides inside the scope.
- Imports flow `shared → features → routes/layouts`. `MarketingLayout` (layouts) composes feature page in `routes/landing.tsx`; the feature never imports `layouts`.
- Hero loop: one `HeroLoopCard` with a single 6s timeline driving three cards via shared `times` arrays.
- Assets: raster photos exported as AVIF/WebP with explicit width/height; logos/icons as SVG; Edtech illustration as one asset.

## Risks & Mitigations

| Risk                                                         | Likelihood | Mitigation                                                                          |
| ------------------------------------------------------------ | ---------- | ----------------------------------------------------------------------------------- |
| Figma rate limit blocks data for ~4.6 days (View seat)       | Occurred   | Build measured sections now; get Dev/Full-seat token or manual exports for the rest |
| Hero/Healthtech videos can't be exported by API              | High       | User supplies MP4/WebM originals                                                    |
| Pixel match on glass blur (BGBLUR 14–200) differs by browser | Medium     | Compare per-section; document residual diff; keep blur values from Figma            |
| Hover/focus/pressed states not designed                      | High       | Derive from DS tokens, list in state matrix, get sign-off                           |
| Font licence/files                                           | Low        | All five families are open-source Google fonts                                      |
| Large Edtech illustration (3,337 vectors)                    | Medium     | Single exported asset                                                               |
| New site tokens contradict design-tokens rule                | Medium     | Approval requested in spec before merge                                             |

## Review Sign-off

| Review        | Reviewer | Verdict | Date | Notes |
| ------------- | -------- | ------- | ---- | ----- |
| Eng review    |          |         |      |       |
| Design review |          |         |      |       |

## Dependencies & Sequencing

1. Foundations (fonts, tokens, layout, route, `motion`). 2. Button variants + showcase. 3. Hero, navbar, logo wall (measured). 4. Remaining sections after Figma data unblocks. 5. Visual diff + QA. Blocks: Dev/Full-seat token or manual exports; video originals; BQ1–BQ4.

## Open Questions

- [ ] Dev/Full-seat token or manual exports for sections 4–12 and Components page states
- [ ] Hero + Healthtech video originals
- [ ] Approver and link targets (BQ1, BQ2)

## Baseline

n/a, new behaviour. Pre-change checks (2026-12-10): `npm run typecheck` passes; `npm run lint` 0 errors / 4 warnings.

## Release Gate

| Gate                                                                                | Status  | Evidence | Date |
| ----------------------------------------------------------------------------------- | ------- | -------- | ---- |
| All Acceptance Criteria met                                                         | pending |          |      |
| No regression; every Must Not Change item unchanged                                 | pending |          |      |
| Deep regression pass clean (see tasks.md)                                           | pending |          |      |
| No secrets, keys, or credentials in the diff (no Figma token in repo)               | pending |          |      |
| (UI) Accessibility scan clean at mobile and desktop widths                          | pending |          |      |
| (UI) Mobile network check: no hidden or oversized assets load                       | pending |          |      |
| (UI) Overlays and scroll lock clean after repeated open/close (nav Sheet, dropdown) | pending |          |      |
| Per-section pixel diff ≤0.5% at 1440, residuals listed                              | pending |          |      |
| Reduced-motion behaviour verified                                                   | pending |          |      |

## Requirement Traceability

| AC#       | Test                                   | Result  | Date |
| --------- | -------------------------------------- | ------- | ---- |
| AC1       | e2e/specs/landing/render.spec.ts       | pending |      |
| AC2       | e2e/specs/landing/visual.spec.ts       | pending |      |
| AC3       | e2e/specs/landing/responsive.spec.ts   | pending |      |
| AC4       | component tests + e2e state shots      | pending |      |
| AC5–AC7   | hook unit tests + reduced-motion e2e   | pending |      |
| AC8–AC9   | e2e/specs/landing/faq-dropdown.spec.ts | pending |      |
| AC10–AC11 | e2e a11y + failed-media test           | pending |      |

## Delivery Log

### 2026-12-10 — Phase 0 and Figma access findings

- Cloned `Staunchglobal/saas-setup@main` (df3502c) to `staunch-new/saas-setup`, branch `feature/staunch-home-page`, `npm ci` ok, baseline typecheck/lint recorded above.
- Figma MCP (View seat, Pro): rate-limited after 7 screenshots. REST API (same seat): rate-limited after 3 node calls (`x-figma-plan-tier: pro`, `x-figma-rate-limit-type: low`, `retry-after` ≈ 399,900s ≈ 4.6 days). Obtained and saved: hero, navbar, logo wall node JSON.
- Measured values from that JSON are used for the hero, navbar and logo wall; nothing is guessed for other sections.

## Appendix A — Hero measured values (REST, 2026-12-10)

- Hero 1440×914, fill image + `#170035`@20%; waves image 1623×914 at x -92.
- Text block at (97,251), 627 wide: H1 Inter Tight 500 68/80 ls -2 white; sub Inter 400 20/28 ls -0.25 white (601 wide; 12px gap below the H1, 24px between copy and button row); button row gap 16.
- Primary button 245×52, pad 14/24, r8, `#7137fb`, background blur 40, DM Mono 500 16/24 ls -0.25 uppercase white.
- Secondary button 141×52 (row-stretched), pad 10/16, r8, `#fff`@14%, stroke `#4a4a4a` 1, background blur 14, DM Mono 500 14/20 uppercase white.
- Loop cards at (716,466), 240×200, r24, `#fff`@10%, stroke `#fff`@10%, blur 20, padding 24. Card 1 "0 to MVP" Archivo 500 14/20 + "60 days" Archivo Narrow 700 24/32 `#ffe09f`; 8 vertical lines `#fff`@10% (192×97 at 24,103, gap 8); 6 bars (80/82/56/85/82/82 × 8, right-rounded) gold gradient. Card 2 "Sales Generated" + "$845,294" `#abfe74`, line chart 304×117 stroke 2.4 with gradient area. Card 3 "Active Patients" + "30,000" `#74fee0`, 8 bars 8 wide heights 35/58/74/64/96/92/78/113.
- Navbar: 1400×72 at (20,20), pad 16, r24, `#fff`@4%, stroke `#fff`@10%, blur 200; logo 137×32; links gap 32 DM Mono 500 14/20 uppercase (Our work, HealthTech, PropTech, EdTech); CTA 122×40 pad 10/16 r8 `#fff`@20% "Book a call".
- Logo wall: 1440×260, white; wall 1254×60 at (93,100), 5 slots 182×60 gap 86; each slot a 182×120 reel of two logos.
- Hero loop timing (Figma motion export, 6s): card1 opacity 0→1 @5%, hold to 35%, fade 40%; translateY 200→0 @10%, hold to 30%, →-200 @40%; bars 1–6 scaleX 0→1 starting 11.7/13/14.3/15.7/17/18.3% over ~6.7% each; card2 opacity in @35% out @70%, translateY 200→0 @40%, hold to 60%, →-200 @70%; line trim 0→1 from 41.7% to 56.7%; card3 opacity in @65%, scale/translate 60%→70%, out @100%; bars scaleY 0→1 with translateY offsets 35/58/74/64/96/92/78/113px starting 71.7–79.8% over ~5.8%.

### 2026-12-10 — Foundations, Button variants, hero, navbar, logo wall built

- Added `motion`; five OFL fonts self-hosted in `public/fonts`; `site-theme.css` token scope (approved).
- Button: `site-primary`, `site-glass`, `site-white` variants (`app/shared/ui/button/site-variants.ts`), derived hover/pressed/disabled states listed in the spec state matrix.
- New route `/home` under `layouts/marketing/MarketingLayout` (public, no auth); navbar with mobile Sheet menu; hero with the 6s loop ported from Figma's motion export (`app/features/landing/motion.ts`); logo wall with staggered reel cycle.
- Verification so far (no browser, no dev server): `npm run typecheck` passes; `npm run lint` 0 errors / 4 pre-existing warnings; `npm run build` succeeds; compiled CSS contains the new `site-*` utilities and Button variant rules. **Not verified:** any visual output, hover/focus behaviour, loop timing, responsive layouts, Sheet menu, reduced-motion (all need a running server and your go-ahead).
- Placeholders in place (listed in tasks.md Docs / Cleanup): hero media, client logos, navbar logo, sales-chart line geometry, logo-wall section background pattern; reel timing (3s interval, 0.4s stagger, 0.6s move) and nav hover colour are inferred.

### 2026-12-10 — All 12 sections built from the PDF export

Source: `Home Page 3.pdf` (Figma export, 1440pt wide). Copy, positions and the embedded raster images were extracted from it (`pdftotext -bbox`, `pdfimages`); images ship as WebP under `public/images/landing/`. Figma REST read access also works with the new token and was used for the Components page (Button, Chips, Label, Navbar, Client Logos variants).

Verified at 1440 (screenshot vs PDF render, share of pixels differing by more than 40/255, motion reduced):

| Section          | Diff              |
| ---------------- | ----------------- |
| Hero + logo wall | 1.6%              |
| Featured in      | 9.6%              |
| Healthtech       | 6.3%              |
| Proptech         | 5.6%              |
| Edtech           | 7.4%              |
| Testimonials     | 5.5%              |
| CTA banner       | 2.2%              |
| Team carousel    | 13% (photo crops) |
| FAQ              | 2.5%              |
| Footer           | 3.7%              |

Page height 17,689px, equal to the PDF. No horizontal overflow at 320, 390, 768, 1024, 1440 (Playwright `e2e/specs/landing`, 9 tests pass). `npm run typecheck`, `npm run build` pass; eslint has 0 errors.

Inferred or approximate, to confirm: hover/pressed/focus states of the new buttons, bento and case-study cards; FAQ answers for six of seven questions; footer dropdown options; social links; tablet and mobile layouts; SonarRx, SaferHealth, Homebldr and StellarGRE logos (recovered from PDF renders, not vectors); StellarGRE ribbons (SVG approximation); diagram icons (Phosphor equivalents).

Not available: hero and Healthtech videos (the PDF holds posters only), testimonial video source, form backend.

## 2026-12-10 — States, running carousels and pixel pass

- Per-section diff against the design export at 1440 (pixels differing by more than 40/255): top 1.65, logo wall 1.53, featured 1.03, healthtech 1.66, proptech 2.30, edtech 1.70, testimonials 1.91, CTA 0.95, team 1.22, FAQ 1.55, contact 2.44. Page height 17688 px, equal to the export.
- Case-study overlays now use the angle and stops of the design's overlay layer (63.4deg / 66.5deg, px stops). StellarGRE 13.5 → 1.7, Instashowing 8.5 → 1.9, ScholarDen 3.7 → 1.9.
- Carousels verified moving in Chromium: Team marquee ~40 px/s with pause on hover and focus, drag, seamless wrap, reduced-motion stop; Testimonials autoplay ~5 s with pause on hover and hidden tab, arrow disabled states, reduced-motion stop.
- States added: bento hover/focus, case-card hover scale and focus-within ring, FAQ default/hover/focus/open, footer dropdown open/hover/selected/focus, form focus/invalid/submitting/success, link and social hovers.
- Inferred: testimonial hover ring, footer link hover colour, timeline options, 900 ms submit delay (no backend), tablet/mobile layouts, bento hover quote copy (placeholder in design).
- Not available: hero, healthtech and testimonial video sources (posters only), SVG logos (raster crops), FAQ answers for 6 of 7 questions.
- Verified: typecheck clean, eslint 0 errors, prettier clean, build succeeds, landing e2e 9/9, no horizontal overflow at 320/390/768/1024/1440, 52 Tab stops all show a focus ring.

## 2026-12-11 — Logo and SVG library from the old site

- Source: the old Next.js site (`public/logo`, `public/images`, `public/icons`, `src/assets/icons`). Its logos were React components in `public/logo/svg/*.tsx`, sized by a JS resize hook, with global `<style>` classes inside each SVG.
- Here they are static, SVGO-optimised `.svg` files (ids prefixed per file, bytes about -25%), cropped to their ink bounds, and used through `<img>` (cached, no JS, no hydration). Embedded rasters were removed (`sketch`) or moved to WebP (`services-hero`, 517 KB to 12 KB).
- Layout: `public/logos/{clients,tech,tools,brand,badges,social}`, `public/icons` (service and industry icons) and `public/images/illustrations`. Typed registry in `app/shared/site/logos/` (`CLIENT_LOGOS`, `TECH_LOGOS`, `TOOL_LOGOS`, `BRAND_LOGOS`, `BADGE_LOGOS`, `SOCIAL_LOGOS`, `SERVICE_ICONS`), exported from `@/shared/site`.
- Derived variants: `sonarrx-reverse` (teal mark, white wordmark) and `stellargre-wordmark` (+ `-white`), cropped to the wordmark the design uses.
- Used on the page: navbar logo, Bliv and Fiverr in the logo wall, Bliv, SonarRx, Instashowing, StellarGRE and ScholarDen on the case cards. Section diffs against the design export are unchanged within about 0.25%.
- Logo wall now uses real brand files: SaferHealth, LearnerPass (light and `-dark` variants), FunctionRx (embedded icon shrunk from 1104px to 192px WebP, 1 MB to 18 KB), Karpa (lockup built from the site header, plus `karpa-glyph-white`), BackOps AI and Wizard Bid (transparent WebP) and Cliniloop in place of Sparrowwell. The Healthtech SaferHealth card uses `saferhealth-reverse`.
- Still raster (no vector source): Homebldr, Yahoo Finance, Payoneer.

## 2026-12-11 — Hero and Healthtech videos

- Hero: `0_Woman_Phone_1920x1080.mp4` (5.3 MB, 8.4 Mbps) re-encoded without audio to `public/videos/landing/hero.mp4` (371 KB) and `hero.webm` (180 KB), 1920×1080 at 24 fps, SSIM 0.99 against the source. The existing poster is the first paint.
- Healthtech "Simplify HRT care" card: the 720×900 glow clip replaces the still glow image, `network-glow.mp4` (358 KB) and `.webm` (282 KB). Same 4:5 ratio as the card slot, so no crop change.
- Both play only while in view and stay on the poster under reduced motion (`BackgroundVideo`, now with a `className` prop).

## 2026-12-11 — Icons from the design file

- Source: the current "Home Page 3" frame (`6690:4829`), exported as SVG through the Figma MCP (the REST API is still rate-limited until about 2026-12-15). Layer names in the export identified each icon: 15 Solar bold-duotone glyphs, the shield-check HIPAA glyph, 4 social glyphs, the play triangle and the carousel and select carets.
- Stored as optimised single-colour SVGs in `public/icons/ui/` and listed in `UI_ICONS` (`@/shared/site`). `SiteIcon` paints them in `currentColor` through a CSS mask, so they stay cached files and follow hover and disabled colours.
- Replaced Phosphor icons in the Healthtech tiles and safeguard pills, the Proptech and Edtech diagram nodes, the footer social links, the testimonial play button and the testimonial carousel arrows. The HIPAA pill now shows the shield-check from the current design instead of the older caduceus.
- Also fixed the Healthtech tile radius (rounded square, 16px, was a circle).
- Second pass: FAQ plus and minus, the footer select caret (a CSS mask over the shared Dropdown caret inside the site-form surface) and the featured-card hover arrow (`move-up-right`, found in the ON_HOVER variant nodes through the prototype interactions) now come from the file too. The Figma file has no pause, mobile-menu or form-success glyphs, so those stay Phosphor.
- Smooth scroll: `scroll-behavior: smooth` on `html` for in-page links, only when reduced motion is not requested.
