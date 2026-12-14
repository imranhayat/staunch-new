---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: the one person who may set status: done
branch: main
---

# SEO, SSR speed, code health and responsive pass

## Clarifications

### Session 2026-12-14

- Q1: Which app holds the SEO to carry over? → A: the old Next.js site at `/home/imran/STA/staunch`. Its titles and descriptions come from the WordPress Yoast API (`backend.staunch.co`), its structured data from `src/lib/schemas.ts`, its crawl rules from `public/robots.txt` and `src/app/sitemap.ts`.
- Q2: What are the old app's weaknesses we must not copy? → A: pages are fetched from a CMS at build time (a CMS outage breaks metadata); `canonical` was returned at the wrong key so it never rendered; `og:type` was `article` for every page; the OG image is a screenshot of the old hero (1245x857); the sitemap used `new Date()` for every URL; `robots.txt` disallowed WordPress paths that do not exist here; the Yoast data is `noindex` and only worked because the front end ignored it.
- Q3: Scope? → A: (1) carry SEO over, (2) review SSR and what can move to the server, (3) code reuse and optimisation findings, (4) a responsive pass on both pages. Part 3 and 4 findings come from audits; only agreed fixes ship.

## Blocking Questions

- BQ1: Old URLs (`/services/*`, `/industries/*`, `/company`, `/contact-us`) are indexed today. The new site only has `/` and `/ai`. Default: 301 to the closest section (`/services/ai-development-services` to `/ai`, `/industries/healthtech` to `/#healthtech`, and so on). Owner to confirm the mapping.
- BQ2: Page titles and descriptions use the old wording (typos fixed). Owner to confirm or supply new copy; it lives in `app/shared/seo/pages.ts`.
- BQ3: The old site loads Google Tag Manager and GA4 in the layout. The new app has no analytics. Not added until the owner confirms (consent and privacy).
- BQ4: `/privacy-policy` existed on the old site; there is no replacement page, so it is not redirected.

## Acceptance Criteria

1. EVERY public page SHALL render in the server HTML: `<title>`, meta description, canonical link, robots, Open Graph (type, title, description, url, image, site name, locale), Twitter card and JSON-LD.
2. `/robots.txt` and `/sitemap.xml` SHALL be served; the sitemap lists only indexable pages, with absolute URLs.
3. Unknown URLs SHALL answer HTTP 404 with `noindex`; `/design-system` SHALL be `noindex` and absent from the sitemap.
4. Old indexed URLs SHALL answer a single 301 to their mapped destination.
5. Structured data: `Organization` and `WebSite` on `/`; `Service` and `BreadcrumbList` on `/ai`; `FAQPage` where an FAQ shows.
6. `npm run typecheck`, eslint, prettier, build and Playwright pass; no file over 300 lines.

## Out of scope

Analytics (BQ3), new page copy, Yoast integration (the new app does not call WordPress).

## Reopened scope (2026-12-14): privacy policy and placeholder pages

The owner asked for the old site's URLs to keep working with the same search metadata, without linking to the old pages from the new navigation.

- AC7: `/privacy-policy` renders the old policy text in the new site design, with the old title and description.
- AC8: These old URLs render a "coming soon" page with the old title and description and the old illustration: `/company`, `/contact-us`, `/services`, `/industries`, `/industries/{healthtech,edtech,proptech}`, `/services/{web-app-development,custom-software-development,mobile-app-development,user-experience-design}`, `/faqs`, `/our-work`. None of them is linked from the navbar or footer.
- AC9: `/services/ai-development-services` answers one 301 to `/ai` (the page now lives there).
- AC10: `sitemap.xml` lists the pages the old sitemap listed, plus `/ai` and `/privacy-policy`.
- The earlier redirect mapping (BQ1) is withdrawn except for AC9.

### Update (2026-12-14): AI page at the old URL

The AI page lives at `/services/ai-development-services`, the old site's URL. AC9 changes to: `/ai` answers one 301 to `/services/ai-development-services`. The sitemap lists the AI page at its old URL. The BreadcrumbList is Home, Services, AI Development Services, as on the old site.

Amended the same day: `/ai` is removed with no redirect and answers 404. AC9 is withdrawn, and the legacy-redirect route and module are deleted.
