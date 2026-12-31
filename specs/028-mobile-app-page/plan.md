# Plan: Mobile app development page

## Approach

- Reuse the Web App page pieces: logo row, `StatsPanel` with `aside`, `CtaCard`, `BookCallKeycap`, the six process stages, `PageCasesSection`.
- New: hero with a tabbed phone (`components/mobile/hero/`), `DeviceFrame` (iOS and Android drawn in CSS), the candle-bar canvas (`components/cta/CandleBars.tsx`, used by `CtaCard`'s `bars` option), a pinned approach section (`components/mobile/process/`), a `stores` slot on `CaseStudy`, a `mobile-app` FAQ category.
- Styles: `app/shared/styles/mobile-app.css` for the device frames only (colours via palette tokens and `color-mix`).

## Alternatives rejected

- Port the designers' CSS verbatim: raw hex and px break the token rules.
- Draw the phones as images: the frame, status bar and platform swap would need 36 more assets.

## Risks

- 36 screenshots (about 1.9 MB total, lazy swapped by key) are only fetched when chosen.
- The pinned section depends on viewport height; it falls back to a plain list outside 480-1400px.

## Release Gate

| Gate                          | Status                  |
| ----------------------------- | ----------------------- |
| typecheck, eslint, prettier   | pending                 |
| token audit (no errors)       | pending                 |
| render check 1440 / 768 / 320 | passed (reduced motion) |
| e2e specs (needs localhost)   | pending                 |

## Requirement Traceability

Filled in at verify.

## Delivery Log

- 2026-12-31: started; images extracted to `public/images/mobile-app/screens/` and `public/images/landing/case-mob-*`.
- 2026-12-31: built all sections; render check at 1440, 768 and 320 through the design bundle has no horizontal overflow. Not run: Playwright specs, live scroll behaviour of the pinned approach and the candle-bar sweep.
- 2026-12-31: re-pulled `1798705615-9205`: Web App board unchanged; Mobile App DC-0013 to DC-0017 applied (new card art, badge images, store links for all five apps, Tour de Lights logo, Function RX tint now `brand-bliv-deep`).
- 2026-12-31: re-pulled `1798708818-0ec8`: applied DC-0018 (light logos, no chips), DC-0022 (Instashowing), DC-0023 (shared `PinnedProcessSection`, checked pin/open/release in the design bundle with motion on at 1440 and 390 for both pages). DC-0019 hero gap and DC-0020/0021 are already matched by `--hero-top` and palette tokens.
