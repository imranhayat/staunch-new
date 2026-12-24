---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P3 # P0 | P1 | P2 | P3, see the detail rule
approver: # TBD: the one person who may set status: done
branch:
tier: lite
---

# PageSpeed report fixes for the home page

## Context

The PageSpeed Insights run of 2026-12-24 for the home page (mobile) scored Performance 100, Accessibility 97, Best Practices 100, SEO 100, Agentic Browsing 1/2. The failures are one prohibited ARIA use, a few oversized images, and missing security response headers.

**Roles affected:** none (public marketing page).

**Before:** run PageSpeed Insights on the deployed home page. Accessibility lists `aria-label` on `<p>` (the stat figures) as a prohibited ARIA attribute, and Agentic Browsing fails the same element.

## Acceptance Criteria

1. WHEN a stat figure renders in `StatCard` or `AiStatCard` THE SYSTEM SHALL expose its value to assistive tech through visually hidden text, with no `aria-label` on the `<p>`.
2. WHEN the healthtech lungs art loads THE SYSTEM SHALL offer a 640px and a 1024px source through `srcset`/`sizes`, so a phone downloads the smaller file.
3. WHEN any document is served THE SYSTEM SHALL send `X-Frame-Options`, a CSP `frame-ancestors` directive, `Cross-Origin-Opener-Policy`, `X-Content-Type-Options` and `Referrer-Policy` headers.
4. IF a page needs to open a popup that keeps its opener (OAuth) THEN THE SYSTEM SHALL still allow it (COOP is `same-origin-allow-popups`).
5. WHEN the AI capabilities carousel renders THE SYSTEM SHALL put `role="group"` and `aria-roledescription="slide"` on a `<div>` inside each `<li>`, not on the `<li>` (the AI page run of 2026-12-24 flagged this as an incompatible ARIA role and a malformed accessibility tree).

## Files Reference

| File                                                                 | Change                                                                |
| -------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `app/features/landing/components/stats/StatCard.tsx`                 | sr-only value instead of `aria-label`                                 |
| `app/features/landing/components/ai/stats/AiStatCard.tsx`            | same                                                                  |
| `app/features/landing/components/industry/HealthtechSection.tsx`     | `srcSet` and `sizes` on the lungs image                               |
| `public/images/landing/health-lungs-640.webp`                        | new 640px variant                                                     |
| `app/entry.server.tsx`                                               | security headers                                                      |
| `app/features/landing/components/ai/capabilities/CapabilityCard.tsx` | slide role and label on an inner `div`                                |
| `app/features/landing/components/industry/PhotoCard.tsx`             | `object-cover` instead of a stretched fill (stethoscope aspect ratio) |

## Must Not Change

- The count-up animation and visual layout of the stats.
- The lungs art's rendered size and position.
- A full script-restricting CSP is not added here: React Router's inline hydration scripts need a per-request nonce.

## Out of Scope

- Render-blocking CSS (single 65 KiB stylesheet).
- Non-composited animations (`fx-flow` stroke-dashoffset, `fx-sheen` background-position): they are the design effect and are unscored.
- Unused JavaScript, Forbes/Yahoo/Payoneer image variants (savings under 31 KiB, depend on device pixel ratio).
- A strict nonce-based CSP and Trusted Types.

## Done When

- [ ] Every Acceptance Criterion above is met
- [ ] `npm run typecheck` and `npm run lint` pass
- [ ] Re-run PageSpeed Insights after deploy: Accessibility and Agentic Browsing no longer list the stat `aria-label`
- [ ] No secrets, keys, or `.env` values in the diff
- [ ] `status: human-review` set. Only the approver sets `done`
