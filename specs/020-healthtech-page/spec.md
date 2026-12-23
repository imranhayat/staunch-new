---
spec_issue_number:
spec_issue_url:
status: human-review # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: the one person who may set status: done
branch: main
---

# Healthtech industry page (`/industries/healthtech`)

## Clarifications

### Session 2026-12-15

- Q1: Which design? → A: Figma "Staunch Website Redesign", frame "Staunch Website - Consistent" (node `7265:1507`, 1440 x 11422).
- Q2: URL? → A: `/industries/healthtech`. It is a coming-soon placeholder today (`PLACEHOLDER_PAGES`); the real page replaces it and keeps its SEO title and description.
- Q3: Navbar and footer? → A: Reuse the marketing `SiteNavbar` and `SiteFooter` (`MarketingLayout`). The Figma navbar for this page has anchor links (Who we serve, Outcomes, ...); the global navbar stays, as on `/ai`.
- Q4: Data source? → A: Figma REST API with a read-only file token (MCP seat limit is exhausted). Images are exported from Figma and stored in `public/images/healthtech/`.

## Blocking Questions

- BQ1: The footer form in Figma has page-specific fields (platform type, launch timeline) and a "Building the Next [Healthtech] Product?" heading. Whether the shared footer takes a per-page variant or stays as is needs an owner decision (see plan).
- BQ2: Figma has no mobile or tablet frames. Layouts below 1024 are derived from desktop.
- BQ4 (resolved 2026-12-16): The FAQ in Figma has an answer only for the first question; the owner supplied the final copy for all six, now in `faq-content.ts`. Heading and description are the home FAQ's, by owner decision.
- BQ5: Three card tints (pink, light green, peach) and the 56px and 48px radii have no token; nearest tokens used (see plan).
- BQ3: "Who we serve" and "Compliance" animate in the live design (the "New Scrolll" frame and the badges that sit away from the folder suggest scroll-linked motion). Figma has no prototype interactions, so motion is designed from the static frames.

## Section inventory (Figma px, 1440 wide)

| #   | Section                                     | y / h        | Source                                                               |
| --- | ------------------------------------------- | ------------ | -------------------------------------------------------------------- |
| 1   | Hero (rings image, headline, CTAs)          | 0 / 921      | New light hero; logo wall reused (`LogoWall compact`)                |
| 2   | Capabilities banner ("What We Help You Do") | 921 / 822    | New: lavender stage, phone art, label, heading, "Let's Talk"         |
| 3   | Case studies (Bliv, Karpa, Safer Health)    | 1743 / 2755  | Reuse `CaseStudyCard` + `RecedeStack` with `HEALTHTECH_CASE_STUDIES` |
| 4   | Customized for your business logic          | 4498 / 1337  | New: four-tab showcase card, bespoke CTA row                         |
| 5   | Compliance that holds up                    | 5835 / 2761  | New: badges falling into a folder, heading, five cards               |
| 6   | Testimonials                                | 8596 / 753   | Reuse `TestimonialsSection`                                          |
| 7   | FAQ                                         | 9349 / 930   | Reuse `FaqSection` with a `healthtech` category                      |
| 8   | Footer contact form                         | 10278 / 1143 | Reuse `SiteFooter`                                                   |

## Acceptance Criteria

1. WHEN a visitor opens `/industries/healthtech` THE SYSTEM SHALL render all eight sections with no auth and no horizontal overflow at 390, 768, 1024, 1440.
2. THE SYSTEM SHALL serve the page at the placeholder URL with the placeholder's title and description, and remove the coming-soon entry for it.
3. THE SYSTEM SHALL reuse the existing navbar, footer, logo wall, case study card and stack, testimonials and FAQ shell; no copy of them is created.
4. WHEN a visitor clicks or arrows between the four "business logic" tabs THE SYSTEM SHALL show that tab's logo, title, copy, link and visual, and mark the tab `aria-selected`.
5. WHEN a visitor scrolls the compliance section THE SYSTEM SHALL move the four badges toward the folder; reduced motion leaves the badges at rest, visible.
6. THE SYSTEM SHALL show the Bliv, Karpa and Safer Health case cards linking to their case study pages.
7. Animations reuse motion-library items (`appear`, `entrance`, `letters-in`, `recede-stack`, `cta-button`); new behaviour is added to the library catalog.
8. Colours, shadows and sizes come from tokens; anything without a token is reported, not invented.
9. `npm run typecheck`, eslint, prettier, build and Playwright pass; no file over 300 lines.

## Out of scope

Tablet and mobile frames; a page-specific navbar; the Karpa case study page (card links to its existing target).

## Reopened scope — 2026-12-16

Owner feedback on the Healthtech page:

- The hero buttons match the home page buttons: 16px text, 52px tall, violet primary button, and a light secondary button.
- The case studies show Bliv, Karpa Health, Safer Health and Sparrowell on the same case card as the other pages. The Sparrowell card has a light violet background so its logo stands out, and its page is `/case-studies/sparrowell` (a coming soon notice for now). The "Care Management & Patient Portals" tab links to it. The Sparrowell wording comes from the existing tab copy ("30k+ Patient") and needs the owner's review.
- The last FAQ question ("What is the difference between Fixed Price and Dedicated Engineers?") is removed. The EHR/EMR FHIR/HL7 answer was already supplied and stays.
- The logo wall is the shared one with the one-by-one flip, bigger logos and the priority order.

Waiting on the owner: the client testimonial videos for the Healthtech clients, and which section the owner means by "this card" with a hover effect and an unreadable background (and "movie serve section font size").

## Reopened scope — 2026-12-17: capabilities section

The designers supplied a scroll-driven version of "What We Help You Do" (the Bliv capabilities file). The looping banner video is removed (`public/videos/healthtech/capabilities.*` and its poster) and replaced with a pinned stage built from two new catalog items.

1. WHEN the section is scrolled through THE SYSTEM SHALL pin the stage and send nine cards rising from the bottom centre, growing 0.28 to 1 and straightening, one after the other, into two columns around the phone (`scroll-pill-stage`).
2. THE phone screen SHALL change every 2.3 seconds with a 0.3s slide-and-fade and pause off-screen (`screen-cycle`).
3. WHEN the viewport is 700px wide or less THE cards SHALL arrive one at a time, drift up and fade instead of settling in columns.
4. WHEN `prefers-reduced-motion: reduce` is set THE SECTION SHALL show the heading, all nine cards in a column and the phone, with no scroll choreography.

## Reopened scope — 2026-12-17: compliance folder drop

The designers supplied a scroll-driven version of "Compliance that holds up" (`Compliance scroll into folder.html`). It replaces the earlier badge animation (`ComplianceStage`, the folder picture `folder.webp`); the badge pictures stay the same files, because the HTML's own pictures were lower quality.

1. WHEN the section is scrolled through THE SYSTEM SHALL pin the stage and send the four badges, one after the other, down and into the folder: they curve in from above, turn to their resting angle and shrink as they slip behind the folder's glass front, which dips on each landing (`scroll-folder-drop`).
2. WHILE the badges move THE CAMERA SHALL follow them down the stage until the folder is centred and the title and copy have risen under it.
3. WHILE a badge waits THE SYSTEM SHALL bob it gently, only while the section is on screen.
4. WHEN the viewport is narrow THE STAGE SHALL scale down (never below 0.36) and the title and copy keep their normal responsive size.
5. WHEN `prefers-reduced-motion: reduce` is set THE SECTION SHALL not pin: the badges rest in their starting places above the folder and the title and copy follow in the flow.

## Reopened scope 2026-12-18 (Figma audit fixes)

- Hero primary is the violet button and the secondary the soft button; the capabilities CTA is the large violet button; Karpa's case button is violet; capabilities heading uses the display font; the Sparrowell photo fills the full card width.

## Reopened scope 2026-12-18 (website feedback PDF)

- The Secure Rx & patient-data card's photo reaches the card's right edge, with a deeper scrim and brighter description text.
- The showcase's bottom gap on phones equals its side gap; the "See SonarRx" tab links to its own case-study page (coming soon) instead of the portfolio.
- On phones the compliance cards are pulled up under the empty lower part of the pinned stage.
- 2026-12-18: the phone pull-up is `spacing(57) - 50svh` (was `spacing(140) - 100svh`). The stage text ends a fixed distance below the middle of the screen, so the old value let the cards cover the description on taller phones (390x844, 412x780). The cards now stay at least 26px under the text from 320 to 600 wide.
- On phones the Bliv case card shows its vials above the text (`mobileBgClassName`), on a taller card.
- On phones the showcase tabs are 48px squares with 12px corners (the token nearest 10px) instead of full circles.

## Reopened scope 2026-12-24 (website feedback PDF 4, phones)

- Hero buttons on the home, AI, Healthtech, Proptech and Edtech pages use the small (40px) size below 768px (`CtaButton` `compact`).
- Home "Why Staunch?" stat cards run as a slow looping marquee (pauses on hover, still under reduced motion) below 640px; the grid stays from 640px up and holds the accessible copy.
- Home Proptech cards sit higher over the house art on phones.
- Healthtech: more white space between the hero card and Capabilities on phones; the business-logic panels show one at a time on phones so no panel is padded to the height of the tallest; the badge stage starts higher so the gap under the closing CTA is shorter.
- Not changed: the hero flag and capsule icons. Neither the Figma hero (node 7366:6923, no motion data) nor the desktop page animates them.
