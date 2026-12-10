---
spec_issue_number:
spec_issue_url:
status: draft # draft | ready | in-progress | blocked | human-review | done
priority: P2 # P0 | P1 | P2 | P3, see the detail rule
approver: # the one person who may set status: done
branch:
---

# <Feature title>

## Clarifications

Before this spec's `status` moves past `draft`, resolve ambiguity with at
most 5 numbered questions, asked one at a time — not batched. For each:
state why it matters, then either a short list of options with a
recommended default, or a single short-answer prompt. Append the answer
immediately under the session heading below; save after each one instead of
waiting for all five.

### Session <YYYY-MM-DD>

- Q1: [question] → A: [answer]

## Blocking Questions

Product decisions this spec can't make on its own. While any is open, set
`status: blocked`. Give each a recommended answer, so the approver can say
"yes" instead of designing from scratch. Once answered, move it into
Clarifications above and delete it here.

- BQ1: [question]. Recommended: [answer]. Why: [one line]

## Context

[2-3 sentences: what exists today, why it's insufficient, why now. Frame from
the stakeholder perspective — who is affected and why they care.]

## Audience & Roles

| Role | Where they meet this (screen / URL / platform) | Can they use it? |
| ---- | ---------------------------------------------- | ---------------- |
|      |                                                |                  |

## Current State

[Verified description of current behavior. Audit table if this affects one
member of a family. File paths and line numbers. Verification date if state
could drift.]

## Proposed Change

[What changes. Architecture diagram if helpful.]

### Implementation Details

[Specific files, schemas, API shapes, patterns to follow. Zero design
decisions left for the implementer.]

## Expected Behaviour per Role

One row per role above. Every state gets a concrete answer. "Same as happy
path" is fine if it's true; blank isn't.

| Role | Happy path | Empty | Loading | Error | Permission denied |
| ---- | ---------- | ----- | ------- | ----- | ----------------- |
|      |            |       |         |       |                   |

## Source of Truth

[Which system owns each piece of data this touches, e.g. "The API owns
subscription state; the frontend only caches it and refetches on focus."
Name it per entity when there's more than one.]

## Acceptance Criteria

Write each criterion in EARS notation (Easy Approach to Requirements
Syntax) — a trigger plus an observable response, so it stays testable
instead of becoming a vibe.

| Pattern           | Form                                                   | Use when                    |
| ----------------- | ------------------------------------------------------ | --------------------------- |
| Ubiquitous        | THE SYSTEM SHALL [response]                            | Always true, no trigger     |
| Event-driven      | WHEN [trigger] THE SYSTEM SHALL [response]             | A specific action causes it |
| State-driven      | WHILE [state] THE SYSTEM SHALL [response]              | True only during a state    |
| Unwanted behavior | IF [condition] THEN THE SYSTEM SHALL [response]        | Error/edge case handling    |
| Optional feature  | WHERE [feature is enabled] THE SYSTEM SHALL [response] | Feature-flagged behavior    |

1. WHEN [trigger] THE SYSTEM SHALL [specific, pass/fail, observable response]
2. IF [edge case] THEN THE SYSTEM SHALL [specific handling]
3. Tests written and passing
4. No degradation of existing functionality

## Done When

[One observable sentence someone outside engineering could check, e.g. "A
Viewer on /reports sees Export disabled with a tooltip, and an Admin
downloads a CSV of the filtered rows."]

## Testing Plan

| Layer       | What | Count |
| ----------- | ---- | ----- |
| Unit        |      |       |
| Integration |      |       |
| E2E         |      |       |

## Rollback Plan

[How to undo if something goes wrong]

## Effort Estimate

[Per-component breakdown]

## Files Reference

| File                | Change            |
| ------------------- | ----------------- |
| `path/to/file:line` | What changes here |

## Must Not Change

Stronger than Out of Scope: behaviour that must still work exactly as it
does today after this ships. The deep regression pass's inverse check runs
against this list.

- [Existing behaviour that must stay identical]

## Out of Scope

- [Thing that seems related but is NOT part of this spec]

## Related

- #NNN — the companion tracking issue, if you use one
- Related to #NNN — a distinct defect found mid-build gets its own spec
  that links back here; it doesn't widen this one

## Reopened Scope

Leave empty. If follow-up work lands on this same feature later, add a
dated `### Reopened <YYYY-MM-DD> — <why>` subsection here instead of
opening a new spec, and set `status` back to `in-progress`.
