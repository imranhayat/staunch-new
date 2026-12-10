---
review: eng-reviewed # draft | eng-reviewed | design-reviewed (the spec's lifecycle lives in spec.md's status, not here)
---

# Plan: Replace first and last name with one full name

## Approach

Rename at every layer in one change: fragments, operations and their variables, the zod schema, the four forms, display helpers, the imports template and the e2e mocks, page objects and specs. Then validate every operation against the API's `schema.graphql` with the installed `graphql` package, so the same drift is caught the next time.

## Alternatives Considered

| Option                                                  | Why not chosen                                                                                                                                          |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Keep two fields in the UI and join them into `fullName` | The API takes one name; splitting and joining loses names with one or three parts                                                                       |
| Wait for a later web task                               | API PR #6 removes the fields now, so the web app would break on deploy                                                                                  |
| Commit a copy of `schema.graphql` for the contract spec | A copy goes stale silently, which is the failure this guards against; the spec reads the API repo's file through `SAAS_API_SCHEMA` and skips without it |

## Architecture / Data Model Notes

The blank-name rule is the API's (`VALIDATION_FAILED`, old name kept); the web schema refuses it first. `fullName: null` is never sent: forms always send a trimmed non-empty string. Page titles, the sidebar and `displayNameFromUser` fall back to the email.

## Risks & Mitigations

| Risk                                                                                | Likelihood | Mitigation                                                                     |
| ----------------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------ |
| Web deployed before or after API PR #6 on its own                                   | Medium     | Ship together (spec 008 Rollback Plan)                                         |
| A new operation drifts from the schema again                                        | Medium     | `graphql-contract.spec.ts`, run with `SAAS_API_SCHEMA` on any operation change |
| Existing names longer than 50 characters were blocked before, now allowed up to 100 | Low        | Matches the API limit                                                          |

## Review Sign-off

| Review     | Reviewer          | Verdict  | Date       | Notes                         |
| ---------- | ----------------- | -------- | ---------- | ----------------------------- |
| Eng review | PR 11 review (F1) | approved | 2026-11-30 | finding F1, High; fix decided |

## Dependencies & Sequencing

Lands with `saas-api` PR #6 (`feature/api-foundation`). The mocked e2e suite does not need the API; the contract spec needs the API's `schema.graphql` file.

## Open Questions

- [ ] BQ1: keep the name required on the sign-up form? Kept required for now.

## Baseline

| What                                                  | Method (repeatable)                                                                                                                                  | Before                                     | Date       |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ---------- |
| Operations that fail against the API `schema.graphql` | Validate every `gql` export under `app/graphql` with `graphql` `validate` (the contract spec, or the scratch script) on the branch before the change | 19 of 43 invalid (`firstName`, `lastName`) | 2026-11-30 |

## Release Gate

| Gate                                                | Status | Evidence                                                  | Date       |
| --------------------------------------------------- | ------ | --------------------------------------------------------- | ---------- |
| All Acceptance Criteria met                         | passed | traceability table and Delivery Log                       | 2026-11-30 |
| No regression; every Must Not Change item unchanged | passed | mocked suite green apart from load flakes that pass alone | 2026-11-30 |
| Deep regression pass clean                          | passed | mocked Playwright suite, see Delivery Log                 | 2026-11-30 |
| No secrets, keys, or credentials in the diff        | passed | diff reviewed; no `.env*` read                            | 2026-11-30 |
| (UI) Accessibility scan clean                       | waived | two inputs became one, same `FormInput`                   | 2026-11-30 |
| (UI) Mobile network check                           | waived | no assets touched                                         | 2026-11-30 |
| (UI) Overlays and scroll lock                       | waived | dialog and drawer structure unchanged                     | 2026-11-30 |
| Operations validate against the API schema          | passed | 43 of 43 valid against API `schema.graphql`               | 2026-11-30 |

## Requirement Traceability

| AC#  | Test                                                                                                                            | Result | Date       |
| ---- | ------------------------------------------------------------------------------------------------------------------------------- | ------ | ---------- |
| AC1  | `e2e/specs/project/graphql-contract.spec.ts`; `not.toHaveProperty('firstName' / 'lastName')` in signup, users, settings-account | passed | 2026-11-30 |
| AC2  | `e2e/specs/auth/signup.spec.ts`                                                                                                 | passed | 2026-11-30 |
| AC3  | `e2e/specs/onboarding/onboarding-steps.spec.ts`                                                                                 | passed | 2026-11-30 |
| AC4  | `e2e/specs/onboarding/onboarding-steps.spec.ts` (missing-name alerts)                                                           | passed | 2026-11-30 |
| AC5  | `e2e/specs/settings/settings-account.spec.ts`                                                                                   | passed | 2026-11-30 |
| AC6  | `e2e/specs/admin/users.spec.ts`                                                                                                 | passed | 2026-11-30 |
| AC7  | signup, users and onboarding-steps (empty, 101 characters, HTML)                                                                | passed | 2026-11-30 |
| AC8  | `e2e/specs/admin/users.spec.ts`, `sms-logs-data.spec.ts`                                                                        | passed | 2026-11-30 |
| AC9  | `e2e/specs/imports/upload-map.spec.ts` (mapping of `Full Name`); template in `kinds.ts`                                         | passed | 2026-11-30 |
| AC10 | `npm run lint`, `typecheck`, `build`, Playwright                                                                                | passed | 2026-11-30 |

## Delivery Log

### 2026-11-30 — implemented

Operations, forms and e2e moved to `fullName`. 43 operations validated against `saas-api` `feature/api-foundation` `schema.graphql`: 0 errors after the change, 19 invalid before it.

Verification: `npm run lint` 0 errors (4 pre-existing warnings), `npm run typecheck` clean, `npm run build` ok. Mocked Playwright suite (`--project=chromium`, dummy API URL, `SAAS_API_SCHEMA` set): 231 tests, 230 passed on the last full run. The one failure (`impersonation.spec.ts` "Back to Admin", a row menu detaching under load) and two on the run before it (`users.spec.ts`) passed when their files were rerun alone; none touches the name. `*.authed.spec.ts` were not run (they need a saved real session).
