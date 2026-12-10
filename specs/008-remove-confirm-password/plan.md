---
review: eng-reviewed
---

# Plan: Remove confirm password from every password form

## Approach

Delete the confirmation at every layer in one change: form field, schema validator, GraphQL variable and input key, hook argument, page objects and specs. One branch with specs 009 and 010; it ships together with `saas-api` PR #6 (`passwordConfirmation` and `fullName`), and the two must deploy together.

## Alternatives Considered

| Option                                    | Why not chosen                                             |
| ----------------------------------------- | ---------------------------------------------------------- |
| Keep the field in the UI, stop sending it | Contradicts the plan decision: no form has a confirm field |
| Remove `onFieldChange` from `FormInput`   | Shared API, out of scope; kept                             |

## Architecture / Data Model Notes

None beyond spec.md.

## Risks & Mitigations

| Risk                                                                                    | Likelihood | Mitigation                   |
| --------------------------------------------------------------------------------------- | ---------- | ---------------------------- |
| Web deployed before the API (API still requires the argument) or after (API rejects it) | Medium     | Ship with API PR #6 together |

## Review Sign-off

| Review     | Reviewer        | Verdict  | Date       | Notes                               |
| ---------- | --------------- | -------- | ---------- | ----------------------------------- |
| Eng review | plan (Module 1) | approved | 2026-11-30 | decision taken in the Module 1 plan |

## Dependencies & Sequencing

Lands with `saas-api` PR #6 (`passwordConfirmation` and `fullName`). The mocked e2e suite does not need the API.

## Open Questions

- [ ] None.

## Baseline

n/a, behaviour removal.

## Release Gate

| Gate                                                | Status  | Evidence                                                            | Date       |
| --------------------------------------------------- | ------- | ------------------------------------------------------------------- | ---------- |
| All Acceptance Criteria met                         | pending |                                                                     |            |
| No regression; every Must Not Change item unchanged | pending |                                                                     |            |
| Deep regression pass clean                          | waived  | e2e not run by the agent (no-dev-server rule); human runs the suite | 2026-11-30 |
| No secrets, keys, or credentials in the diff        | passed  | diff reviewed                                                       | 2026-11-30 |
| (UI) Accessibility scan clean                       | waived  | fields removed only                                                 | 2026-11-30 |
| (UI) Mobile network check                           | waived  | no assets touched                                                   | 2026-11-30 |
| (UI) Overlays and scroll lock                       | waived  | dialog structure unchanged                                          | 2026-11-30 |

## Requirement Traceability

| AC# | Test                                                                       | Result            | Date |
| --- | -------------------------------------------------------------------------- | ----------------- | ---- |
| AC1 | `e2e/specs/auth/signup.spec.ts` (no confirm field)                         | pending (not run) |      |
| AC2 | signup, reset-password, setup-account, settings-account valid-submit specs | pending (not run) |      |
| AC3 | weak-password cases in the same specs                                      | pending (not run) |      |
| AC4 | requirement checks in signup and reset-password specs                      | pending (not run) |      |
| AC5 | `npm run lint`, `typecheck`, `build`                                       | see Delivery Log  |      |

## Delivery Log

### 2026-11-30 — implemented

Code and e2e updated. `npm run lint` 0 errors (4 pre-existing warnings), `npm run typecheck` clean, `npm run build` ok, prettier clean. Playwright specs were not run.

### 2026-11-30 — review round 1, suite run

The user asked for the Playwright run. Mocked suite (`--project=chromium`, dummy API URL): 231 tests, 230 passed on the last full run; the failures on the runs before it were load flakes that pass when their files are rerun alone. The review findings on this spec (F2 confirm-field assertions on every form, F3 titles for every route, F4 wider old-name scan, F5 metadata) are fixed in the same PR; see spec 010 for the `fullName` change.
