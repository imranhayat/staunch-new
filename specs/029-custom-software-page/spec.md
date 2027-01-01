---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: to be named by the user; only the approver sets status: done
branch:
---

# Custom software development page on /services/custom-software-development

## Clarifications

### Session 2026-12-31

- Q1: Which route? → A: the existing `/services/custom-software-development` (user, 2026-12-31: "check custom software development page from artifact implement it"). It stops being a coming-soon placeholder and keeps its old title and description.
- Q2: Design source? → A: the "Staunch Website: New pages" artifact (`535c6a48-6fd8-47d4-9538-4332b22d4f73`, version `1798731338-f990`): board `Page-CustomSoftware-1440` (the 768 and 320 boards re-embed it, so the page is built responsive), `csd.js` (hero, engagement, FAQ), `CSD-Process`, CHANGELOG DC-0036 to DC-0046.
- Q3: Dark theme for the new light hero? → A: the designers drew light only. Built as a dark violet panel with the same shapes in the dark theme (a decision of this build, flagged in the hand-off).
- Q4: The same Maintain wording fix applies to Web App and Mobile App (DC-0044)? → A: yes, "the live web app" and "the live mobile app" there; "the live software" here.

## Blocking Questions

None open.

## Context

The designers drew the Custom Software page from the shared sections library plus a new hero. It has a light hero panel with a half circle of business functions turning around the Staunch mark and two cards (35+ Platforms Built, $50M+ Raised by Clients), the client logo row, a stats card beside an "Outgrown your existing software?" card with the "Book a Call" keycap, the six-stage "Our Approach", "Products We Have Delivered" (four case cards), the engagement models, a seven-question FAQ and the footer, whose headline reads "Building the Next Software Product?" on this page only.

## Audience & Roles

| Role                 | Where they meet this                                                    | Can they use it? |
| -------------------- | ----------------------------------------------------------------------- | ---------------- |
| Visitor (signed out) | `/services/custom-software-development`, from the navbar and the footer | Yes              |

## Expected Behaviour per Role

- Happy: every section renders in light and dark theme at 1440, 768 and 320 wide.
- Loading / empty / error: none (static content).
- Permission denied: none.
- Reduced motion: the circle of functions stays still and the rest follows the existing pages' reduced-motion rules.

## Source of Truth

The artifact files above. Copy is the designers'; client logos, avatars and case cards come from the app.

## Acceptance Criteria

1. WHEN a visitor opens `/services/custom-software-development` THE SYSTEM SHALL render the Custom Software page (one H1 "Software built around your business. Not the other way around.") instead of the coming-soon notice, keep the title "Custom Software Development Services - Staunch" and its old description, add canonical, breadcrumb and service data, and list the page in `sitemap.xml`.
2. WHEN the page renders THE SYSTEM SHALL show, in order: hero, client logo row, stats card with the call-to-action card, "Our Approach", "Products We Have Delivered", engagement models, FAQ and the footer.
3. WHEN the hero is on screen THE SYSTEM SHALL turn ten business-function tiles around the Staunch mark on two hairline orbits (outer one way, inner the other, one turn in 30 seconds, tiles kept upright) and show the "35+ Platforms Built" and "$50M+ Raised by Clients" cards.
4. WHEN "Discuss Your Project" is used THE SYSTEM SHALL go to the book-a-call target; WHEN "Explore Our Work" is used THE SYSTEM SHALL scroll to the case studies.
5. WHEN the stats and call-to-action cards render THE SYSTEM SHALL show 9+ years of expertise, 35+ Platforms Built and $50M+ Raised by Clients without a picture, beside "Outgrown your existing software? Let's build what comes next." with the pressable "Book a Call" keycap.
6. WHEN "Our Approach" renders THE SYSTEM SHALL use the Web App page's six stages, with the Maintain stage reading "the live software" here, "the live web app" on the Web App page and "the live mobile app" on the Mobile App page.
7. WHEN the case cards scroll THE SYSTEM SHALL stack four cards: Bliv, Wizard Bins & Auctions, BackOps, InstaShowing.
8. WHEN the visitor reaches the footer on this page THE SYSTEM SHALL show the headline "Building the Next Software Product?" with "Software" fixed; every other page keeps the rotating word.
9. IF a visitor prefers reduced motion THEN THE SYSTEM SHALL keep the function tiles still.
10. WHILE the screen is under 1200px THE SYSTEM SHALL hide the two small round icons beside the circle and move the hero cards under it; WHILE under 600px THE SYSTEM SHALL show only the five outer tiles at a smaller size and stack the cards.

## Must Not Change

- Other pages, other coming-soon pages, the shared `CtaCard` look, the footer on every other page.
- Design tokens beyond what the existing rules allow: no new size, radius, blur, text, shadow or breakpoint token without asking.

## Out of Scope

- A dedicated social image for this page (it reuses the home image).
- Changing the design artifacts.

## Done When

The page shows in both themes at 1440, 768 and 320, typecheck / eslint / prettier / token audit are clean, the SEO and custom-software e2e specs pass, and the approver has reviewed.

## Reopened scope

### Reopened 2027-01-01 (version `1798786059-6839`, DC-0047)

The stats card figures ("9+", "35+", "$50M+") roll in digit by digit through the shared `StatRoll`, and the Services menu lists Custom Software third (Web App, Mobile App, Custom Software, AI, UI UX).

### Reopened 2027-01-01 (version `1798809517-d7f5`, DC-0050, DC-0053)

The hero headline now starts 192px from the top at 1440, 156px on tablet and 132px on phones (92px plus the section gap), and the phone cards, heading gap, Services menu and contact form follow spec 027.
