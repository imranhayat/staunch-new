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
