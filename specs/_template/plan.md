---
review: draft # draft | eng-reviewed | design-reviewed (the spec's lifecycle lives in spec.md's status, not here)
---

# Plan: <Feature title>

## Approach

[The technical approach chosen. One or two paragraphs — not a restatement of
spec.md's Implementation Details, but the reasoning behind choosing it.]

## Alternatives Considered

| Option | Why not chosen |
| ------ | -------------- |

## Architecture / Data Model Notes

[Anything beyond what spec.md already specifies — sequencing across files,
migration order, API contract decisions, state management choices.]

## Risks & Mitigations

| Risk | Likelihood | Mitigation |
| ---- | ---------- | ---------- |

## Review Sign-off

| Review        | Reviewer | Verdict | Date | Notes                                     |
| ------------- | -------- | ------- | ---- | ----------------------------------------- |
| Eng review    |          |         |      |                                           |
| Design review |          |         |      | (omit row if no UI/design-system surface) |

## Dependencies & Sequencing

[What must land before this, what this blocks, in what order within this
feature if it spans multiple PRs.]

## Open Questions

- [ ] [anything still unresolved before implementation starts]

## Baseline

Record the "before", and how you measured it, before writing any code, so
the "after" in the Delivery Log is a comparison, not an assertion. Required
for bug fixes and performance work; write "n/a, new behaviour" otherwise.

| What                            | Method (repeatable)               | Before   | Date |
| ------------------------------- | --------------------------------- | -------- | ---- |
| [repro / failing test / metric] | [command, script, or exact steps] | [result] |      |

## Release Gate

Define every gate this feature must clear before it ships — write this
section before Build starts, even though nothing can be `passed` yet. A gate
moves to `passed` (evidence linked or quoted in the Delivery Log below) or
`waived` (one-line reason) — never deleted once named.

The rows marked (UI) are defaults for anything with a web interface. For
API-only work, mark them `waived` with a reason rather than deleting them.
<!-- ADAPT: pick your mobile and desktop widths, e.g. 390px and 1280px. -->

| Gate                                                          | Status  | Evidence | Date |
| ------------------------------------------------------------- | ------- | -------- | ---- |
| All Acceptance Criteria met                                   | pending |          |      |
| No regression; every Must Not Change item unchanged           | pending |          |      |
| Deep regression pass clean (see tasks.md)                     | pending |          |      |
| No secrets, keys, or credentials in the diff                  | pending |          |      |
| (UI) Accessibility scan clean at mobile and desktop widths    | pending |          |      |
| (UI) Mobile network check: no hidden or oversized assets load | pending |          |      |
| (UI) Overlays and scroll lock clean after repeated open/close | pending |          |      |
| [feature-specific gate]                                       | pending |          |      |

## Requirement Traceability

One row per Acceptance Criterion in `spec.md`. Fill in as each flow's test
lands — the Delivery Log entries below cite this table as evidence, not the
other way around.

| AC# | Test                            | Result  | Date |
| --- | ------------------------------- | ------- | ---- |
| AC1 | <test-dir>/<area>/<flow>.test.* | pending |      |

## Delivery Log

Append-only — add a dated entry each time something material happens during
Implement, Verify, or Ship. Don't rewrite earlier entries; add to them. This
is what closes the loop: the evidence that an Acceptance Criterion was met
lives in the same document as the criterion itself, not just implied by a
merged PR nobody reopens.

### <YYYY-MM-DD> — <what happened>

[What was verified, what broke and got fixed, test results, which
Acceptance Criterion (AC#) in spec.md this evidences. Quote the actual test
output or reviewer sign-off where it matters — don't paraphrase it away.]

---

Before shipping: every Release Gate row above is `passed` or `waived`, and
every Acceptance Criterion in `spec.md` has at least one Delivery Log entry
evidencing it. Then set `spec.md`'s status to `human-review`. Only the
named approver moves it to `done`.
