# Plan: Edtech page

1. Move the Proptech case and serve sections into shared `PageCasesSection` and `ServeSection`; Proptech keeps thin wrappers.
2. Content in `app/features/landing/edtech-content.ts`; components under `components/edtech/{hero,solutions,cases,serve}`.
3. Route `app/routes/edtech.tsx` (Service, Breadcrumb and FAQ JSON-LD), SEO entry, sitemap, drop the placeholder.
4. FAQ `edtech` category built from the home answers.
5. E2E: `EdtechPage` page object registered in fixtures, `edtech.spec.ts`.
6. QA kit pass at 320 to 1440 (overflow, clipped text, health, states, Figma compare).
