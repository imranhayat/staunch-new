# Tasks: Site navbar with submenus

## Setup

- [x] Nav data in `app/shared/site/nav.ts` (AC1, AC6)

## Flows

### Flow: desktop dropdowns (AC1-5, 9)

- [x] `useNavDropdown` hook, `SiteNavDropdown`, `SiteNavLink`, wire into `SiteNavbar`
- [x] e2e: hover opens, click toggles, Escape closes and refocuses, outside click closes, only one open

### Flow: mobile menu (AC7-8)

- [x] `SiteMobileMenu` groups with `HeightCollapse`, scroll within the viewport
- [x] e2e: group expands, link closes the menu

### Flow: links (AC6)

- [x] e2e: Our work opens externally with safe `rel`; every internal href resolves to a page (not the 404)

## Verify

- [x] typecheck, eslint, prettier, build, Playwright full suite, screenshots

## Reopened scope: desktop submenu redesign (AC11-17)

- [ ] `app/shared/site/nav-panels.ts` content (services + industries, repo images)
- [ ] `SiteNavServicesPanel`, `SiteNavIndustriesPanel`, veil, rework `SiteNavDropdown` / `SiteNavLinks`
- [ ] e2e: desktop panel content, hover changes the preview, no View all on desktop; mobile and footer tests unchanged
- [ ] Verify by hovering on a production build (port 4180), 1440 and 1100 wide, both navbar tones; typecheck, lint, prettier, token audit
