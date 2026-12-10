---
spec_issue_number:
spec_issue_url:
status: human-review # draft | ready | in-progress | blocked | human-review | done
priority: P1
approver: imran
branch: feature/web-password-and-rename
---

# Replace first and last name with one full name

Companion API change: `saas-api` PR #6 (`feature/api-foundation`) removes `firstName` / `lastName` from the `User` type and from `RegisterAttributesInput` and `UserAttributesInput`, and keeps one `fullName` (String, 1 to 100 characters, nullable). It must merge and deploy together with this PR (see spec 008). Found by the PR 11 review (finding F1).

## Clarifications

### Session 2026-11-30

- Q1: Same PR or its own? → A: The same PR and branch as specs 008 and 009 (`feature/web-password-and-rename`), because API PR #6 carries `passwordConfirmation` and `fullName` together and the web app cannot deploy against one without the other.
- Q2: How does the API treat the field? → A: A blank `fullName` in `updateUser` is refused with `VALIDATION_FAILED` and the old name is kept. An explicit `fullName: null` means "not provided" and changes nothing. The name is nullable, so it is optional at sign-up as far as the API is concerned.
- Q3: Is the name required in the web forms? → A: Yes, wherever the old first and last name were required (sign-up, onboarding step 1, Settings Edit details, admin edit user), so the screens behave as before. The API would accept a sign-up without a name; making it optional in the web sign-up form is a product decision, not taken here (see Blocking Questions).
- Q4: Initials? → A: Unchanged: one letter, the first of the full name (the email when there is no name). Nothing in the app built initials from the first and last name separately.
- Q5: How is the contract kept honest? → A: A Playwright spec validates every exported `gql` document against the API's `schema.graphql` (path in `SAAS_API_SCHEMA`, skipped when unset). The mocked specs alone cannot notice a schema change.

## Blocking Questions

- BQ1: Should the sign-up form keep requiring a name, now that the API makes it optional? Recommended: keep it required for now. Why: it is today's behaviour; onboarding step 1 would collect it anyway, so dropping it from sign-up is a later, separate product choice.

## Context

The web app still selected and sent `firstName` / `lastName`. Once API PR #6 deploys, every operation that selects them fails validation (login, one-time code, current user, Users page, SMS log), sign-up and every profile save are refused, and the onboarding progress has no label for the new missing field. The mocked e2e suite hid this because its mocks never check an operation against the schema.

## Audience & Roles

| Role                  | Where they meet this                                                                         | Can they use it? |
| --------------------- | -------------------------------------------------------------------------------------------- | ---------------- |
| Visitor               | `/signup`                                                                                    | Yes              |
| New user (onboarding) | `/onboarding/step-1`                                                                         | Yes              |
| Signed-in user        | Settings, Account, Edit Details dialog                                                       | Yes              |
| Super admin           | Users page (rows, search, Edit drawer), SMS logs (list and drawer), Imports (users template) | Yes              |

## Current State

Verified 2026-11-30 on the branch before this change: `userSummaryFields`, `userSignInFields` and `smsLogUserFields` select `firstName` and `lastName`; `RegisterUser`, `UpdateUser` and `UpdateManagedUser` take both as variables; `firstNameSchema` and `lastNameSchema` (max 50 each) validate them; the users CSV template has `first_name, last_name`; `OnboardingProgress` labels `firstName` and `lastName`. Display names already preferred `fullName` and fell back to the two parts.

## Proposed Change

One `fullName` everywhere, as the API has it.

### Implementation Details

- Fragments (`app/graphql/fragments.ts`): drop `firstName` and `lastName`; `smsLogUserFields` selects `fullName`.
- Operations: `RegisterUser`, `UpdateUser`, `UpdateManagedUser` take `$fullName: String` and send `fullName`. `SaveOnboardingStep` takes the attributes object, now `{ fullName }`.
- Schema (`shared/lib/schemas/profile.ts`): `fullNameSchema`, trimmed, required ("Please enter a full name"), 1 to 100 characters, letters, spaces, hyphens, apostrophes and periods only (the old name rule). `firstNameSchema`, `lastNameSchema` and `NAME_MAX_LENGTH` are removed.
- Forms use `FormInput` with `fullNameSchema`: sign-up, onboarding step 1 ("Full name"), Settings Edit Details, admin edit user (`UserFormFields`).
- Types and mappers: `AuthGraphQLUser`, `ManagedUser`, `UserFormValues`, `AccountProfile`, `SmsLogUser`, `mapUserToProfile`, `toFormValues`, `displayNameFromUser` (`fullName`, else the email), `smsLogUserLabel`, the SMS log drawer. `formatFullName` is removed.
- `OnboardingProgress`: label `fullName` is "full name" ("Add your full name to continue.").
- Imports (`features/imports/model/kinds.ts`): template columns `email, full_name, phone`, sample row `jane.doe@example.com, Jane Doe, +12025550123`.
- e2e: `buildUser`, onboarding fixtures, imports fixtures (`USER_FIELDS` mirrors the API importer: `full_name`, required, aliases `fullname`, `name`, `contactname`, `personname`), page objects and specs follow.

## Expected Behaviour per Role

| Role               | Happy path                                                                                             | Empty                               | Loading   | Error                                                                        | Permission denied |
| ------------------ | ------------------------------------------------------------------------------------------------------ | ----------------------------------- | --------- | ---------------------------------------------------------------------------- | ----------------- |
| Visitor / new user | One "Full name" field; the value is sent as `fullName`                                                 | "Please enter a full name"          | Unchanged | Over 100 characters or markup: field error, nothing sent; server error toast | n/a               |
| Signed-in user     | Edit Details shows and saves one Full Name; the page shows it                                          | "Please enter a full name"          | Unchanged | Same                                                                         | n/a               |
| Super admin        | Users rows, search, edit drawer and SMS log show `fullName`; the users import template has `full_name` | A user with no name shows the email | Unchanged | Same                                                                         | Unchanged         |

## Source of Truth

The API's `schema.graphql` (`saas-api`, `feature/api-foundation`) owns the field, its limits and the missing-field name `fullName`. The web app validates the same limits before sending.

## Acceptance Criteria

1. THE SYSTEM SHALL select and send `fullName` and no `firstName` or `lastName` in every GraphQL operation, and every operation SHALL validate against the API `schema.graphql`.
2. WHEN a visitor submits sign-up with a valid name THE SYSTEM SHALL send `RegisterUser` with `fullName` and without `firstName` or `lastName`.
3. WHEN a user saves onboarding step 1 THE SYSTEM SHALL send `{ fullName }` and move on as the returned onboarding status says.
4. WHEN the API reports `missingFields: ["fullName"]` THE SYSTEM SHALL tell the user "Add your full name to continue."
5. WHEN a user saves Edit Details THE SYSTEM SHALL send `fullName` and show the new name on the page.
6. WHEN a super admin saves the edit-user drawer THE SYSTEM SHALL send `fullName` for that user.
7. IF the name is empty, longer than 100 characters, or contains markup characters THEN THE SYSTEM SHALL show the field error and send nothing.
8. THE SYSTEM SHALL show a user's `fullName` on the Users page, in the SMS log list and drawer, and in the sidebar, falling back to the email when there is none.
9. THE SYSTEM SHALL offer a users import template with the columns `email, full_name, phone`.
10. `npm run lint`, `npm run typecheck`, `npm run build` and the mocked Playwright suite pass.

## Done When

A new user types one full name at sign-up and again at onboarding, a signed-in user edits it in Settings, an admin edits another user's, and none of those calls selects or sends a first or last name.

## Testing Plan

| Layer             | What                                                                                                                                                                                 | Count   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| E2E (mocked)      | signup, onboarding-steps, settings-account, users, sms-logs-data, upload-map: one name field, `fullName` sent, no `firstName` / `lastName`, 100-character limit, missing-field label | 6 files |
| Contract (opt-in) | `e2e/specs/project/graphql-contract.spec.ts`: every query and mutation validated against `SAAS_API_SCHEMA`                                                                           | 1 file  |

## Rollback Plan

Revert the PR, together with `saas-api` PR #6 (the API no longer has `firstName` / `lastName`, so the old web app cannot run against it).

## Files Reference

| File                                                                                                      | Change                                     |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `app/graphql/fragments.ts`, `app/graphql/mutations/{authMutations,userMutations,managedUserMutations}.ts` | `fullName` only                            |
| `app/shared/lib/schemas/profile.ts`                                                                       | `fullNameSchema`                           |
| `app/shared/session/types.ts`                                                                             | `AuthGraphQLUser`, `displayNameFromUser`   |
| `app/features/{auth,onboarding,settings,users,sms-logs,imports}/**`                                       | one field, one value, new labels, template |
| `e2e/fixtures/*`, `e2e/page-object/*`, `e2e/specs/**`                                                     | follow; new contract spec                  |

## Must Not Change

- Sign-up, onboarding and profile flows otherwise behave as before (same screens, same order, same toasts).
- The phone and photo parts of Edit Details and the edit-user drawer.
- The name rule (letters, spaces, hyphens, apostrophes, periods) apart from the new 100-character limit.

## Out of Scope

- Making the name optional in the sign-up form (BQ1).
- Two-letter initials.
- The API change (`saas-api` PR #6, other repo) and the Module 1 plans in `/home/imran/STA/sina`, which are the owner's.

## Related

- Specs 008 (remove confirm password) and 009 (rename to SaaS Temp), same PR; `saas-api` PR #6; PR 11 review finding F1.

## Reopened Scope

(none)
