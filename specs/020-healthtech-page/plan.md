# Plan: Healthtech page

## Approach

- Route: `industries/healthtech` → `routes/healthtech.tsx` (meta from `SEO_PAGES.healthtech`, FAQ + breadcrumb JSON-LD). Registered in `routes.ts` before the placeholder map; the placeholder entry is removed so the sitemap lists it once.
- Feature code in `app/features/landing/` next to `AiPage`: `HealthtechPage.tsx`, `components/healthtech/{hero,capabilities,cases,showcase,compliance}/`, content in `healthtech-*-content.ts`.
- Reuse: `LogoWall compact`, `CaseStudyCard`, `RecedeStack`, `TestimonialsSection`, `FaqSection` (new `healthtech` category, optional eyebrow and footnote), `CtaButton`, `Appear`, `Entrance`, `LettersIn`.
- Images exported from Figma (2x, webp) to `public/images/healthtech/`.

## Risks

- Footer form fields differ from Figma (BQ1): shared footer kept as is.
- Compliance motion is inferred (BQ3).

## Release Gates

| Gate                             | Status  |
| -------------------------------- | ------- |
| typecheck, eslint, prettier      | pending |
| Playwright (new spec + existing) | pending |
| Visual pass vs Figma at 1440     | pending |

## Delivery Log

- 2026-12-15: built all eight sections; `/industries/healthtech` replaces the coming-soon entry; SEO spec updated. Token fallbacks: pink card tint → `primary-150` (ΔE 12.6), green → `success-soft` (8.5), peach → `warning-soft` (9.2), heading ink `#1f2937` → `neutral-1150` (5.7); 56px and 48px radii use `calc(--spacing(N))`.
- 2026-12-15: capabilities banner now plays the supplied scroll video (`public/videos/healthtech/capabilities.{webm,mp4}`, 14 MB source → 0.75 MB webm / 0.9 MB mp4, 1920 wide, 30 fps) through `VideoLoop`; the webp is its poster. The source has a mouse cursor baked into the footage.
- 2026-12-17: capabilities video removed (mp4, webm and poster deleted). The section now uses `ScrollPillStage` and `ScreenCycle` from the designer's HTML: pictures (background, phone frame, nine screens) extracted to `public/images/healthtech/capabilities/`. The navbar overlaps a pinned stage, so the heading sits 96 to 128px from the top.
