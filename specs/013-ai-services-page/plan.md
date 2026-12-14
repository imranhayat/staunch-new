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
- 2026-12-14 (reopened, Figma node 6720:15614 "AI Services Page Updated"): only "AI in Your Industry" changed. The Container variants show all seven industries at once: the active column is 924px wide with its title (28/30) and description at the bottom, the other six fold to 86px with a left divider and a rotated 16/20 label. Built as a CSS grid whose columns animate (`grid-template-columns`), hover or click opens an industry, arrows removed, the industry tabs became accordion buttons (`aria-expanded`). Mobile keeps the stacked list. The hero and stats variants in that section are copy only and were left alone, as were the navbar and footer. Gates: `tsc`, `eslint`, `prettier`, `ai.spec.ts` (12 tests, one new).
- 2026-12-15 (reopened, same Figma section): the AI Opportunities bento changed too. New layout: SOAP 540x700 beside a stack of Provider and Medication (752x340), then Repair and Buy-Box (646x447), then a full-width Supply Chain Operations card (1312x300); heading gets a trailing period. Hover now lays a frosted scrim (`bg-site-ai-opp-scrim` + `backdrop-blur-popup`) over the still-visible, blurred mini UI with the description in white at the bottom, replacing the violet face and glow. SOAP gained Recording, Sign & send and AI Report cards; Medication became a horizontal calendar + queue panel; Provider is a banner crop of the same photo. Hover copy for the five existing cards stays as the content-doc text; Supply Chain copy is the Figma text. New tokens: card fill, scrim, supply meter orange, positive green, empty bar, pill. Gates: `tsc`, `eslint`, `prettier`, `ai.spec.ts` (13 tests, one new hover test).
