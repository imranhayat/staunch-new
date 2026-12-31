# Tasks: Mobile app development page

## Setup

- [x] Route, SEO entry, sitemap, remove placeholder, update SEO e2e (AC1)
- [x] Extract images (AC3, AC7)

## Flows

### Flow: candle-bar call-to-action (AC5, AC9)

- [x] `CandleBars`, `CtaCard` `bars` option, `StatsPanel` `dense`, applied to Web App and Mobile

### Flow: hero (AC3, AC4)

- [x] `MobileHeroSection`, `DeviceFrame`, `CapabilityTabs`, `LiveControls`, `mobile-app.css`

### Flow: our approach (AC6, AC9)

- [x] `usePinnedStages`, `MobileProcessSection`

### Flow: cases, engagement, FAQ (AC7, AC8)

- [x] `stores` slot, five cases, engagement copy, `mobile-app` FAQ

### Verify

- [x] typecheck, eslint, prettier, token audit, renders at 1440, 768, 320 (reduced motion)
- [ ] run the e2e specs (`mobile-app.spec.ts`, `seo.spec.ts`, `navbar.spec.ts`): not run, they need localhost
- [ ] pinned approach scroll and candle-bar sweep checked in a live browser
