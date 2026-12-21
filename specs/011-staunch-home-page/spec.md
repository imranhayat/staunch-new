---
spec_issue_number:
spec_issue_url:
status: draft # draft | ready | in-progress | blocked | human-review | done
priority: P2 # P0 | P1 | P2 | P3, see the detail rule
approver: # TBD: the one person who may set status: done (name before `ready`)
branch: feature/staunch-home-page
---

# Staunch marketing home page (public `/home`)

## Clarifications

### Session 2026-12-10

- Q1: Which data source for pixel values? → A: Figma REST API token. Superseded in practice: the REST API is seat-limited too (View seat, Pro plan, `rate-limit-type: low`, locked ~4.6 days after 3 calls). Waiting on a Dev/Full-seat token or manual exports. See Blocking Questions.
- Q2: Where does the page live? → A: New public route `/home`. `/` keeps its login/dashboard redirect.
- Q3: Tablet and mobile designs? → A: None exist. Derive from desktop; the responsive table below is for review before building.
- Q4: New animation dependency? → A: `motion` is approved. No other new runtime dependency.

## Blocking Questions

- BQ1: Who is the `approver`? Recommended: the person who owns the Staunch site design sign-off. Why: only they can move this spec to `done`.
- BQ2: Link targets for nav links (Our work, HealthTech, PropTech, EdTech), "Book a call / Book a discovery call" (calendar URL?), "View our work", "View case study", "Learn more", footer links. Recommended: in-page anchors for the section links, one `BOOK_CALL_URL` constant for every booking CTA, case-study links as `#` until real URLs exist. Why: none are encoded in Figma.
- BQ3: Footer form behaviour (no API in scope). Recommended: client-side validation plus a success state, no network call. Why: spec says API is out of scope.
- BQ4: Page SEO (title, description, OG image) and favicon. Recommended: title "Staunch | Scaling businesses with AI and domain expertise" until supplied.

## Context

saas-setup is the base app (React Router 8 SSR, Tailwind v4, DS in `app/shared/ui`). The Staunch website redesign exists only in Figma ("Home Page 3", node `4684:1637`, 1440 wide, 12 sections). We need that page as a public route, matching the design pixel-for-pixel on desktop, responsive on tablet/mobile, with all designed motion and interactive states, built from reusable shared components so the later "Website Inner Page" designs reuse them.

## Audience & Roles

| Role               | Where they meet this | Can they use it?             |
| ------------------ | -------------------- | ---------------------------- |
| Anonymous visitor  | `/home`              | Yes, no auth, no API         |
| Signed-in app user | `/home`              | Yes, same page (no redirect) |

## Current State

Verified 2026-12-10 in a fresh clone of `main` (df3502c):

- `app/routes.ts`: `/` redirects to app or login; no marketing route exists.
- DS tokens are generated (`ds-tokens.css`, `ds-theme.css`: "do not edit by hand"). DS brand violet is `#8b5cf6` (`--violet-500`); the Figma brand is `#7137fb`. DS font is Inter only (`public/fonts/inter-latin-wght-normal.woff2`).
- `Button` has primary/secondary/tonal/ghost/danger/tertiary at 32/40/48px; Figma site buttons are DM Mono uppercase at 40 and 52px with glass/white variants.
- Motion system exists (`specs/007-motion-system`, `ds-motion.css`, `motion.css`). `motion` library is not installed.
- Baseline: `npm run typecheck` passes; `npm run lint` 0 errors, 4 existing warnings.

## Proposed Change

Section inventory (all full-bleed 1440 frames stacked vertically; y/h in Figma px):

| #   | Section                                                               | y / h        | Measured status                                                            |
| --- | --------------------------------------------------------------------- | ------------ | -------------------------------------------------------------------------- |
| 1   | Hero                                                                  | 0 / 914      | Measured (REST). Text, buttons, 3 loop cards. Background art needs assets. |
| 2   | Navbar (glass pill over hero)                                         | 20 / 72      | Measured (REST).                                                           |
| 3   | Client logo wall                                                      | 914 / 260    | Measured (REST). Logos are raster; assets pending.                         |
| 4   | Featured in (bento, 5 photo cards, 4 hover variants)                  | 1174 / 1189  | Screenshot only.                                                           |
| 5   | Healthtech (intro + 2 feature cards + 3 case studies)                 | 2363 / 4331  | Screenshot only.                                                           |
| 6   | Proptech (same pattern)                                               | 6694 / 3529  | Structure only.                                                            |
| 7   | Edtech (same pattern, 3,337-vector illustration to ship as one asset) | 10223 / 3070 | Structure only.                                                            |
| 8   | Testimonials                                                          | 13293 / 733  | Structure only.                                                            |
| 9   | CTA banner                                                            | 14026 / 367  | Screenshot only.                                                           |
| 10  | Team photo carousel                                                   | 14393 / 991  | Screenshot only.                                                           |
| 11  | FAQ (7-item accordion)                                                | 15384 / 1044 | Screenshot only.                                                           |
| 12  | Footer (CTA + form + links)                                           | 16428 / 1143 | Structure only.                                                            |

"Screenshot only / structure only" sections are built after the seat-limit unblocks; no values are guessed for them.

### Design tokens (Figma → site scope)

Added in a new hand-written `app/shared/styles/site-theme.css`, scoped to `[data-site='staunch']`, so the generated DS files and the dashboard are untouched. **Approved 2026-12-10.** Tokens are exposed as `--color-site-*` (colors), `--font-site-*`, `--text-site-*`, `--blur-site-*`; the `--site-*` names below are shorthand for those.

| Figma variable / value                                                                                                                                                  | Site token                             | Notes                                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `color/brand/primary` `#7137fb`                                                                                                                                         | `--site-brand`                         | Overrides `--bg-primary` inside scope                                                                                             |
| `color/brand/primary-light` `#f5f0ff`                                                                                                                                   | `--site-brand-light`                   | FAQ open card, chips                                                                                                              |
| `color/brand/primary- Lighter` `#b78eff`                                                                                                                                | `--site-brand-lighter`                 |                                                                                                                                   |
| `color/text/dark` `#040404`                                                                                                                                             | `--site-text-dark`                     |                                                                                                                                   |
| `color/text/medium` `#5d5862`                                                                                                                                           | `--site-text-medium`                   |                                                                                                                                   |
| `color/text/light` `#cccbcf`                                                                                                                                            | `--site-text-light`                    |                                                                                                                                   |
| `color/bg/dark` `#000000`, `color/bg/light` `#ffffff`                                                                                                                   | `--site-bg-dark`, `--site-bg-light`    | Dark section bg `#0c0c0c`/`#0d0d0d` to be confirmed                                                                               |
| Hero loop accents `#ffe09f`, `#abfe74`, `#74fee0`                                                                                                                       | `--site-accent-gold/green/teal`        |                                                                                                                                   |
| Glass fills `#fff` @ 4/10/14/20% ; stroke `#4a4a4a`, `#fff`@10%                                                                                                         | `--site-glass-*`                       |                                                                                                                                   |
| Type: Display 56/60, 48/56; Heading 36/44, 24/30, 20/26; Body 18/26, 16/24; Hero H1 68/80 ls -2; Hero sub 20/28 ls -0.25; mono label 14/20 and 16/24 ls -0.25 uppercase | `text-site-*` utilities                | Inter Tight (heading), Inter (body), DM Mono (labels/buttons), Archivo + Archivo Narrow (hero card numbers), Manrope (CTA banner) |
| Radii 8 (buttons), 24 (cards/nav)                                                                                                                                       | existing `--radius-sm`, `--radius-2xl` |                                                                                                                                   |
| Glass blur 14/20/40/200                                                                                                                                                 | `--blur-site-*`                        | Navbar blur 200 as designed                                                                                                       |

Stray Figma variables (`#067c57`, `#EC4B27`) are unused leftovers and ignored.

### Implementation Details

```
app/routes.ts                         route('home', 'routes/landing.tsx')
app/routes/landing.tsx                meta + <LandingPage />
app/layouts/marketing/                MarketingLayout, SiteNavbar (reusable for inner pages)
app/features/landing/                 LandingPage, constants.ts, types.ts, components/, hooks/
app/shared/styles/site-theme.css      [data-site='staunch'] tokens, imported from app.css
app/shared/ui/button/                 explicit variants: site-primary, site-glass, site-white (+ sizes site-md 40, site-lg 52)
public/fonts/                         Inter Tight, DM Mono, Archivo, Archivo Narrow, Manrope (latin woff2)
```

Existing shared components are restyled via the `[data-site]` token scope first; explicit variants are added only where the shape differs (buttons, FAQ accordion item, dropdown, pill tag). Defaults used by the dashboard do not change.

### Component state matrix

Designed in Figma prototype: logo-wall reel (after delay), 4 bento cards (hover), footer dropdown (click → open). Everything else below is **not designed** and is derived from DS state tokens; each is listed for sign-off.

| Component                      | default     | hover                              | focus-visible                | pressed                   | disabled    | open/selected                                                   | Source                                |
| ------------------------------ | ----------- | ---------------------------------- | ---------------------------- | ------------------------- | ----------- | --------------------------------------------------------------- | ------------------------------------- |
| Button site-primary            | Figma       | lift 1px + glow (DS primary hover) | DS focus ring                | DS pressed (darker brand) | DS disabled | n/a                                                             | hover/focus/pressed/disabled inferred |
| Button site-glass / site-white | Figma       | +opacity step                      | DS focus ring                | -opacity step             | DS disabled | n/a                                                             | inferred                              |
| Nav link                       | Figma       | opacity/underline                  | DS focus ring                | n/a                       | n/a         | active section                                                  | inferred                              |
| Bento card                     | Figma       | Figma hover variant                | focus = hover                | n/a                       | n/a         | n/a                                                             | hover from Figma                      |
| FAQ item                       | closed card | subtle tint                        | focus ring                   | n/a                       | n/a         | open card: brand-light fill, brand border, dark chip with minus | open from Figma, rest inferred        |
| Footer dropdown                | Figma       | border step                        | DS focus ring                | n/a                       | n/a         | open variant `2776:2174`                                        | open from Figma, rest inferred        |
| Input / textarea               | Figma       | border step                        | brand ring                   | n/a                       | DS disabled | error state                                                     | inferred                              |
| Carousel                       | Figma       | n/a                                | focus ring on slide/controls | drag                      | n/a         | n/a                                                             | inferred                              |

### Motion spec

- Hero loop (6s, infinite): three 240×200 glass cards cycle (translateY 200→0→-200, scale 0.9→1→0.9, opacity), card 1 six bars scaleX staggered 11.7%–18.3% of the loop, card 2 line path trim 41.7%–56.7%, card 3 eight bars scaleY+translateY staggered 71.7%–85.7%. Exact times from Figma motion export (`get_motion_context`, node `4834:10659`), captured in plan.md Appendix.
- Logo wall: 5 slots × 2-logo vertical reel (60px step), staggered timer, pauses when tab hidden or reduced motion.
- Bento hover: variant swap on hover and focus.
- Reduced motion: loops stop on a static final frame; reels show first logo; videos show poster.
- Hero and Healthtech background videos: muted, loop, `playsInline`, poster, paused off-screen. **Video files must be supplied** (the API cannot export Figma video fills).

### Responsive rules (inferred, for review before building)

Breakpoints: ≥1280 desktop (design width 1440, content capped, centred, fluid to 1920), 768–1279 tablet, <768 mobile (390 reference, no horizontal overflow at 320).

| Section           | Tablet (768)                                                    | Mobile (390)                                                 |
| ----------------- | --------------------------------------------------------------- | ------------------------------------------------------------ |
| Navbar            | links collapse into a Sheet; logo + CTA + menu button           | same                                                         |
| Hero              | H1 68→56, copy column full-width over art, loop card below copy | H1 →40, CTAs stack full-width, loop card scaled to container |
| Logo wall         | 5 slots → 3 visible                                             | 2 visible, same reel cycle                                   |
| Featured bento    | 2-col, hero card spans 2                                        | 1-col stack                                                  |
| Industry sections | cards 1-col, copy above art                                     | same, art max-height capped                                  |
| Team carousel     | keeps swipe, fewer peeking slides                               | 1.2 slides visible                                           |
| FAQ               | unchanged width, 24px gutters                                   | full width, chip stays 32px                                  |
| Footer            | 2-col → 1-col                                                   | 1-col                                                        |

## Expected Behaviour per Role

| Role              | Happy path                                     | Empty                | Loading                                                                           | Error                                                                           | Permission denied |
| ----------------- | ---------------------------------------------- | -------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ----------------- |
| Anonymous visitor | Page renders SSR, all sections, motion, states | n/a (static content) | Fonts swap; media shows poster/skeleton fill with reserved size (no layout shift) | Failed image/video falls back to background colour; form shows validation error | n/a               |
| Signed-in user    | Same                                           | n/a                  | Same                                                                              | Same                                                                            | n/a               |

## Source of Truth

Figma file `YiIUSGBu5Zn1igWESOdirl` node `4684:1637` owns visuals and copy. Copy, links and asset paths live in `app/features/landing/constants.ts` (typed). No API owns any data on this page.

## Acceptance Criteria

1. WHEN a visitor opens `/home` THE SYSTEM SHALL render all 12 sections server-side with no auth redirect and no API call.
2. THE SYSTEM SHALL match the Figma desktop frame at 1440px with at most 0.5% differing pixels per section in the automated screenshot diff, with remaining differences listed.
3. WHEN the viewport is 1024, 768, 390 or 320px THE SYSTEM SHALL show the documented responsive layout with no horizontal overflow.
4. WHEN a visitor hovers or keyboard-focuses a bento card, a button, a nav link, an FAQ item or the footer dropdown THE SYSTEM SHALL show the designed (or documented inferred) state.
5. WHILE the hero is visible THE SYSTEM SHALL loop the 6s card animation using the Figma timing, and pause it when off-screen.
6. WHILE the logo wall is visible THE SYSTEM SHALL cycle each slot's reel on its staggered timer.
7. IF `prefers-reduced-motion: reduce` is set THEN THE SYSTEM SHALL show static final frames, first reel logos and video posters.
8. WHEN an FAQ question is activated THE SYSTEM SHALL open it with the open-state style and close the previously open item.
9. WHEN the footer dropdown is clicked or opened by keyboard THE SYSTEM SHALL show the open variant, support arrow/Enter/Escape and return focus to the trigger.
10. IF an image or video fails to load THEN THE SYSTEM SHALL keep layout stable (reserved dimensions) and show the section background.
11. THE SYSTEM SHALL meet WCAG AA contrast for text over photos/glass or document each exception, with visible focus rings on all interactive elements.
12. Tests written and passing; `npm run typecheck`, `npm run lint`, `npm run format` clean; files ≤300 lines.
13. No degradation of existing functionality (`/` redirect, auth, dashboard, design-system page).

## Done When

Opening `/home` on a desktop and a phone shows the full Staunch page that a designer compares to Figma and signs off, including hover states, the hero loop, the logo reels and the FAQ and dropdown interactions.

## Testing Plan

| Layer       | What                                                                                                                  | Count |
| ----------- | --------------------------------------------------------------------------------------------------------------------- | ----- |
| Unit        | reel cycle hook, FAQ single-open state, form validation, reduced-motion helpers                                       | ~6    |
| Integration | component state tests (Button variants, accordion, dropdown)                                                          | ~6    |
| E2E         | `/home` renders without auth; no console errors; no overflow at 320/390/768/1024/1440; FAQ and dropdown keyboard flow | ~5    |
| Visual      | Figma-export vs page screenshot per section at 1440, state shots                                                      | 12+   |

## Rollback Plan

The page is a new public route plus an additive token file and additive Button variants. Revert the route entry in `app/routes.ts` to remove the page; remove `site-theme.css` import to drop tokens. No data or migrations.

## Effort Estimate

Foundations (fonts, tokens, layout, route, motion dep): small. Shared-UI variants and showcase sections: medium. 12 sections (3 share one `IndustrySection`): large, dominated by asset handling and visual-diff iteration.

## Files Reference

| File                                                            | Change                                    |
| --------------------------------------------------------------- | ----------------------------------------- |
| `app/routes.ts`                                                 | add `route('home', 'routes/landing.tsx')` |
| `app/routes/landing.tsx`                                        | new, thin route                           |
| `app/layouts/marketing/*`                                       | new MarketingLayout + SiteNavbar          |
| `app/features/landing/**`                                       | new feature                               |
| `app/shared/styles/site-theme.css`, `app/shared/styles/app.css` | new tokens + import                       |
| `app/shared/styles/typography.css`                              | `@font-face` for new families             |
| `app/shared/ui/button/*`                                        | additive variants/sizes                   |
| `app/features/design-system/components/sections/button.tsx`     | showcase new variants                     |
| `package.json`                                                  | add `motion`                              |

## Must Not Change

- `/` still redirects to app or login; all auth, onboarding and dashboard routes behave as before.
- Default look of existing shared components outside `[data-site='staunch']`.
- Generated files `ds-tokens.css`, `ds-theme.css`.

## Out of Scope

- Any API/GraphQL, auth or data work; the "Website Inner Page" and Case Study pages; CMS; analytics; i18n.
- Replacing `/` with the marketing page (can be a follow-up).

## Related

- Figma: file `YiIUSGBu5Zn1igWESOdirl`, node `4684:1637`.
- Builds on `specs/007-motion-system`.

## Reopened Scope

## Reopened scope — 2026-12-10

- The app is now a static marketing site. The landing page is served at `/` (the `/home` route is removed), and all auth, session, GraphQL, dashboard and admin code is deleted. Only the UI components, design system, layouts, styles and marketing pages remain. Further landing pages are added as routes under `layouts/marketing`.

### Reopened 2026-12-16 — owner feedback round on the home page

Done:

- The logo wall flips one slot at a time (one flip every 1.6 seconds, first to last slot, then again). Every slot has several logos, so the last slot flips too. Logos are larger (48px tall, 190px at most, in a 208 x 72 cell). Extra logos are the case study clients (Instashowing, Homebldr, Repair Pricer, StellarGRE, Scholarden, WriteNow).
- The first EdTech card has the new test prep description. The em dash in the second EdTech card is removed.
- The footer form's second question is now "What are you looking for…", a dropdown with Start a new project, Product revamp, Discovery workshop, Expand my team and Other. It replaces "Target Launch Timeline". The field is named `intent`.
- The Repair Pricer logo on the wall uses the yellow-text file, and Sparrowell uses the logo supplied by the owner.
- The footer form asks "Which industry does your business operate in?" with Healthcare, Real Estate, Education, Supply Chain and Logistics, Information Technology and Other. The field is named `industry`.
- "Resolve by Repair Pricer" is spelled "Resolv by Repair Pricer".
- The Instashowing case card has a light warm background with dark text and a larger logo (180px), like Karpa.

Waiting on the owner:

- Any client logos beyond the 15 on the wall.
- The article links for the logo wall.
- The new description copy for the line the owner said they would send.
- The video testimonials.

## Reopened scope — 2026-12-18

- The testimonials strip follows the new Figma frame: Scott Jones, William Schoefller, Anthony Cipperoni (Function Rx), a Learner Pass video, Orion Taraban, a Momentum video, a Wizardbid video and Amrita Ghosh come first. The other written testimonials stay after them.
- The four new video cards use the separate photos from the design's editable strip, with the same play button, name and role as the Scott Jones card.
- The video cards read: Scott Jones (Bliv, Founder), Anthony Cipperoni (Function Rx, Co-Founder), Scott Applebee (Learner Pass, Founder & CEO), Matt Minkus (Momentum, Founder) and Benjamin Cawood (Wizardbid, Founder).
- Video testimonials play from Vimeo. A card's `vimeo` field takes a Vimeo link (page, unlisted or player link) and the lightbox embeds it; the five video cards all hold Vimeo's own public demo video until the real ones are uploaded.

## Reopened scope 2026-12-18 (website feedback PDF)

- The client logo wall lists the 20 logos from the feedback in its order (SaferHealth to ScholarDen) and nothing else; the five older logos (Wizard Bid, LearnerPass, Homebldr, Repair Pricer, WriteNow) are removed from the wall and stay in `CLIENT_LOGOS` for the pages that use them.
- The footer form's focused or open field draws a real 2px stroke, so the floating label's notch cuts it cleanly. On phones the form comes before the social links, address and page links.
- On phones the industry cards sit 48px above the case-study stack instead of 16px.
- 2026-12-21: every case study card has the same frosted layer over its photo (`backdrop-blur-lg`, masked to fade out away from the text: left to right on wide screens, bottom to top below 1024px), so the copy reads on every cover. The per-card `blurClassName` option (used only by BackOps and WriteNow, with a 1.5px blur) is removed.
