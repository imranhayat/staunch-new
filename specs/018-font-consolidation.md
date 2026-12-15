---
spec_issue_number:
spec_issue_url:
status: in-progress
priority: P2
approver: # TBD: the one person who may set status: done
branch: main
tier: lite
---

# Font consolidation: Inter Tight, Inter and DM Mono only

## Context

The app loads Archivo, Archivo Narrow and Manrope next to Inter, Inter Tight and DM Mono, and the generic monospace stack is used where code and technical labels appear. The design uses three families only, so every other font is replaced.

**Roles affected:** every visitor of the marketing site and the design system page; no role-specific behaviour.

## Mapping

| Old                       | New         |
| ------------------------- | ----------- |
| Geist Mono, Geist         | DM Mono     |
| Archivo, Manrope, Poppins | Inter       |
| Archivo Narrow            | Inter Tight |

Geist and Poppins are not used by any page (the case study HTML exports used them; our pages already use the site fonts), so the live changes are Archivo, Archivo Narrow, Manrope and the generic `font-mono` stack.

## Acceptance Criteria

1. WHEN any page renders THE SYSTEM SHALL request only the Inter, Inter Tight and DM Mono font files.
2. WHEN text uses the former `font-site-stat` or `font-site-cta` classes THE SYSTEM SHALL render it in Inter, and WHEN it used `font-site-stat-narrow` THE SYSTEM SHALL render it in Inter Tight.
3. WHEN text uses `font-mono` (code, design system labels) THE SYSTEM SHALL render it in DM Mono.
4. IF a font file is missing or slow THEN THE SYSTEM SHALL fall back to the system sans or monospace stack, as before.

## Files Reference

| File                                                                       | Change                                                          |
| -------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `app/shared/styles/site-theme.css`                                         | remove the Archivo, Archivo Narrow and Manrope faces and tokens |
| `app/shared/styles/typography.css`                                         | `--font-mono` starts with DM Mono                               |
| `app/shared/lib/utils.ts`                                                  | drop the removed font tokens from the class merge groups        |
| `hero-loop/LoopStat.tsx`, `featured/PayoneerMark.tsx`, `cta/CtaBanner.tsx` | switch to Inter and Inter Tight                                 |
| `public/fonts/`                                                            | delete the three unused font files                              |

## Must Not Change

- `ds-tokens.css` (generated). Its `--font-sans` is already Inter.
- Font sizes, line heights and the page layout around the changed text.

## Out of Scope

- Old specs that mention the previous fonts (they are history).
- System fallback names in the font stacks (Segoe UI, Roboto, Helvetica, Arial).

## Done When

- [x] Every Acceptance Criterion above is met
- [x] `typecheck`, `lint`, `format` and `build` pass
- [x] Landing and seo Playwright specs pass
- [ ] `status: human-review` set. Only the approver sets `done`
