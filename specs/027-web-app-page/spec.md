---
spec_issue_number:
spec_issue_url:
status: human-review # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: to be named by the user; only the approver sets status: done
branch:
---

# Web app development page on /services/web-app-development

## Clarifications

### Session 2026-12-31

- Q1: Which route? → A: the existing `/services/web-app-development` (user, 2026-12-31: "we have a web app development page route. build that page"). It stops being a coming-soon placeholder.
- Q2: Final copy for the Wizard Bins & Auctions case card? → A: not given. The card keeps the designers' placeholder lines (`WIZARD_BINS_PLACEHOLDER` in `webapp-content.ts`) until the user supplies copy.
- Q3: Design source? → A: the "Staunch Website: New pages" artifact, board `Page-WebApp-1440` with the `WebApp-V2-Process` section (the 768 and 320 boards re-embed the 1440 page, so the page is built responsive).

## Blocking Questions

None open.

## Context

The designers drew the Web App page on the new-pages canvas from the shared sections library. It has a parallax hero with cycling product screens, the client logo row, a stats card beside a "Got a Web App Idea Ready to Build?" card with a pressable "Book a Call" keycap, a scroll-driven "Our Approach" section of six stacked stage cards, "Web Apps We Have Built" (four case cards) and the site footer.

## Audience & Roles

| Role                 | Where they meet this                                            | Can they use it? |
| -------------------- | --------------------------------------------------------------- | ---------------- |
| Visitor (signed out) | `/services/web-app-development`, from the navbar and the footer | Yes              |

## Expected Behaviour per Role

- Happy: every section renders in light and dark theme at 1440, 768 and 320 wide.
- Loading / empty / error: none (static content).
- Permission denied: none.
- Reduced motion: the hero shows its first screen with no parallax, the keycap and stage cards show their final state, nothing moves on its own.

## Source of Truth

The "Staunch Website: New pages" artifact (`535c6a48-6fd8-47d4-9538-4332b22d4f73`): `Page-WebApp-1440.dc.html`, `WebApp-V2-Process.dc.html`, `webapp-v2.css`, `webapp-v2-sections.js`. Copy is the designers'; client logos, numbers and case cards come from the app.

## Acceptance Criteria

1. WHEN a visitor opens `/services/web-app-development` THE SYSTEM SHALL render the Web App page (one H1 "From idea to web app. Without the long wait") instead of the coming-soon notice, keep the title "Web App Development Services | Staunch", add canonical, breadcrumb and service data, and list the page in `sitemap.xml`.
2. WHEN the page renders THE SYSTEM SHALL show, in order: hero, client logo row, stats card with the "Got a Web App Idea Ready to Build?" card, "Our Approach", "Web Apps We Have Built" and the footer.
3. WHEN the hero is on screen THE SYSTEM SHALL cycle four product screens (Bliv, BackOps, InstaShowing, Wizard Bins & Auctions) every four seconds; WHEN the visitor scrolls THE SYSTEM SHALL move the sky, window and ridge at different speeds, fade the copy out and darken the hero toward night.
4. WHEN "Discuss your Web App" is used THE SYSTEM SHALL go to the book-a-call target; WHEN "View our work" is used THE SYSTEM SHALL scroll to the case studies.
5. WHEN the visitor presses the keycap THE SYSTEM SHALL push the key cap down and let it spring back, and follow the book-a-call link.
6. WHEN each of the six "Our Approach" cards passes about 62% of the viewport height THE SYSTEM SHALL open it (art strokes draw in, then the text fades in); the first card is always open; the heading stays pinned while the cards scroll.
7. WHEN the case cards scroll THE SYSTEM SHALL stack them as on the other pages, in the order Bliv, Wizard Bins & Auctions, BackOps, InstaShowing.
8. IF a visitor prefers reduced motion THEN THE SYSTEM SHALL render every animated item in its end state with no timers.
9. WHILE the screen is under 900px THE SYSTEM SHALL stack the stats card above the call-to-action card and the approach heading above its cards.

## Must Not Change

- Other pages, other coming-soon pages, the shared `CtaBanner` look and copy, the footer.
- Design tokens beyond what the existing rules allow: no new size, radius, blur, text, shadow or breakpoint token without asking.

## Out of Scope

- The other two new pages (mobile app, custom software), real copy for the Wizard Bins card, a dedicated social image for this page (it reuses the home image until one is supplied).
- Changing the design artifacts.

## Done When

The page shows in both themes at 1440, 768 and 320, typecheck / eslint / prettier / token audit are clean, the SEO and web-app e2e specs pass, and the approver has reviewed.

## Reopened scope

### Reopened 2026-12-31 — call-to-action card background (DC-0011)

The designers replaced the wave picture on the "Got a Web App Idea Ready to Build?" card with candle bars on plain violet. AC10: WHEN the stats and call-to-action cards render THE SYSTEM SHALL draw the candle-bar canvas, sweep a light across it every 9.5 seconds (still under reduced motion, paused off screen), and tighten the stat rows from 900px so the card is shorter. Built in spec 028 (`CtaCard` `bars`, `StatsPanel` `dense`).

### Reopened 2026-12-31 — pinned "Our Approach" and name spelling (DC-0019, DC-0022, DC-0023)

AC6 now reads: WHEN the visitor scrolls into "Our Approach" on a screen 480 to 1400px tall THE SYSTEM SHALL pin the section and open the cards in proportion to the scroll (eased), lifting the list to keep the newest card in view and moving the heading down beside it (it stays on top below 900px), then release it one section gap after the sixth; otherwise, under reduced motion, or without scripting it is a plain list with every card open. The hero screen is named "Instashowing". Shared with the Mobile page as `PinnedProcessSection`.

### Reopened 2026-12-31 — case copy, StellarGRE card, glass button, stage colours (DC-0024, DC-0026, DC-0027, DC-0028)

The hero's "View our work" is a glass button (`site-glass`), not white. The Wizard Bins & Auctions card carries its written heading, text, industry (RetailTech) and tags, so its placeholder is gone. A fifth card, StellarGRE, follows Instashowing and takes the home page card's copy. In "Our Approach" the Build card is `primary-100` and the Test card `primary-50`. AC: THE case order SHALL be Bliv, Wizard Bins & Auctions, BackOps, Instashowing, StellarGRE.

### Reopened 2026-12-31 (version `1798720004-463d`, DC-0034 and DC-0035)

- DC-0035: below 1024px the client logo row rotates through all 21 logos in three slots (shared with the Mobile App page).
- DC-0034: the five case card logos sit in boxes sized by their visible artwork on one left edge; the BackOps logo stays white.

### Reopened 2026-12-31 (version `1798731338-f990`, DC-0044)

The Maintain stage reads "the live web app" here (shared `PinnedProcessSection` takes a `subject`). The stats card is now full width from 640 to 899px (it was capped at 340px from 768px, so "$50M+" spilled out).

### Reopened 2027-01-01 (version `1798786059-6839`, DC-0047)

The hero headline is two lines, "From idea to web app." then "Without the long wait.". The stat figures roll in digit by digit (`StatRoll`, shared by every stats card). The Services menu now lists Web App, Mobile App, Custom Software, AI, UI UX. The designers' "View case study" note (no destination until detail pages exist) does not apply here: cards keep linking to Our work.

### Reopened 2027-01-01 (version `1798809517-d7f5`, DC-0049, DC-0050, DC-0051, DC-0053)

- Hero: the stage is taller and the grass shorter, sized so about 70% of the product screen sits above the grass from 320 to 1920px; there is more room above the hero buttons (40px); the frame and screen corners are concentric, with a slimmer frame below 768px.
- The heading block above "Web Apps We Have Built" has a 32px gap to its buttons, and on a phone each case card's cover is a short band with the text below it (`shortPhoneArt`, service pages only).
- Store badges are 40px tall (32px below 380px).
- The Services menu opens on, and marks, the page you are on.
- Contact form: one error outline on the dropdowns and readable error text (`danger-soft`); the industry label reads "Your industry" on phones.
