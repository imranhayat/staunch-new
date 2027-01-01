---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: to be named by the user; only the approver sets status: done
branch:
---

# Mobile app development page on /services/mobile-app-development

## Clarifications

### Session 2026-12-31

- Q1: Which route? → A: the existing `/services/mobile-app-development` (user, 2026-12-31: "pull ... mobile app development page from claude artifact and make it"). It stops being a coming-soon placeholder.
- Q2: Design source? → A: the "Staunch Website: New pages" artifact (`535c6a48-6fd8-47d4-9538-4332b22d4f73`, live version `1798703577-3ac4`): `Page-MobileApp-1440`, `mobile-app.js`, `mobile-app.css`, `cta-bars.js`, `cta-bars.css`, CHANGELOG DC-0001 to DC-0012.
- Q3: The designers' placeholders (the "X+" apps shipped figure, Function RX and Wizard Bins & Auctions copy)? → A: kept as the designers' stand-ins, reported to the user.
- Q5: Re-pull of `1798708818-0ec8` (DC-0018 to DC-0023): logos without white chips (light SVGs), "Instashowing" spelling, the smoother pinned Approach (shared with the Web App page), token colours (no visible change).
- Q4: Re-pull of version `1798705615-9205` (DC-0013 to DC-0017): new artwork for all five cards, store badge images bottom right on all five, and the supplied Tour de Lights logo. The text store buttons and the dashed "App icon" box are gone from the design, so they are not built.

## Blocking Questions

None open.

## Context

The designers drew the Mobile App page from the shared sections library. It has a hero with five capability tabs beside a phone (iOS or Android, three accent colours, light or dark), the client logo row, a stats card beside a "Got a Mobile App Idea Ready to Build?" card, a pinned "Our Approach" section, "Our Mobile Builds" (five apps with store links), the engagement models, a seven-question FAQ and the footer. Both call-to-action cards (this page and Web App) get the candle-bar canvas background of CHANGELOG DC-0011.

## Audience & Roles

| Role                 | Where they meet this                                           | Can they use it? |
| -------------------- | -------------------------------------------------------------- | ---------------- |
| Visitor (signed out) | `/services/mobile-app-development`, from the navbar and footer | Yes              |

## Expected Behaviour per Role

- Happy: every section renders in light and dark theme at 1440, 768 and 320 wide.
- Loading / empty / error: none (static content).
- Permission denied: none.
- Reduced motion: the candle bars are one still frame, the approach cards are all open and the section is not pinned, the phone does not slide.
- Accent dots use the nearest palette colours (`info-1400`, `primary`, `success-strong`) instead of the designers' hex values, so no palette colour was added.

## Source of Truth

The artifact files above. Copy is the designers'; client logos, numbers and engagement models come from the app.

## Acceptance Criteria

1. WHEN a visitor opens `/services/mobile-app-development` THE SYSTEM SHALL render the Mobile App page (one H1 "Mobile Apps Built for Speed, Stability, and Scale") instead of the coming-soon notice, keep the title "Mobile App Development Services | Staunch", add canonical, breadcrumb and service data, and list the page in `sitemap.xml`.
2. WHEN the page renders THE SYSTEM SHALL show, in order: hero, client logo row, stats and call-to-action cards, "Our Approach", "Our Mobile Builds", engagement models, FAQ and the footer.
3. WHEN a capability tab is chosen (click or arrow keys) THE SYSTEM SHALL show its screen in the phone; WHEN the platform, accent colour or dark mode control changes THE SYSTEM SHALL swap to the matching screenshot, and only "Device permissions" has an Android screen.
4. WHEN the tab is "Device permissions", "Backend integrations" or "Touch and navigation" THE SYSTEM SHALL slide the phone to the bottom of its panel.
5. WHEN the call-to-action cards render THE SYSTEM SHALL draw the candle-bar canvas on the violet card, sweep a soft light across it every 9.5 seconds, pause it off screen, and show one still frame under reduced motion.
6. WHEN the visitor scrolls into "Our Approach" on a screen 480 to 1400px tall THE SYSTEM SHALL pin the section and open the cards in proportion to the scroll (eased), lifting the list to keep the newest card in view and moving the heading down beside it (it stays on top below 900px), then release it one section gap after the sixth; otherwise, under reduced motion, or without scripting it is a plain list with every card open.
7. WHEN the visitor reaches "Our Mobile Builds" THE SYSTEM SHALL stack the five app cards (InstaShowing, StellarGRE, Function RX, Wizard Bins & Auctions, Tour de Lights) like the other pages and show Google Play and App Store badges bottom right of each card (under the text on a phone).
8. WHEN the FAQ renders THE SYSTEM SHALL show seven questions, all closed by default.
9. IF a visitor prefers reduced motion THEN THE SYSTEM SHALL render every animated item in its end state.

## Must Not Change

- Other pages, other coming-soon pages, the footer, the `CtaBanner` look and copy, the case stacking rule (below 1280px a plain column; DC-0001 says 768px and up, raised with the user).
- Design tokens beyond what the existing rules allow: no new size, radius, blur, text, shadow or breakpoint token without asking.

## Out of Scope

- The custom software page, final copy for the placeholders, the real app icons, a dedicated social image (reuses the home image), changing the design artifacts.

## Done When

The page shows in both themes at 1440, 768 and 320, typecheck / eslint / prettier / token audit are clean, the SEO and mobile-app e2e specs pass, and the approver has reviewed.

## Reopened scope

### Reopened 2026-12-31 — dark glow hero, case copy, stage colours (DC-0024 to DC-0033)

The hero is no longer white. A ribbed purple picture (`mobile-hero-glow.webp`) runs behind the copy and the first 250px of the phone panel, then fades to the page colour; the heading and text are white, the heading breaks after "Speed," and "View our work" is a white button. The Capabilities and Live controls panels are white tiles with a soft purple shadow and no strokes; the selected tab and the control rows are `primary-50` tiles. The Instashowing, StellarGRE and Wizard Bins & Auctions cards carry their written copy and tags (Function RX keeps the placeholder). Build and Test stage colours follow spec 027. The navbar reads the hero as dark (`on-dark`). The "all questions closed" rule (DC-0025) already holds.

### Reopened 2026-12-31 (version `1798720004-463d`, DC-0034 and DC-0035)

- DC-0035: below 1024px the client logo row is its own reel of three slots that rotates through all 21 logos in list order, so no lead client is hidden. From 1024px the five-slot wall is unchanged.
- DC-0034: the case card logos sit in boxes sized by their visible artwork, on one left edge and one centre line (the Web App cards use the same sizes).
- Function RX is removed from "Our Mobile Builds" because its copy is not written yet, so the page shows four apps (InstaShowing, StellarGRE, Wizard Bins & Auctions, Tour de Lights). Bring it back, with its picture and logo, once the copy exists. The designers' board still shows five.

### Reopened 2026-12-31 (version `1798731338-f990`, DC-0044, DC-0045)

The Maintain stage reads "the live mobile app" here. DC-0045 (Function RX off the page) matches the removal already made; the designers keep its content hidden behind a flag for later.

### Reopened 2027-01-01 (version `1798786059-6839`, DC-0047)

- The apps-shipped stat is "15+" (the "X+" stand-in is gone).
- AC: THE case order SHALL be Tour de Lights, Wizard Bins & Auctions, Instashowing, StellarGRE (DC-0048 moved Instashowing third; the last card has live store links). The Tour de Lights card uses the one-colour white logo (`logo-tourdelights-white.png`, 166 by 74).
- Stat figures roll in (shared `StatRoll`) and the Services menu order changed, as on the Web App page.
- Open: the designers say the Instashowing Google Play link is not working. The page still links it until they give a working one.

### Reopened 2027-01-01 (version `1798809517-d7f5`, DC-0050 to DC-0053)

- The Wizard Bins & Auctions card pictures now show the Wizard logo on the phone (`case-mob-wizardbins-bg` and `-cover`).
- The phone cards, the heading gap, the store badge size, the Services menu and the contact form follow spec 027. The designers' icon-only store button (DC-0052, DC-0054) is a proposal for approval and is not applied.
