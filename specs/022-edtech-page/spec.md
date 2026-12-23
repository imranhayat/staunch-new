---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: the one person who may set status: done
branch: main
---

# Edtech industry page (`/industries/edtech`)

## Clarifications

### Session 2026-12-17

- Q1: Which design? → A: Figma "Staunch Website Redesign", frame "Edtech (updated)" (node `7457:14745`, 1440 x 9809).
- Q2: URL? → A: `/industries/edtech`. It is a coming-soon placeholder today; the real page replaces it and keeps its SEO title and description.
- Q3: Navbar and footer? → A: Reuse the marketing navbar and footer, as on the other industry pages.
- Q4: Reuse? → A: Case cards (`EDTECH_CASES`), `PanelAccordion`, `TestimonialsSection`, `TeamCarousel`, `FaqSection`. The case and serve sections are now the shared `PageCasesSection` and `ServeSection`, also used by Proptech.
- Finalized decisions kept: shared FAQ heading and description with the first question open, first Who We Serve panel open, visible keyboard focus, no clipped text at any width.

## Blocking Questions

- BQ1 (resolved): the Figma REST API and MCP were rate-limited at first, so interim crops were used. The source images were then exported with a new token: the six solution pictures (composed on the card background at 2x) and the four Who We Serve photos.
- BQ2: Figma has no mobile or tablet frames. Below 1280px the solution cards stack (text, then the cropped picture); below 1024px everything is derived from desktop.
- BQ3: The Figma FAQ shows only one answer ("Who owns the code and the IP?"). Cost, build time and team hours reuse the home answers.
- BQ4: Hover on a solution card changes only the frame (to violet) in Figma; no extra copy appears.

## Section inventory (Figma px, 1440 wide)

| #   | Section                                     | y / h       | Source                                 |
| --- | ------------------------------------------- | ----------- | -------------------------------------- |
| 1   | Hero (glow, headline, two CTAs, dashboard)  | 0 / 1142    | New                                    |
| 2   | EdTech Solutions We Build (6 picture cards) | 1142 / 1854 | New                                    |
| 3   | Our Work (StellarGRE, ScholarDen)           | 2996 / 2030 | `PageCasesSection` + `EDTECH_CASES`    |
| 4   | Who We Serve (4 photo panels)               | 5026 / 1132 | `ServeSection` (`PanelAccordion`)      |
| 5   | Testimonials                                | 6158 / 793  | `TestimonialsSection`                  |
| 6   | Real team, real offices                     | 6951 / 991  | `TeamCarousel`                         |
| 7   | FAQ                                         | 7942 / 954  | `FaqSection` with an `edtech` category |
| 8   | Footer contact form                         | 8896 / 912  | `SiteFooter`                           |

## Acceptance criteria (EARS)

- WHEN a visitor opens `/industries/edtech` THE page SHALL render the hero, six solution cards, two case study cards, four Who We Serve panels, testimonials, team carousel and FAQ.
- WHEN a pointer hovers or keyboard focus lands on a solution card THE card frame SHALL turn violet.
- WHEN the viewport is below 1280px THE solution cards SHALL stack without overlapping text and picture.
- THE page SHALL have no horizontal overflow from 320px to 1440px.
- THE first Who We Serve panel and the first FAQ question SHALL be open on load.
- THE sitemap SHALL list `/industries/edtech` and the coming-soon placeholder SHALL be gone.

## Reopened scope 2026-12-18 (Figma audit fixes)

- Case-study buttons are the 52px large size; ScholarDen uses the soft button on its light card and a 400px text column so the copy clears the phone art.
- Hero secondary button uses the palette glass fill; Who We Serve panels open on mouse hover as well as click.

## Reopened scope 2026-12-18 (website feedback PDF)

- On phones the StellarGRE case card shows the phone-in-hands mockup above the text, on a taller card.

## Reopened scope 2026-12-23 (website feedback PDF)

- The "Real team, real offices, real deal." photo section is removed; the FAQ section is the homepage FAQ (`#faq`), so the Edtech-only FAQ category is gone.
- The hero dashboard gets a progressive blur toward its bottom edge and a thin translucent frame, as in Figma.
- On phones each solution card crops its picture so the mockup shows whole and fills its frame.
- Who We Serve has top and bottom section padding (shared `ServeSection`) and its panels open and close over 1.5s (`PanelAccordion` `slow`).
- Headings that break with `<br />` keep a space before the break ("What our partners say", "Building the Next Healthtech").

- The hero follows the design CSS: a 22px backdrop-blur band (55% of the visible dashboard, 326px from 1200px up) fading to black at 79.97%, a 107/76 dashboard frame with a 30px radius and a 15px translucent border, six vertical guides and two light-blue accent lines, and a white "View our work" button.
- The "EdTech Solutions We Build" section follows the Figma frame: translucent 4px frames (dark or grey with a visible edge) around tinted boxes, text and art positioned as designed, two new wide cards (Student Information & Management Systems, Virtual Learning Environments), 80px section padding top and bottom, and `useCardReveal` so a tap, hover or focus turns the frame violet.
