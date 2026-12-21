---
spec_issue_number:
spec_issue_url:
status: human-review # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: the one person who may set status: done
branch: main
---

# AI Services page (`/ai`)

## Clarifications

### Session 2026-12-14

- Q1: Which design? → A: Figma "Staunch Website Redesign", frame "AI Services" (node `6720:15615`, 1440 x 11939).
- Q2: Navbar and footer? → A: Reuse the existing marketing `SiteNavbar` and `SiteFooter` unchanged (`MarketingLayout`).
- Q3: Reuse? → A: Reuse the home page components, motion library items and sections wherever the Figma design matches (logo wall, testimonials, FAQ shell, case study cards and stack, footer, count-up, appear, recede-stack).
- Q4: Data source? → A: Figma REST API with a read-only file token (the MCP seat limit is exhausted; REST responds again).

## Blocking Questions

- BQ1: The FAQ in Figma has nine questions and no answers. Draft answers are in `ai-faq-content.ts`; owner to supply final copy.
- BQ2: "AI in Your Industry" only has copy for Healthcare. Draft one-line descriptions are used for Education, Real Estate and Supply Chain; owner to supply final copy.
- BQ3: Case studies "Write Now AI" and "Fiverr AI Tool" have three tag pills whose text is literally `---` in Figma. Rendered as designed until real tags are supplied.
- BQ4: "Eight capabilities" shows seven cards in Figma (01 to 07). See plan for the 8th.
- BQ5: Capabilities section uses Geist / Geist Mono in Figma; the site ships Inter Tight / DM Mono. Substituted unless the font files are supplied.

## Context

The home page (`/`, spec 011) is done. Design added an "AI Services" inner page that reuses the home page vocabulary: dark hero, logo wall, light stat cards, dark card grids, stacked case studies, carousel, testimonials, FAQ and the contact footer.

## Section inventory (Figma px, 1440 wide)

| #   | Section                               | y / h        | Source                                                                                                   |
| --- | ------------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------- |
| 1   | Navbar + hero (robot, headline, CTAs) | 0 / 917      | Navbar reused; hero new (raster has baked text, rebuilt in HTML)                                         |
| 2   | Logo wall                             | 799 / 118    | Reuse `LogoWall`                                                                                         |
| 3   | Engineered AI, Measurable Outcomes    | 918 / 921    | New: four chart stat cards with `count-up` and chart reveals                                             |
| 4   | AI Opportunities in Your Business     | 1839 / 1403  | New: five dark cards with mini UIs                                                                       |
| 5   | Engineering AI for Real-World Impact  | 3242 / 3796  | Reuse `CaseStudyCard` + `RecedeStack` (4 cases)                                                          |
| 6   | Eight capabilities, one team          | 7038 / 979   | New: tick dial, card carousel, arrows                                                                    |
| 7   | AI in Your Industry                   | 8017 / 861   | New: all seven industries as one row; the active one is wide, the rest fold to 86px with vertical labels |
| 8   | Testimonials                          | 8878 / 753   | Reuse `TestimonialsSection`                                                                              |
| 9   | Straight Answers (FAQ)                | 9631 / 1164  | Reuse `FaqSection` shell with new content                                                                |
| 10  | Footer contact form                   | 10796 / 1143 | Reuse `SiteFooter`                                                                                       |

## Acceptance Criteria

1. WHEN a visitor opens `/ai` THE SYSTEM SHALL render all ten sections with no auth and no horizontal overflow at 390, 768, 1024, 1440.
2. THE SYSTEM SHALL reuse the existing navbar, footer, logo wall, testimonials and FAQ components; no copy of them is created.
3. Animations reuse motion-library items (`appear`, `count-up`, `recede-stack`, `path-light`, `slot-cycle`, `cta-button`, `border-light`, `height-collapse`, `drag-marquee`); any new behaviour is added to the library catalog and shown on `/design-system`.
4. Reduced motion shows static end states; loops pause off-screen.
5. Colours and shadows come from tokens (new tokens in `site-theme-ai-*.css`).
6. `npm run typecheck`, eslint, prettier, build and Playwright pass; no file over 300 lines.

## Out of scope

Tablet and mobile frames do not exist in Figma; layouts below 1024 are derived from desktop. The nav gets no new link to `/ai` unless requested.

## Reopened scope — 2026-12-16

Owner feedback on the AI services page:

- The hero title shows as plain text with a rise-in entrance. The letter-by-letter reveal that clipped the text is not used here. The hero description is larger and both buttons use the large size.
- The logo wall is spaced evenly: the gap between the hero and the logos equals the gap between the logos and the stats heading. The wall uses the shared one-by-one flip, bigger logos, the Sparrowell logo and the priority order from the home page.
- The stat cards no longer show the "01 / 04" tag, because the dashes at the bottom already show the order. Labels read "AI platforms launched", "$6M+ Annualized Client Sales" and "Data, AI, and APIs integrated".
- The opportunities intro is "A few of the many business areas where we implement AI, from the data you already have to the work your teams do every day." No em dashes remain in the AI page copy.
- Write Now AI has the tags InsurTech, Generative AI and Claims Automation. Fiverr AI Tool has Open AI and AI Automation. The Fiverr cover no longer has the frosted blur over its bottom edge, so the X, ChatGPT and WordPress icons are sharp.
- The "Our AI Capabilities" heading is removed, because the "Our Capabilities" label above it says the same. That label is now the section's heading for assistive technology.
- Generative AI, RAG and Agentic AI & Business Systems are the last three capability cards. The dial's violet tick starts at the far left tick on the first card and ends near the right end on the last card.
- The footer form changes from the home page apply here through the shared footer.

Waiting on the owner: client testimonial videos for all clients, and the article links for the logos.

## Reopened scope 2026-12-18 (website feedback PDF)

- Supply Chain Operations follows the design's motion: the figures and bars are still, and only the last filled bar blinks (opacity 1 to 0.25, once a second) while the card is on screen. The count-ups, bar grow-in, sweep and live dot are removed.
- On phones the four outcome stat cards swipe sideways in order (scroll snap); from 640px they stay in a grid.
- The "Our Capabilities" eyebrow (icon and label) above the capabilities heading is removed; the "Our AI Capabilities" heading stays.
- The capabilities dial follows the updated design: a symmetric arc (first tick 14.2° and last tick 165.8° below the horizontal, 3.79° apart, the middle tick straight down), so every tick sits inside the section and the left end rises as high as the right.
- 2026-12-21: every AI Opportunities card description uses the same size, `text-heading-sm` (18px) at most and `text-body-base` (14px) at least, and the card text and aspect ratios no longer use rem, unitless-leading or `[w/h]` values (token sizes, `leading-snug`, `leading-tight` and `aspect-w/h`). Card padding, insets and gaps use the new `card-sm|md|lg` spacing tokens (see spec 019); only the fluid middle value of each text clamp still uses `cqw`.
- 2026-12-21: the capabilities carousel has nine cards: "Generative AI Development" (08) and "RAG & Knowledge-Based AI" (09) are added. The meters are spread evenly over the nine cards (5, 9, 14, 18, 23, 27, 32, 36, 41 ticks, the last card full) and the dial moves 4.725 ticks per card, so it still ends on the same tick as before.
- 2026-12-21: on screens 1440px and wider the "AI in Your Industry" description is 18px (was 14px) in a 704px column, and the folded industries' vertical labels are 20px (was 16px). Between 768px and 1439px the description is 16px. From 1920px (new `--breakpoint-1920` token, the `1920:` variant) the description is 20px in a 768px column and the vertical labels are 24px.
- 2026-12-21: the Supply Chain Operations card shows the Figma order flow (Claim received, BackOps processes, Claim processed) instead of the dashboard. WHEN the card scrolls into view THE SYSTEM SHALL loop it: the first line fills (0.7s in, 0.9s long), the second tile lights (2.1s, 0.5s), the second line fills (3.3s, 0.9s), the third tile turns green (4.7s, 0.5s), hold, reset at 7.6s, repeat every 8.1s. WHILE the card is hovered or focused, off screen or under reduced motion THE SYSTEM SHALL rest the flow (first step, or the finished state under reduced motion). Below 900px each step stacks its label under the tile. Adds the `--inset-shadow-glow` token (spec 019).
