---
review: draft
---

# Plan: SEO, SSR speed, code health and responsive pass

## Approach

One shared module, `app/shared/seo/`, owns site URL, per-page SEO copy, a `buildMeta()` helper and the JSON-LD builders. Route `meta()` functions call it, so every page gets the same complete tag set from one place, and the sitemap reads the same page list. `sitemap.xml` is a React Router resource route; `robots.txt` is a static file. Legacy URLs go through one resource route that maps old paths to new ones with a 301. The catch-all route answers 404.

## Alternatives Considered

| Option                                                 | Why not chosen                                                    |
| ------------------------------------------------------ | ----------------------------------------------------------------- |
| Keep fetching titles from WordPress (Yoast)            | Adds a runtime or build-time dependency and the data is `noindex` |
| One `meta()` per route, hand-written                   | Already drifted (no canonical, no OG); easy to forget a tag       |
| Static `public/sitemap.xml`                            | Goes stale when a page is added; the page list is already in code |
| JSON-LD via a component with `dangerouslySetInnerHTML` | React Router renders `script:ld+json` meta entries safely         |

## Notes

- Social images are 1200x630 JPEGs captured from the new heroes (`public/images/og/`). The old image showed the previous site.
- `og:type` is `website`. Titles keep the old wording where it still describes the page.

## Delivery log

- 2026-12-14: SEO carry-over built. `app/shared/seo/*`, routes `/`, `/ai`, `/design-system`, 404 catch-all with a loader, `sitemap.xml` and `legacy-redirect` routes, `public/robots.txt`, OG images, `SeoPage` page object and `e2e/specs/seo/seo.spec.ts` (11 tests green on a 5174 dev server). `npm run typecheck`, eslint on touched files and `npm run build` pass. Responsive and performance tasks wait on the two audit reports.

- 2026-12-14: Reopened scope done. `/privacy-policy` (old text, new design), 13 coming-soon pages at the old URLs with the old titles and descriptions (`app/shared/seo/placeholder-pages.ts`, one `routes/coming-soon.tsx`), `/services/ai-development-services` 301 to `/ai`, sitemap list updated, footer Links column gained Privacy Policy, home title now matches the old one exactly. e2e: 40/40 green. Audit: heading outline, alt text, labels checked; logo-wall images got width and height, social links got `noopener noreferrer`.
- 2026-12-14: AI page moved from `/ai` to `/services/ai-development-services`; `/ai` is gone (404, no redirect, by owner decision); the legacy-redirect route is deleted. Breadcrumb has the Services level.
- 2026-12-14: Not-found page rebuilt inside the marketing layout (header, footer, 404 status, noindex). Performance audit received. Applied: footer form no longer pulls the phone library (`auth` chunk 319 KB to 116 KB raw), below-fold CtaBanner images lazy, `network-glow` video `preload="none"`, `/services/ai-development-services` hero robot (LCP) has `fetchPriority="high"`. Not applied yet: responsive images, footer video compression, caching headers and brotli (needs infra), `LazyMotion`, CSS scroll reveals, prerender. e2e 41/41.
- 2026-12-14: Media pass. `footer-sphere.mp4` re-encoded 3.5 MB to 415 KB (H.264, crf 24, SSIM 0.99 against the original, same 1280x720). AI industry photos cut from 2880 to 1920 px wide (1.5 MB total to 0.9 MB) and each got a 960 px copy used through `srcset` on phones. `featured-forbes`, `health-tablet` and the BackOps logo resized to their displayed size. `VideoLoop` has a `preload` prop; the footer uses `none`. Originals are in git history (commit `942f69f`). Team photos not touched: their crop box makes the displayed size unclear.
- 2026-12-14: Responsive audit applied (only the defects confirmed in code and by before/after screenshots at 1440, 768 and 390): CTA avatars `object-cover`; Fiverr case background no longer stretched between 768 and 1299 px; case-study logos keep their aspect ratio; opportunity cards open on a tap, not while scrolling; tailwind-merge now knows every `site-ai-*` font-size token. The Proptech showings card was changed and reverted: its current look matches the design. AI hero is `min-h-screen`. Wall logo for Repair Pricer is now `repairpricer-yellow.svg` (the black file is deleted).
- 2026-12-14: Phone and tablet pass from 320 px screenshots. Fixed: Proptech showings card and Edtech institution card (text no longer overlaps the image, no empty grey area; the image sits below the text with a fixed height, desktop layout unchanged), Edtech LMS diagram fits at 320, footer submit button fits ("BOOK DISCOVERY CALL"), long tags wrap instead of clipping. Reduced only where the value was large: phone steps of the site type scale (`--text-site-hero-sm`, `display-sm`, `heading-lg`, `lead`, and the AI stat figure 76 to 60 px) through `:root` media queries so no class names changed, case-card padding and gaps, AI stat card padding. Smaller values were left alone. 1440 full-page diffs for home and AI are identical to before. eslint, typecheck, prettier, build clean; e2e 41/41.
