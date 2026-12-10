# Tasks: <Feature title>

Each item references the Acceptance Criterion (AC#) or Testing Plan row it
satisfies. Check items off as they land — don't batch-complete at the end.

## Setup

- [ ] [task] (AC#)

## Flows

One subsection per user-facing flow. Build its test side by side with the
implementation — not deferred to a separate pass at the end. An
`IF <condition> THEN THE SYSTEM SHALL <response>` (EARS "unwanted
behavior") criterion gets its own flow entry exercising that failure path,
same as a happy-path `WHEN` criterion — error handling is tested, not
assumed.

### Flow: <flow name> (AC#)

**Dev Notes** — only what's extracted from `spec.md`/`plan.md`; cite
`[Source: plan.md#section]` for every technical claim, or write "No
specific guidance found." Carry forward anything the previous flow's
implementation revealed.

- File refs: [paths]
- Technical constraints: [...] `[Source: plan.md#section]`
- Notes from previous flow: [...] (omit on the first flow)

- [ ] Implement [specific change]
- [ ] `<test-dir>/<area>/<flow>.test.*` — [specific scenario, incl. the
      error path if this flow covers an IF/THEN criterion]
- [ ] Test strategy: [unit / integration / end-to-end, and why]

### Flow: <flow name> (AC#)

**Dev Notes** — `[Source: plan.md#section]` citations; carry forward
notes from the previous flow.

- File refs: [paths]
- Technical constraints: [...] `[Source: plan.md#section]`
- Notes from previous flow: [...]

- [ ] Implement [specific change]
- [ ] `<test-dir>/<area>/<flow>.test.*` — [specific scenario]
- [ ] Test strategy: [unit / integration / end-to-end, and why]

## Other Tests

- [ ] Unit: [specific test] (Testing Plan row)
- [ ] Integration: [specific test] (Testing Plan row)

## Deep Regression Pass (before shipping)

If this needs a locally running service, get explicit go-ahead before
starting one — never start it automatically. Run a deep regression pass
appropriate to your stack against every flow above (browser pass for a
UI app; full request-spec suite plus a query-performance/N+1 check for an
API — see the detail rule's ADAPT note), then log the findings as a
Delivery Log entry in `plan.md`.

- [ ] Test data: synthetic accounts and records only. Block or mock every
      vendor call (payments, OAuth, SMS, email) at the network layer, e.g.
      Playwright's `page.route`, so no real charge or message can go out
- [ ] Functional pass + inverse: every item in spec.md's Must Not Change
      still behaves exactly as before
- [ ] Break-it pass: invalid/empty/huge/mixed input, rapid repeat, double
      click, keyboard-only (where applicable)
- [ ] Error/log check: zero new errors or warnings
- [ ] Resource check: no leaked state, connections, or listeners after stress
- [ ] (UI) Overlays: open and close each modal/drawer/menu repeatedly;
      scroll lock released, no stray backdrops or focus traps left behind
- [ ] Performance check: no new slow paths (long tasks, slow queries, N+1s)
- [ ] Findings (bugs found+fixed, evidence, what wasn't tested) logged in
      `plan.md`'s Delivery Log

## Docs / Cleanup

- [ ] [task]

---

If a task turns out unnecessary, strike it through with a one-line reason
instead of deleting it: `~~[ ] task~~ — skipped: reason`.
