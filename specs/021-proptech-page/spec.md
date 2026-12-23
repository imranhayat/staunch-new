---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: the one person who may set status: done
branch: main
---

# Proptech industry page (`/industries/proptech`)

## Clarifications

### Session 2026-12-17

- Q1: Which design? → A: Figma "Staunch Website Redesign", frame "Proptech" (node `6720:17442`, 1440 x 9812).
- Q2: URL? → A: `/industries/proptech`. It is a coming-soon placeholder today; the real page replaces it and keeps its SEO title and description.
- Q3: Navbar and footer? → A: Reuse the marketing `SiteNavbar` and `SiteFooter`. The Figma navbar here has its own link set (Portfolio, Health Tech, Prop Tech, Ed Tech); the global navbar stays, as on the other industry pages.
- Q4: Data source? → A: Figma REST API with a read-only token (MCP seat limit exhausted). Images exported to `public/images/proptech/`.

## Blocking Questions

- BQ1: Only one FAQ answer exists in Figma ("Can Staunch build an MVP for a PropTech startup?"). The owner has to supply the other seven. Until then the page shows the answered question plus two whose answers already exist on the home FAQ (project cost, team and hours); the others are left out, not invented.
- BQ2: Figma has no mobile or tablet frames. Layouts below 1024 are derived from desktop (checklist: 390px first-class).
- BQ3: The "Investment" photo in Who We Serve is only 448 x 832 in Figma; it looks soft when the card expands. A larger source is needed.
- BQ4: Figma's "What's cookin'" article row sits under the FAQ but is hidden (`visible: false`). Not built.
- BQ5: Figma copy for the Homebldr tags ("30,000+ active users", "100+ countries") and the Repair Pricer blurb differ from the shared case cards (`1M+ Listings`, "A platform simplifying repair estimation…"). The shared cards are used as they are; difference reported to the owner.

## Section inventory (Figma px, 1440 wide)

| #   | Section                                              | y / h       | Source                                                                          |
| --- | ---------------------------------------------------- | ----------- | ------------------------------------------------------------------------------- |
| 1   | Hero (night tower, headline, two CTAs)               | 0 / 936     | New                                                                             |
| 2   | Case studies (Instashowing, Homebldr, Repair Pricer) | 936 / 3083  | Reuse `CaseStudyCard` + `RecedeStack` with `PROPTECH_CASE_STUDIES`; new heading |
| 3   | PropTech Solutions We Build (9 tiles)                | 4019 / 1688 | New: bento grid of glow tiles                                                   |
| 4   | Who We Serve (5-panel accordion with photos)         | 5707 / 1096 | New: expanding photo panels                                                     |
| 5   | Testimonials                                         | 6803 / 733  | Reuse `TestimonialsSection`                                                     |
| 6   | FAQ ("Straight Answers")                             | 7536 / 1134 | Reuse `FaqSection` with a `proptech` category                                   |
| 7   | Footer contact form                                  | 8669 / 1143 | Reuse `SiteFooter`                                                              |

## Acceptance Criteria

1. WHEN a visitor opens `/industries/proptech` THE SYSTEM SHALL render all sections with no auth and no horizontal overflow from 320 to 1440px.
2. THE SYSTEM SHALL serve the page at the placeholder URL with the placeholder's title and description, and remove the coming-soon entry.
3. THE SYSTEM SHALL reuse the navbar, footer, case study card and stack, testimonials and FAQ shell; no copy of them is created.
4. WHEN a visitor hovers, focuses or clicks a Who We Serve panel (or uses the arrow keys) THE SYSTEM SHALL expand it, fold the others to vertical labels, and mark it `aria-expanded`. On phones the panels stack.
5. WHEN a solutions tile enters view THE SYSTEM SHALL fade it in with a stagger; reduced motion shows it at rest. WHEN a tile is hovered or focused THE SYSTEM SHALL slide its icon and title to the top left over 0.3s and reveal its description (Figma `Client Logos` hover variant); on touch screens the description is always shown. Descriptions are placeholder copy, set per tile in `proptech-content.ts`.
6. THE SYSTEM SHALL show Instashowing, Homebldr and Repair Pricer cards linking to their case study pages, each card fully clickable.
7. Colours, shadows and sizes come from tokens; anything without a token is reported, not invented.
8. `npm run typecheck`, eslint, prettier, build and Playwright pass; no file over 300 lines.

## Out of scope

Tablet and mobile frames; a page-specific navbar; the hidden article row; inventing FAQ answers.

## Reopened scope - 2026-12-17 (prototype interactions)

The Figma REST output carries prototype `interactions` (an earlier note that the file has none was wrong: the key is `interactions`, not `reactions`). Found: hover on buttons (0.4s), home Featured cards (0.3s), AI bento cards (0.28s), AI industry tabs (0.4s), AI capabilities cards (variable on enter/leave), Proptech solution tiles (0.3s), dropdown options (0.2s), click on form fields (0.2s), Healthtech showcase icons (click, 0.3s), logo wall (timeout, 0.64s). Proptech tiles done; the rest are being compared with the app.

## Reopened scope 2026-12-17 (states and overflow audit)

- Solution tiles size themselves from an invisible copy of the open layout, so the revealed copy never clips on touch screens, on hover at 768px or at 320px (AC5, e2e `expectCopyInsideTile`).
- Focus rings: the base `outline: 0` reset is now in `@layer base`, so `focus-visible:outline-*` utilities work. Who We Serve strips, roll links, AI opportunity cards and the capabilities carousel show a focus ring from the keyboard. Case study page links (`View All`, `More about us`, related cards) draw `shadow-focus`.
- FAQ heading and description are the same on every page and the first question opens by default.

## Reopened scope 2026-12-17 (updated Figma, frame 7415:12781)

- Hero heading 68px, description 20px, primary violet "Book a Discovery call" button.
- Case studies: violet text eyebrow, 56px title, glass "View case study" buttons, Repair Pricer / Homebldr / Instashowing copy and the warm dark wash on Instashowing follow this page's frame (page-only overrides in `PROPTECH_PAGE_CASES`).
- Solutions: "What we build" chip, full-colour icons, centred hover layout, real hover copy for all ten cards, "Document & transaction management".
- Who We Serve: short strip labels, full panel titles and descriptions for all five panels, 20px description.
- Open questions for the owner: FAQ heading and eight questions (conflicts with the shared FAQ rule), footer redesign, testimonials label colour, Repair Pricer logo, Who We Serve panel height.

## Reopened scope 2026-12-18 (Figma audit fixes)

- Solution tiles use 32px corners and a 1px black-a07 border; only the CRM and property-management tiles carry the card shadow; the hover lift and violet shadow are gone and the hover copy is medium weight.
- Who We Serve panels (shared `PanelAccordion`) also open when a mouse pointer enters a closed strip; touch, keyboard and click are unchanged.
- Case-study and hero glass buttons use the palette glass fill (`white-a14`) instead of a page override.

## Reopened scope 2026-12-23 (website feedback PDF)

- The FAQ lists the seven supplied questions (software types, cost, MVP, integrations, AI, extending a platform, timeline).
- Who We Serve panels open and close over 1.5s instead of 0.9s, and the section has top and bottom padding.
- On phones the open solution tiles keep extra bottom padding so the copy clears the tile edge.
- The Wizardbid and Momentum testimonial posters are cropped to remove the dark strips baked into their edges, so the cards fill edge to edge.
- Open: the case-card tag and button font (feedback asks for a change, target font not named).
