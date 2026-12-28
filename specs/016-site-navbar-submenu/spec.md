---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: the one person who may set status: done
branch: main
---

# Site navbar with submenus

## Clarifications

### Session 2026-12-14

- Q1: Source of the menu structure? → A: the previous site (`/home/imran/STA/staunch`, `src/components/Navbar/navData.tsx`): What we do (5 services + View all services), Expertise (3 industries + View all industries), Our work (external Behance link), Company.
- Q2: Look? → A: the new site's glass navbar pill, DM Mono uppercase links, existing tokens and motion components. No new tokens, no new dependency.
- Q3: Primary button? → A: stays "Book a call" (the new site's button); the old "Let's talk" is not carried over.

## Context

The new navbar lists four in-page anchors. The previous site had a navbar with two dropdown groups and links to every service and industry page. Those pages exist as coming-soon routes with their old URLs, so the navbar must link to them.

## Audience & Roles

| Role    | Where                | Can they use it? |
| ------- | -------------------- | ---------------- |
| Visitor | every marketing page | Yes, public      |

## Acceptance Criteria

1. THE navbar SHALL show What we do, Expertise, Our work and Company, in that order, plus the Book a call button, from 1024 px up.
2. WHEN the pointer rests on, or focus enters, What we do or Expertise THE SYSTEM SHALL open a glass panel under the navbar listing that group's links, each with its icon; WHEN the pointer or focus leaves THE SYSTEM SHALL close it.
3. WHEN a group trigger is clicked or activated with Enter or Space THE SYSTEM SHALL toggle its panel; `aria-expanded` SHALL follow the state and the chevron SHALL rotate.
4. WHEN Escape is pressed or the user clicks outside an open panel THE SYSTEM SHALL close it, and Escape SHALL return focus to the trigger.
5. WHEN one panel is open and another trigger is entered THE SYSTEM SHALL show only the new one.
6. Our work SHALL open the Behance portfolio in a new tab with `rel="noopener noreferrer"`.
7. WHILE the viewport is under 1024 px THE mobile menu SHALL list the same items; a group SHALL expand and collapse in place, one at a time, to show its links.
8. WHEN a link in the mobile menu is chosen THE SYSTEM SHALL close the menu.
9. WHEN the user prefers reduced motion THE panels SHALL switch without animation.
10. `npm run typecheck`, eslint, prettier, build and Playwright pass; no file over 300 lines.

## Must Not Change

Navbar pill size and look at rest, the logo, the footer links, the Book a call button, page layouts beneath the navbar.

## Out of Scope

A sticky or scroll-aware navbar, an active-page highlight, search, real content for the coming-soon pages.

## Reopened scope: desktop submenu redesign (2026-12-15)

Source: the "Staunch — Hero (Final · A Mega menu)" artifact. Only the **desktop** panels change. The mobile menu, the footer popover (`SiteNavPanel`), `SITE_NAV` and everything else stay as they are.

Decisions: What we do uses the dark glass "mega" panel; Expertise uses the light "Core industries" card. Images reuse existing files in `public/images` until real ones arrive.

### Acceptance Criteria

11. WHEN What we do opens THE SYSTEM SHALL show a dark glass panel under the navbar with a list of the five services (icon, title, one-line description, arrow) on the left and a large preview (image, caption, title, blurb, tags, arrow button) on the right; the first service SHALL be active on open.
12. WHEN the pointer rests on, or keyboard focus moves to, a service THE SYSTEM SHALL make it active and update the preview; the preview SHALL link to the active service.
13. WHEN Expertise opens THE SYSTEM SHALL show a light card headed "Core industries" with Healthtech, Proptech and Edtech in three columns, each with image, icon, title and description, each linking to its industry page.
14. WHILE a panel is open THE SYSTEM SHALL dim the page under the navbar with a veil that does not catch pointer events.
15. WHEN a panel's trigger has focus and ArrowDown is pressed THE SYSTEM SHALL open it and focus its first link; arrow keys SHALL move between links; Escape closes and returns focus to the trigger.
16. THE desktop panels SHALL NOT include a "View all" row; the mobile menu and the footer popover SHALL keep theirs.
17. WHEN the user prefers reduced motion THE panels and veil SHALL switch without animation.

### Must Not Change

Mobile menu, footer popover and its panel component, `SITE_NAV` data, navbar pill at rest, logo, Book a call button.

## Reopened scope 2026-12-18 (website feedback PDF)

- The "What we do" preview shows the WriteNow mockup for AI Development again, and the governance-insights picture (`nav-ai.webp`) for UI UX Design.
- 2026-12-18 (mega menu HTML, "Staunch — Hero (Final · A Mega menu)"): the five "What we do" previews now use that file's pictures (`nav-web.webp`, `nav-software.webp`, `nav-ai.webp`, `nav-mobile.webp`, `nav-design.webp`, all 1440 wide). This replaces the earlier choice above: AI Development shows the governance-insights picture and UI UX Design shows the tablet prototype, as in the HTML.

## Reopened scope 2026-12-28 (website feedback PDF)

- "UI UX Design" in the "What we do" menu (desktop panel, mobile menu and footer popover) opens Staunch Design Studio, `https://studio.staunch.co/`, in a new tab instead of the on-site service page.
- On a light section the navbar "Book a call" button is the brand purple (`primary`, `primary-focus` on keyboard focus) instead of black. Over a dark hero it stays the translucent white glass.
