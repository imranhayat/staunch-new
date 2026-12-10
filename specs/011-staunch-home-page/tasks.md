# Tasks: Staunch marketing home page

Each item references the Acceptance Criterion (AC#) it satisfies.

## Setup

- [x] Clone `main`, branch `feature/staunch-home-page`, `npm ci`, baseline typecheck/lint (AC12)
- [x] Fetch hero, navbar, logo-wall node JSON via REST (rate limit then hit)
- [ ] Get Dev/Full-seat token or manual exports for sections 4–12 and Components page; hero + Healthtech video originals
- [ ] Resolve BQ1–BQ4 (approver, links, form behaviour, SEO)
- [x] Install `motion` (approved) (AC5, AC6)
- [x] Self-host fonts: Inter Tight, DM Mono, Archivo, Archivo Narrow, Manrope (latin woff2) + `@font-face` in `site-theme.css` (AC2)
- [x] `site-theme.css` token scope, import in `app.css` (approved 2026-12-10) (AC2)

## Flows

### Flow: Route + marketing shell (AC1, AC13)

**Dev Notes**

- File refs: `app/routes.ts`, `app/routes/landing.tsx`, `app/layouts/marketing/*`
- Constraints: route file thin; layout sets `data-site`; no auth gate `[Source: .claude/rules/routes.md]`

- [x] Add `route('home', 'routes/landing.tsx')` outside auth layouts (under `MarketingLayout`)
- [x] `MarketingLayout` + `SiteNavbar` (glass pill, nav links, CTA, mobile Sheet menu). Logo is a text placeholder until the SVG is exported
- [ ] `e2e/specs/landing/render.spec.ts` — `/home` renders without auth, `/` unchanged

### Flow: Buttons (AC4)

- [x] Add `site-primary`, `site-glass`, `site-white` variants; sizes reuse `md` (40px) and `lg` (52px for site variants) with all states
- [ ] Add specimens to the design-system Button section (`data-force` states)
- [ ] Component test per variant/state

### Flow: Hero + loop (AC2, AC5, AC7)

- [x] `HeroSection` (copy, CTAs, background image/video, overlay). Background shows a gradient until hero media is supplied
- [x] `HeroLoopCard` with the 6s timeline; pause off-screen; reduced-motion static frame. Sales line path is a placeholder until the exact vector is exported
- [ ] Unit test for reduced-motion + visibility pause

### Flow: Logo wall (AC6, AC7)

- [x] `LogoWall` + `useReelCycle` (5 staggered slots, 60px step, pause hidden/reduced). Logos are text placeholders until assets are exported; interval/stagger timing is inferred
- [ ] Unit test for the cycle hook

### Flow: Sections 4–12 (blocked on Figma data)

- [ ] Featured bento (hover variants) (AC4)
- [ ] `IndustrySection` ×3 (Healthtech, Proptech, Edtech), feature + case-study cards, videos
- [ ] Testimonials, CTA banner, Team carousel
- [ ] FAQ accordion (single-open, open-state style) (AC8)
- [ ] Footer CTA + form + dropdown (AC9)

### Flow: Responsive (AC3)

- [ ] Implement tablet/mobile rules from spec; Sheet nav; no overflow at 320

### Flow: Visual diff + a11y (AC2, AC11)

- [ ] Playwright + pixelmatch script comparing Figma exports to `/home` per section (needs dev-server approval)
- [ ] Contrast + focus ring audit

## Other Tests

- [ ] Unit: reel cycle hook, FAQ state, form validation
- [ ] Integration: Button variants, accordion, dropdown

## Deep Regression Pass (before shipping)

Needs explicit go-ahead before starting a dev server.

- [ ] Synthetic data only; block vendor calls
- [ ] Must Not Change still intact (`/` redirect, auth, dashboard, design-system page)
- [ ] Break-it pass: keyboard-only, rapid hover/click, resize
- [ ] Console error/warning check
- [ ] Overlays: nav Sheet and dropdown open/close repeatedly, scroll lock released
- [ ] Performance: LCP, CLS 0, media sizes
- [ ] Findings logged in `plan.md` Delivery Log

## Docs / Cleanup

- [ ] Remove temporary placeholders once assets land: hero media, logo wall logos, navbar logo, sales-chart path, logo-wall section background pattern
- [ ] Update `specs/README.md` index if required

---

If a task turns out unnecessary, strike it through with a one-line reason instead of deleting it.
