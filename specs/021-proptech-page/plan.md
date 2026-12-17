# Plan: Proptech page

## Approach

- Route `industries/proptech` → `routes/proptech.tsx` (meta from `SEO_PAGES.proptech`, FAQ + breadcrumb JSON-LD), registered before the placeholder map; placeholder entry removed; added to the sitemap.
- Feature code next to `HealthtechPage`: `ProptechPage.tsx`, `components/proptech/{hero,cases,solutions,serve}/`, content in `proptech-content.ts`.
- Reuse: `CaseStudyCard`, `RecedeStack`, `TestimonialsSection`, `FaqSection` (new `proptech` category), `CtaButton`, `Appear`, `Entrance`, `HeightCollapse`.
- Images from Figma to `public/images/proptech/` (hero composited from its three layers; tile icons as SVG; photos as webp).

## Risks

- FAQ answers missing (BQ1), soft Investment photo (BQ3), derived mobile layouts (BQ2).

## Release Gates

| Gate                             | Status |
| -------------------------------- | ------ |
| typecheck, eslint, prettier      | done   |
| Playwright (new spec + existing) | done   |
| Visual pass vs Figma at 1440/390 | done   |

## Delivery Log

- 2026-12-17: built all sections; `/industries/proptech` replaces the coming-soon entry. `PanelAccordion` gained `defaultOpen`, `buttonLabel`, `shadeClassName`, optional `tag` and `text`, and `scrollLength={0}` (no pin) for Who We Serve. `FaqCategory.defaultOpen` added. Tile glows map to palette names (green `success`, violet `primary`, orange `warning-700`, cyan `info-450`, gold `warning`, lilac `primary-150`); tile greys use `neutral-150`.
- 2026-12-17: Figma gives title and copy only for the Property Managers panel; the other four show their title alone. Figma spells "Sartups & SaaS"; the page says "Startups & SaaS".
