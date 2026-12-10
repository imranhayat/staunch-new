# specs/

This folder holds a spec for every non-trivial feature — either a single
`specs/<NNN>-<slug>.md` file (Lite) or a `specs/<NNN>-<slug>/` folder
(Full) — committed to git. The short version of the rule is always loaded
(`.claude/rules/spec-driven-development.md`); the full workflow
(`*-detail.md`) loads automatically once a file under `specs/` is in play.

## Which tier

**Lite** (default): one user-facing flow, 2-4 files, no auth/payments/
billing/data-model/migration changes, no new dependency, one PR. **Full**:
2+ flows, 5+ files, touches auth/payments/billing/data model or
migrations, a new dependency, or multiple PRs. Grows past Lite mid-build?
Stop and convert to Full rather than stretch it.

## Before either

Search `specs/`, `specs/_archive/` and the issues first. Extend an existing
spec (a dated "Reopened scope" section) rather than starting a second one.
P0 production bugs take the hotfix path in the detail rule: fix first, Lite
spec within a working day. Only the spec's named `approver:` sets
`status: done`.

## Quick version — Lite

1. Write `specs/<NNN>-<slug>.md` from `specs/_template/lite-spec.md`:
   Context, EARS Acceptance Criteria, Files Reference, Out of Scope, a
   "Done When" checklist.
2. Build it, writing the matching test alongside the code, not after.
3. Run your test suite, a quick manual sanity check, review, ship. Every
   "Done When" box checked, PR opened from the template, then
   `status: human-review` for the approver.
4. After the approver sets `status: done`: `git mv specs/<NNN>-<slug>.md specs/_archive/<NNN>-<slug>.md`.

## Quick version — Full

1. Interrogate the request (who/what/why, each role and its states, source
   of truth, what must not change), and file a tracking issue if you use
   one. Set `priority:` and `approver:`. Open product decisions go under
   Blocking Questions (`status: blocked`).
2. Copy that into `specs/<NNN>-<slug>/spec.md` (start from
   `specs/_template/`). `NNN` is the next number after the highest one
   already in this folder.
3. Get an eng review (and a design review for UI work), record the result
   in `plan.md`, including its Release Gate table and an empty Requirement
   Traceability table, plus a Baseline for bugs and performance work.
4. Break the work into checkboxes in `tasks.md`, one "Flow" subsection per
   user-facing flow, each with Dev Notes citing `plan.md`/`spec.md`. Then
   run the Specify Quality Pass — Clarify followed by Analyze, one read
   instead of two — before Build starts.
5. Build it. For each flow, write its test alongside the implementation —
   not deferred. Check off `tasks.md` as you go and append dated entries
   to `plan.md`'s Delivery Log as evidence lands.
6. Before shipping: run your full test suite, then one deep regression
   pass appropriate to your stack, then a final review. Confirm every
   Release Gate in `plan.md` is `passed` or `waived`, the Requirement
   Traceability table is filled in, and every Acceptance Criterion in
   `spec.md` has a Delivery Log entry evidencing it. Open the PR from the
   template and set `status: human-review`.
7. After the approver sets `status: done`: `git mv specs/<NNN>-<slug>/ specs/_archive/<NNN>-<slug>/`.
   If you forget, the next pull reminds you.

## What's in here right now

Each `NNN-slug.md` file or `NNN-slug/` folder is one feature's spec. Code
that predates this convention doesn't get a retroactive spec — it applies
to new work going forward only.

## Enforcement

Start soft: nothing fails the build if you skip linking a spec. Add a CI
check later, once the convention has proven itself and isn't noisy.
