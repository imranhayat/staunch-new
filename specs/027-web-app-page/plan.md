---
review: draft
---

# Plan: Web app development page

## Approach

All page code lives in the landing feature (`components/webapp/`), like the other marketing pages: the logo wall, stats panel's data, CTA card and case stack are reused. The route is a thin `routes/web-app.tsx` with `buildMeta`; the placeholder entry for the path is removed, the page is added to `SEO_PAGES` and the sitemap.

Reused: `LogoWall`, `StatsPanel` (made to accept a side card instead of a picture), a `CtaCard` split out of `CtaBanner`, `PageCasesSection` (made to accept an actions slot), `CaseStudyStack`, `CtaButton`, `Entrance`, `Appear`.

New and page-specific: `WebAppHeroSection` (layered scenery, cycling screens, scroll depth through one CSS variable written by a hook, no React renders per scroll), `BookCallKeycap`, `WebAppProcessSection` with its six cards. Hero and process styles that need keyframes or sibling selectors live in `shared/styles/web-app.css`.

Images extracted from the artifact (base64 in its script) become webp files under `public/images/web-app/` and the Wizard Bins case images under `public/images/landing/`.

## Alternatives Considered

| Option                                                 | Why not chosen                                                                |
| ------------------------------------------------------ | ----------------------------------------------------------------------------- |
| Port the design's CSS hacks that hide the stats image  | Fragile child selectors; an optional side card on `StatsPanel` is cleaner     |
| Re-render scroll position into React state in the hero | One re-render per scroll event; a CSS variable written on the section is free |

## Risks & Mitigations

| Risk                                               | Likelihood | Mitigation                                                      |
| -------------------------------------------------- | ---------- | --------------------------------------------------------------- |
| Placeholder copy on the Wizard Bins card goes live | Medium     | One constant, flagged in the hand-off and the spec              |
| Hero images are heavy (sky 80 KB, ridge 330 KB)    | Low        | webp, lazy for the screens after the first, sized in the markup |

## Release Gates

| Gate                                     | Status  |
| ---------------------------------------- | ------- |
| typecheck, eslint, prettier, token audit | pending |
| SEO and web-app e2e                      | pending |
| visual check at 1440, 768, 320           | pending |

## Requirement Traceability

Filled in at verify time.

## Delivery Log

- 2026-12-31: spec written; design read from artifact version `1798699925-d07e`.
- 2026-12-31: built. typecheck, eslint, prettier and the token audit are clean (no errors; the audit's warnings are older ones in `site-form.css`, `motion.css` and the palette size budget). Rendered the page from the design bundle at 1440, 768 and 320: it matches the designers' board, including the keycap and the six stage cards. Not verified: the Playwright specs (they need localhost, not started without approval), the scroll-driven card opening and the hero depth in a live browser (the render check runs with reduced motion).
