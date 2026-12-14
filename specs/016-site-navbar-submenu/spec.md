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
