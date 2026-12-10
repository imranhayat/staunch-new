---
review: draft # draft | eng-reviewed | design-reviewed
---

# Plan: fill in the one-time code

## Approach

Read the code from the message, keep it in a tiny reactive store (`flowStorage` plus an event) and let both code screens read it with `useSyncExternalStore`. No prop threading through the settings page, no new GraphQL selection (the mutations already select `message`).

## Alternatives Considered

| Option                         | Why not chosen                                                                      |
| ------------------------------ | ----------------------------------------------------------------------------------- |
| A separate API field           | The product owner chose the message; the web app only checks the last 6 characters. |
| An env flag on the web app     | The API is the only switch; the web app fills the field whenever a code is there.   |
| Component props from each hook | Settings and auth both would need new props; the store avoids it.                   |

## Architecture / Data Model Notes

- `useDevOtp()` returns the stored code or null; a resend's `setDevOtp` refills an open screen.
- After a resend the form clears its field to the latest code (not to an empty string), so the new code is not wiped.

## Risks & Mitigations

| Risk                                          | Likelihood | Mitigation                                                           |
| --------------------------------------------- | ---------- | -------------------------------------------------------------------- |
| A message that ends with 6 digits by accident | None       | Fixed API sentences end in a full stop                               |
| Code left in storage                          | Low        | 15-minute expiry, cleared with the other flow keys and after confirm |

## Review Sign-off

| Review        | Reviewer | Verdict | Date | Notes                        |
| ------------- | -------- | ------- | ---- | ---------------------------- |
| Eng review    |          | pending |      |                              |
| Design review |          | n/a     |      | one hint line, no new layout |

## Dependencies & Sequencing

Merges after the API PR; works before it too (the field just stays empty).

## Open Questions

(none)

## Baseline

n/a, new behaviour. `npm run lint`: 0 errors (4 existing warnings); typecheck clean.

## Release Gate

| Gate                                         | Status  | Evidence | Date |
| -------------------------------------------- | ------- | -------- | ---- |
| All Acceptance Criteria met                  | pending |          |      |
| No regression in the auth and settings specs | pending |          |      |

## Requirement Traceability

| AC      | Test                                               | Status  |
| ------- | -------------------------------------------------- | ------- |
| 1, 2, 3 | `e2e/specs/auth/dev-otp.spec.ts`                   | pending |
| 4       | `e2e/specs/settings/settings-account.spec.ts`      | pending |
| 5       | `e2e/specs/auth/dev-otp.spec.ts` (storage cleared) | pending |

## Delivery Log

2026-11-28 built and verified. Mocked Playwright: the new `dev-otp.spec.ts` (6 cases) and the email-change case pass, with the rest of `e2e/specs/auth` (74) and `settings-account` passing at two workers; lint 0 errors (4 existing warnings), typecheck and prettier clean. Live pass against the real API with `EXPOSE_OTP=true`: login filled the code (838661) and Verify reached the dashboard with `dev_otp` cleared; forgot password filled the code and Verify reached `/reset-password`. Not run live: sign-up, resend and the email-change dialog (covered by the mocked specs). Under heavy parallel load some unrelated auth specs time out on the Vite dev server; they pass at two workers.
