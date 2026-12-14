---
review: draft
---

# Plan: AI Services page

## Approach

Add route `ai` under `MarketingLayout`. The page lives in `features/landing` (same marketing product area) so it can reuse landing components without a cross-feature import: `features/landing/AiPage.tsx` composes sections from `components/ai/*`. Content lives in `ai-*-content.ts` files next to the existing content files.

## Alternatives Considered

| Option                                         | Why not chosen                                                   |
| ---------------------------------------------- | ---------------------------------------------------------------- |
| New `features/ai` and move shared cards        | Large refactor of landing for no user value                      |
| Copy home components into the AI page          | Violates reuse rules and duplicates motion                       |
| Use the Figma hero raster as a full background | Its text is baked in; text must be real HTML (SEO, a11y, motion) |

## Notes

- Hero raster (`image 368`) contains the headline, buttons and frame lines. The robot half is cropped; text, buttons, frame lines and corner brackets are rebuilt.
- Charts in the stat cards are rebuilt as SVG from the Figma vector paths.
- The 8th capability card does not exist in Figma; the carousel ships seven cards unless copy is supplied.

## Delivery log

- 2026-12-14: built from Figma node 6720:15615. Route `/ai` in `MarketingLayout` (navbar and footer reused). Sections: hero + compact logo wall, stats, opportunities (hover face), case studies, capabilities, industry (7 industries, whole-column hover), testimonials, FAQ (`category="ai"`), footer.
- FAQ categories are an array (`FAQ_CATEGORIES`): `home` and `ai`. Answers for `ai` are drafts; Figma has questions only.
- Library items added to the motion library: `tick-dial` (media), `use-card-carousel` (pointer), `use-replay-counter` (loop), `CountUp` `grouping` prop. Each has a catalog entry, README row and a `/design-system` demo.
- Navbar links now use `/#featured`, `/#healthtech`, `/#proptech`, `/#edtech` so they work off the home page. No AI link in the navbar yet, as requested.
- Gates run: `tsc`, `eslint .`, `prettier --check`, `npm run build`, Playwright (`ai.spec.ts` 8 tests plus the home and design-system specs). Browser-checked on 5174 at 1440, 1024, 768 and 390: no horizontal overflow, console clean.
- Fixed during verification: opportunities grid used `sm:` and `min-[1100px]:` variants that both applied, giving two cards per row at 1440; the variants are now mutually exclusive.
- Open: the `---` tags stay as designed; capabilities heading says "Eight" with seven cards, as in Figma; Geist fonts are not in the repo, so Inter Tight and DM Mono are used.
- 2026-12-14: charts: see specs/016 delivery log (draw/replay removed, breathing added).
