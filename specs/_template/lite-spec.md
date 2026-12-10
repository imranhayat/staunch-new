---
spec_issue_number:
spec_issue_url:
status: draft # draft | ready | in-progress | blocked | human-review | done
priority: P2 # P0 | P1 | P2 | P3, see the detail rule
approver: # the one person who may set status: done
branch:
tier: lite
---

# <Feature title>

## Context

[1-2 sentences: what exists today, why it's insufficient, why now.]

**Roles affected:** [role → where they meet it; what roles that can't use
it see instead]

**Before (bug fixes only):** [repro steps or a failing test, written so
someone else can rerun it]

## Acceptance Criteria

Write each criterion in EARS notation — a trigger plus an observable
response. See `specs/_template/spec.md` for the full pattern table if you
need WHILE/WHERE; the two forms below cover most Lite specs.

1. WHEN [trigger] THE SYSTEM SHALL [specific, pass/fail, observable response]
2. IF [edge case] THEN THE SYSTEM SHALL [specific handling]

## Files Reference

| File                | Change            |
| ------------------- | ----------------- |
| `path/to/file:line` | What changes here |

## Must Not Change

- [Existing behaviour that must stay identical]

## Out of Scope

- [Thing that seems related but is NOT part of this spec]

## Done When

- [ ] Every Acceptance Criterion above is met
- [ ] `<test-dir>/<area>/<flow>.test.*` covers the flow, including the
      IF/THEN path if there is one
- [ ] Your test suite passes
- [ ] Quick manual check: no new errors/warnings in the flow you touched,
      and every Must Not Change item still behaves the same
- [ ] No secrets, keys, or `.env` values in the diff
- [ ] PR opened from the PR template, Not verified filled in honestly
- [ ] `status: human-review` set. Only the approver sets `done`

## Related

- #NNN — the companion tracking issue, if you use one

---

If this grows past Lite's bounds mid-build (a second flow, a 5th file, or it
turns out to touch auth/payments/billing/data model) — stop, create the Full
`specs/<NNN>-<slug>/` folder from `specs/_template/`, move what's useful from
this file into `spec.md`, and continue there. Don't keep stretching a Lite
spec past what it was built for.
