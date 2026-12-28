---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: the one person who may set status: done
branch: main
---

# Case study pages (Bliv, Instashowing, Homebldr)

## Clarifications

### Session 2026-12-15

- Q1: URL shape? → A: `/case-studies/<slug>` (`bliv`, `instashowing`, `homebldr`).
- Q2: Which pages? → A: Bliv, Instashowing, Homebldr. Karpa Health is out of scope for now.
- Q3: Bliv-only sections (Integrations, Tech stack)? → A: also built as shared blocks and shown in `/design-system`.
- Q4: Source of truth? → A: the three HTML exports in `~/Downloads` (`Bliv final CS.html`, `Final Instashowing case study.html`, `Homebldr case study variation 1 (1).html`). The Claude Design artifact "Staunch Case Study (Design)" only holds earlier variants.
- Q5: Header and footer? → A: the existing marketing `SiteNavbar` and `SiteFooter`, unchanged. The sticky navbar and footer inside the HTML files are not rebuilt.

## Context

The designers delivered three case study pages as HTML. They share one skeleton (hero, overview, screens marquee, The Challenge, The Solution, more case studies, footer) and one animation family built with CSS scroll-driven animations. The site only links these studies to Behance, and `/our-work` is a coming-soon page. We rebuild the pages in this app and first land every common section and animation as reusable, documented pieces in `/design-system`, reusing the motion library where an item already exists.

## Audience & Roles

| Role    | Where                                              | Can they use it? |
| ------- | -------------------------------------------------- | ---------------- |
| Visitor | `/case-studies/bliv`, `/instashowing`, `/homebldr` | Yes, public      |

## Current State

- `app/shared/motion` has `Entrance`, `Appear`, `ScrollFillText` (one rest colour, one active colour, own scroll window), `Marquee` (edge fade, pause on hover), `VideoLoop`, `Sheen`, `CountUp`, `RollButton`, `StackCards`, `RecedeStack`, `HorizontalScroll`. No pinned list, pinned story, panel accordion, hover zoom or connected cards.
- Case cards on home and AI link to Behance (`app/features/landing/case-studies/*`).
- Existing tokens already cover `--color-site-brand`, `--color-site-case-bliv|instashowing|homebldr`, glass and text tokens (`app/shared/styles/site-theme.css`).

## Proposed Change

Three phases of delivery on one branch: (1) motion primitives and shared page blocks with `/design-system` demos, (2) assets and typed content, (3) the three routes, SEO and link swaps. Detail in `plan.md`.

### Animation inventory

| Source effect (all CSS `animation-timeline: view()`)                                          | Existing item               | Action                                      |
| --------------------------------------------------------------------------------------------- | --------------------------- | ------------------------------------------- |
| Hero text stagger: rise 24px, 1s, delays .1 to .5s                                            | `Entrance` rise             | Reuse                                       |
| Rise in view: 44px                                                                            | `Appear`                    | Reuse (add `rise-sm` preset)                |
| Word fill with two tones (`--p`, `--q`)                                                       | `ScrollFillText`            | Extend: `softFrom`, `softColor`, `progress` |
| Marquee 40s / 48s, pause on hover                                                             | `Marquee`                   | Reuse, add `fade={false}`                   |
| Hero video                                                                                    | `VideoLoop`                 | Reuse                                       |
| Image zoom on hover (`object-view-box` inset 4%, .8s)                                         | none                        | New `HoverZoom`                             |
| Challenge: pinned list, rows fill in turn, images crossfade (scale 1.06 to 1)                 | `ScrollFillText` ideas      | New `ScrollRows`                            |
| Solution: pinned steps, image clip-path reveal 100% to 0, zoom 1.18 to 1, text swap, progress | `StackCards` is different   | New `PinnedStory`                           |
| Accordion panels: flex-basis ease, blur to clear, vertical label, scroll or click             | industry accordion differs  | New `PanelAccordion`                        |
| Integrations: slide in, sheen 7s, in-view glow, pulsing badge, travelling dot                 | `Sheen`, `Appear`           | New `ConnectedCards`                        |
| Tech tiles: stagger rise, hover lift, coloured glow, icon tilt                                | `Appear`                    | New `TechTile`                              |
| Roll text on link hover                                                                       | `RollButton`, `RollLetters` | Reuse                                       |

Pinned timelines are generic in the number of steps N: step period P = 1/N, image reveal starts at (k-2+0.7)P, lasts 0.5P (zoom 0.6P), text enters at +0.3P to +0.55P after the reveal start and leaves over 0.2P when the next reveal starts. This reproduces all three source files (Bliv 8 steps, Instashowing 4, Homebldr 5). Challenge rows: row i fills over 200px starting at 320px x (i-1) of pinned scroll; images crossfade in a 100px window at every 320px boundary.

## Acceptance Criteria

1. WHEN a visitor opens `/case-studies/<slug>` for `bliv`, `instashowing` or `homebldr` THE SYSTEM SHALL render that page inside the marketing layout with the existing navbar and footer. For any other slug it SHALL return the not-found page with status 404.
2. THE hero SHALL show tag chips, an `h1`, subtitle, blurb and the glass summary (full-bleed variant for Bliv and Instashowing, rounded card variant for Homebldr); hero text SHALL rise in with the staggered `Entrance` delays.
3. THE overview SHALL fill its headline word by word while scrolling, in two tones, show the label and copy, the stats card with "More about us", and a wide image; stat and image blocks SHALL rise in.
4. THE screens marquee SHALL scroll continuously, pause while hovered or focused, and each image SHALL zoom on hover.
5. WHILE the viewport is 900px or wider THE Challenge (Bliv, Instashowing) SHALL pin; scrolling SHALL fill the numbered rows in turn and crossfade the matching image.
6. WHILE the viewport is 900px or wider THE Challenge (Homebldr) SHALL show five panels, one open; scrolling through the pinned stage or clicking a panel SHALL open it; the open panel SHALL show its tag, title, text and its text; closed panels SHALL show a vertical label. (The designer's exported HTML has the ring timer and plus button in CSS only, not in the markup, so they are not built.)
7. WHILE the viewport is 900px or wider THE Solution SHALL pin and step through its items with the image reveal, zoom, text swap and a progress bar; Bliv step 8 SHALL show the "Patient Flow" diagram with a dashed path.
8. BELOW 900px every pinned effect SHALL fall back to a stacked layout with all content visible and no clip-path or hidden text.
9. THE Bliv page SHALL show the Integrations section (8 numbered cards in two groups, sticky left column, sheen, in-view glow, pulsing badge, travelling dot) and the Tech stack tiles.
10. THE "More Case Studies" block SHALL list two other case studies; cards SHALL link to their pages and zoom on hover.
11. WHEN the user prefers reduced motion THE SYSTEM SHALL show the static end state: filled text, all stacked content visible, no autoplay video (poster shown), no marquee movement, no loops.
12. Loops (marquee, sheen, dot, ring timer, video) SHALL pause when off screen.
13. THE home and AI case cards for these three studies SHALL link to `/case-studies/<slug>`; sitemap, canonical, Open Graph and breadcrumb data SHALL exist for each page.
14. EVERY new motion item SHALL have a `MOTION_CATALOG` entry, a README row and a `/design-system` demo; every shared block SHALL have a `/design-system` demo.
15. `npm run typecheck`, eslint, prettier, build and Playwright pass; no file over 300 lines; no raw hex; no CSS keyframes in new code.

## Tokens (approval needed before they are added)

Existing tokens are reused wherever a value matches (brand `#7137fb`, glass, text, dark bg). New colours the sources need, to live in `app/shared/styles/site-theme-case-study.css`:

| Token (proposed)                        | Value                             | Used for                                   |
| --------------------------------------- | --------------------------------- | ------------------------------------------ |
| `--color-site-cs-bliv`                  | `#6254f0`                         | Bliv accent: stat plus, highlight marks    |
| `--color-site-cs-bliv-tag`              | `#6a47f0`                         | Bliv active hero chip                      |
| `--color-site-cs-instashowing`          | `#ff6f6f`                         | Instashowing accent: highlights, hero name |
| `--color-site-cs-instashowing-stat`     | `#9d35ff`                         | Instashowing stat plus                     |
| `--color-site-cs-homebldr`              | `#ec4b27`                         | Homebldr accent                            |
| `--color-site-cs-lime`                  | `#d8f876`                         | Integrations and tech accents              |
| `--color-site-cs-lilac`                 | `#d4b6f9`                         | Challenge row lead words                   |
| `--color-site-cs-integrations-bg`       | `#07060e`                         | Integrations and tech panel                |
| `--color-site-cs-integrations-pill`     | `#8f8bf0`                         | Section pill, badge                        |
| `--color-site-cs-text-soft`             | `#aeaeb8`                         | Solution body text                         |
| `--color-site-cs-text-faint`            | `#8c8c96`                         | Step counters                              |
| `--color-site-cs-ink` / `-muted`        | `#222` / `#8a8a96`                | Overview headline, stat captions           |
| `--color-site-cs-tile-rails` ... `-aws` | `#ff4a3d #4cc9f0 #7b8cff #ff9b2f` | Tech tile glows                            |

Per-page accent is a CSS variable `--cs-accent` set on the page root from the page token. Everything else uses existing tokens.

## Must Not Change

Navbar, footer, existing pages, existing motion items' public props (only additive props), the e2e suite's existing expectations.

## Out of Scope

Karpa Health's own page design (it shows coming soon), the Claude Design artifact variants, a case study index page (`/our-work`), CMS, analytics events.

## Reopened scope 2026-12-15: coming soon pages

Every other case study in the app (Karpa Health, Safer Health, BackOps, Write Now AI, Fiverr AI Tool, StellarGRE, ScholarDen, Repair Pricer, Parafrugal) gets its own URL `/case-studies/<slug>`; the "View case study" buttons and the "More Case Studies" cards link to it in the same tab. Until its design is delivered the page shows the site's "coming soon" notice, answers 200 and is `noindex` and not in the sitemap. An unknown slug answers 404. Registry: `app/features/landing/case-study-content/coming-soon.ts`; when a page is built, move its slug to a content file.

## Delivery log

- 2026-12-15: motion items, shared blocks, token file, assets, content files, `CaseStudyPage`, route, SEO and sitemap, link swaps, coming soon pages, `/design-system` sections (motion, hero, story), e2e page object and spec. `typecheck`, `lint`, `format` and `build` pass.
- Fonts: the pages use the site fonts (Inter, Inter Tight, DM Mono) instead of the HTML's Roboto Mono, JetBrains Mono, Lexend and Geist.
- 2026-12-15 browser check (user-approved, own preview of the production build on a spare port, since stopped): source HTML and our pages compared with Playwright screenshots and a landmark table at 1440, 1024, 768 and 390. At 1440 every landmark is within about 5px on all three pages; the page is 4 to 23px taller than the source, all of it in the site footer. Fixed: hero framing and video ratio, overview fill timing, stats, challenge and solution spacing, Homebldr solution stage height and Inter Tight step copy, Integrations heading size and card spacing, related heading width. Horizontal overflow at 390 and 1440 fixed (flow diagram zoom, related intro). Reduced motion shows the static end state.
- Mobile deviation (intended): the source has almost no responsive rules (challenge stage taller than the viewport, hero pill overlapping the text), so below 900px our pages use the stacked layouts instead of copying that.
- Playwright: landing and seo specs pass (71 of 72); `ai.spec.ts` robot animation test timed out once under parallel load and passes 3 of 3 on its own. `typecheck`, `lint`, `format` and `build` pass.
- 2026-12-15 follow-up: tech tiles now use white variants of every logo (`public/logos/tech/white/`, registry `TECH_LOGOS`). The navbar takes its tone from the route (`handle.navTone`, `useNavTone`): case study pages use the dark-text glass bar and dark logo from the source, every other page keeps the light bar. 320px pass: hero pill in flow, Integrations scale floor, Patient Flow steps no longer clipped, mobile scrim on the Homebldr hero. "More Case Studies" intro now has real copy.
- 2026-12-15 mobile Challenge panels (Homebldr): below 900px the accordion is a tap-to-open list in the style of the AI industries section (dividers, open row shows its picture and copy, first one open); scrolling no longer opens panels there. Desktop keeps the pinned scroll or click accordion.
- 2026-12-15 navbar is now fixed site-wide and follows the surface under it while scrolling (`useNavTone`: a `data-nav-tone` mark on a section, else the first opaque background colour under the bar; the route's `handle.navTone` is the starting tone). Case heroes carry the mark because their background is a picture. e2e covers the switch. Full Playwright suite: 79 of 80, the one miss being the AI robot animation test, which times out only in a full parallel run.
- 2026-12-15 phones: Challenge (rows and panels) and Solution on all three pages are one shared tap-to-open accordion below 900px (`mobile-accordion`: title and counter in the trigger, picture and copy inside, first open, scrolling never changes it); the Patient Flow diagram sits inside its step. Wide screens are unchanged.
- 2026-12-15 fixes: tech tile icons sit in one square 84px box (Rails is now the swoosh mark only, like the source) so every logo has the same height; the Patient Flow step no longer rounds its clip corners, which had cut the "S" of "Step 1".
- 2026-12-15 Patient Flow overlap fixed: the zero-radius clip was written as `round px` (invalid CSS), so the flow layer never hid. The flow step now uses a plain `inset()` clip. Regression e2e checks the flow step is clipped while step 1 is active (fails on the old code).
- 2026-12-15 Our work page: new `/our-work` page (replaces the coming soon placeholder and the Behance link) listing every case study card from the registry (the same cards as the home, industry and AI pages) as a plain list with no stacking animation; the navbar "Our work" link and the "View All" link in More Case Studies both point to it. In the sitemap and SEO pages. e2e: `our-work.spec.ts`, navbar and seo specs updated. Parafrugal has no card yet, so it is not listed.

## Reopened scope 2026-12-15: Homebldr top sections from the new HTML (HbNew1)

The designers replaced Homebldr's top sections so they follow Bliv and Instashowing. Hero through Challenge are rebuilt from `HbNew1.dc.html` with the shared blocks; The Solution and everything below stay as they were.

- Hero: the full-bleed banner (picture, chips, name, one-liner, glass summary pill with the Homebldr mark) replaces the rounded card; the laptop picture sits under it as a rising still (`feature`), not a video.
- Overview and stats: the editorial overview and the white list card (`variant: 'list'`) with the four new figures (1 Day, 10 %, 200 +, 12) and the 12-month caption; marquee of four screens, 425px wide, 40s.
- The Challenge: the pinned numbered rows (`ChallengeRows`, portrait frame) replace the accordion panels; opening words are orange (`ScrollRows` and `ChallengeRows` take an optional `leadColor`, default unchanged). Rows 3 and 5 use the larger pictures from the new HTML.
- Additive props only: `CaseHeroBanner.chipClassName`, `ChallengeRows.headingClassName` and `leadColor`, banner `summary.className` (moved from the page's slug check into the Instashowing content), `CaseStudyContent` banner `feature` with optional `video`.
- Checked with Playwright against the source at 1440: landmarks within about 6px down to the Challenge; below 900px the hero copy gets a white wash for legibility (the source has no mobile rules).

## Reopened scope 2026-12-16: Karpa Health case study

`/case-studies/karpa` is a full page (it was a coming soon notice), built from the designers' `Karpa-Health-Case-Study/index.html` with the existing shared blocks only.

- Content: `case-study-content/karpa.ts` (registered in `index.ts`, removed from the coming soon list). Banner hero with chips "50 states covered" and "100% licensed providers" and a looping video under it; editorial overview; list stats (50, 100%, 37%, 3 Days, 34%) beside the provider map; six-picture marquee; six challenge rows; seven solution steps (four videos, three pictures); "How Care Flows" through `IntegrationsSection` (8 cards in two groups, no counts); related cases; no tech stack.
- Additive changes: the banner hero `summary` pill is optional (`CaseHeroBanner`, `CaseStudyHero`), and `IntegrationsSection` hides the counts row when there are none.
- Assets: pictures as webp in `public/images/case-studies/karpa/`, five videos (muted, no audio, 2.2 MB) in `public/videos/case-studies/karpa/`. The merchant-of-record, provider-matching and messaging steps and the provider map are still frames captured from the HTML's animated CSS mockups, so they do not animate.
- Colour: Karpa blue `#0c50ec` had no palette match within ΔE 3 (nearest `info-1050`, ΔE 9.9), so the owner approved a new client colour `brand-karpa` (`palette.css`), used for the highlight and stat accents.
- SEO: `caseStudyKarpa` entry and `og/case-study-karpa.jpg`; in the sitemap. e2e: Karpa renders its sections, overflow at four widths, the coming soon checks now use BackOps.

## Reopened scope 2026-12-24: BackOps case study

`/case-studies/backops` becomes a full page (it was a coming soon notice), built from the designers' "Staunch Case Study (Design)" artifact boards `BackOps1` and `BackOps2` with the existing shared blocks only (same skeleton as Instashowing and Karpa).

- Content: `case-study-content/backops.ts`, registered in `index.ts` and removed from the coming soon list. Banner hero (chips "AI-powered supply chain" and "Autonomous operations", glass pill "Building Relay...") with the product film under it; editorial overview; list stats (2000+, 3, 800 to 2K) beside the poster; eight-picture marquee (100s); six challenge rows; six solution steps, each a looping video; related cases; no integrations, no tech stack.
- Additive changes: `CaseHeroBanner` takes an optional `blurClassName` (frosted layer under the wash; the BackOps hero blurs its left edge).
- Assets: pictures as webp in `public/images/case-studies/backops/`; seven videos (muted, no audio) in `public/videos/case-studies/backops/`; the 21 MB 82 s hero film is re-encoded with a phone-sized copy.
- Colour: BackOps blue `#3a6cff` had no palette match within ΔE 3 (nearest `info-1050`, ΔE 5.1), so the owner approved a new client colour `brand-backops`. The hero's warm wash uses existing `warning-850` (ΔE 8.4 from the design's `#826034`), as the owner approved.
- SEO: `caseStudyBackops` entry and `og/case-study-backops.jpg`; in the sitemap. e2e: BackOps renders its sections and does not overflow at four widths; the coming soon checks move to another slug.

## Reopened scope 2026-12-24: Safer Health case study

`/case-studies/saferhealth` becomes a full page (it was a coming soon notice), built from the artifact boards `SaferHealth1` and `SaferHealth2` with the existing shared blocks (same skeleton as BackOps).

- Content: `case-study-content/saferhealth.ts`, registered in `index.ts` and removed from the coming soon list. Banner hero (chips "Healthtech" and "Increased pharmacy sales", glass pill "One platform for providers, pharmacies and patients.") with the product film under it; editorial overview; list stats (4, 2, 1) beside the tablet picture; eight-picture marquee (100s); six challenge rows; seven solution steps; related cases; no integrations, no tech stack.
- Source gaps: the first board pass left the seven solution visuals and marquee slides 7 and 8 as placeholders; the owner chose to reuse real product pictures meanwhile. Updated the same day: the boards now carry seven solution films (`solution-1..7.mp4` with `-poster.webp`) and two more marquee slides (`screen-7`, `screen-8`), so the page uses them and the stand-in pictures are gone.
- Additive changes: `CaseHeroBanner` takes an optional decorative `overlayImage` (full-bleed dark panel over the picture), a `brandLogo` (client logo at the top left, wide screens) and a `className` for the hero frame; the content type gains `hero.className`, `hero.overlayImage` and `hero.brandLogo`. The Safer Health hero is 1318 by 825, not the default frame ratio.
- Colour: the highlight blue is the BackOps blue (`brand-backops`, same `#3a6cff` in the board), reused as approved. The hero's lavender `#c9b8ff` uses `primary-150` (nearest, ΔE 4.8), as the owner approved.
- SEO: `caseStudySaferhealth` entry and `og/case-study-saferhealth.jpg`; in the sitemap. e2e: Safer Health renders its sections and does not overflow at four widths; the coming soon checks keep using Fiverr.

## Reopened scope 2026-12-17: review feedback batch (home, AI, Healthtech)

Feedback from "Staunch Website.pdf" applied across the marketing pages.

- Home: slower hero button stroke; "Featured in" arrows link out to the articles and the quote text is smaller on phones; Sparrowell case card follows the Figma layout (new `case-sparrowell-bg.webp`, overlay uses `neutral-1500` as the nearest palette step to the design brown); team carousel bottom stroke removed; testimonials heading and arrows share one row on phones; logo wall shows three flipping logos on phones; case cards are fully clickable (stretched link) so overlapping sticky cards no longer hide the button; mobile card and industry intro typography and gaps tightened.
- Footer: form restyled to the Figma outlined fields (placeholders instead of labels, terms text left, button right); link columns drop below the form on phones; "What we do" and "Expertise" open the navbar mega panels on large screens; poster replaced by the new video's first frame so the old video no longer flashes.
- Navbar: Web App and AI Development previews use the supplied pictures (mapping of picture to service is an assumption); Core industries tiles use radial glows and drop the heading icon; the light-surface bar is more opaque with a soft shadow.
- AI: industry photos no longer sit under a dark overlay on desktop (phones keep a light scrim for text contrast); logo band spacing above "Engineered AI"; funding stat unified to `$50M+`; capabilities reduced to the seven documented cards with the dial range re-tuned and more space before the cards; Supply Chain opportunity card animates (counters, scan sweep, live dot).
- Healthtech: tablet photo strip fixed in the home section.

## Reopened scope (2026-12-17, form states and headings)

- Footer contact form fields follow the Figma outlined floating-label states: default, hover, focused (violet stroke and label, hint shown), filled (grey floating label, white value), open dropdown (violet, light option panel), selected, invalid. "What are you looking for" lists the four Figma options.
- AI services capabilities section shows the "Our AI Capabilities" title again, as drawn in Figma.
- Overflow e2e checks for AI, Healthtech and case study pages now include 320px.

## Reopened scope 2026-12-18 (mobile feedback)

- Under 768px the key-numbers card fills the content width.
- On phones the Challenge and Solution headings, intros, step titles and accordion labels are smaller (heading 36px, intro 16px, step title 30px, accordion label 24px).
- The Instashowing hero video is the updated laptop recording from the designers' `Final Instashowing case study` (1440x1080, re-encoded to 1.9 MB, no audio), with its new first-frame poster.

## Reopened scope 2026-12-21 (one chip style)

- Every tag chip on a case study card (home, AI and industry pages) and on a case study page hero uses one component, `CaseTag`: the highlighted chip (the industry) has the primary background with white text; every other chip has a white background with black text. The per-study `tagClassName`, `tagAccentClassName` and `chipClassName` options and the card-only `TagPill` are removed.
- The "View case study" button on every case study card is the white button with black text, on every page (the violet, soft and glass variants and the `ctaVariant` option are removed). The category label on the "More case study" cards uses the same `CaseTag` chip.

## Reopened scope 2026-12-28 (website feedback PDF)

- The Karpa case study no longer shows the medication packaging and vials mock-up (`karpa/screen-4`): Karpa is a white-label telehealth platform, not a medicine manufacturer. The screens carousel has five pictures.
- Testimonials: the video testimonials come first, then the written ones.
- The case study cover cards (Our Work and the industry pages) no longer use a frosted blur over the photo, which made pictures look smudged. The photo stays sharp and a smooth fade behind the text keeps it readable.
- The StellarGRE logo is the one from app.stellargre.com: `stellargre.svg` (colour, used on the home logo wall) and `stellargre-white.svg` (used on the card); the older StellarGRE logo files are removed. The Instashowing and BackOps cards keep their white logos.
