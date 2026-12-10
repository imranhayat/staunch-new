---
spec_issue_number:
spec_issue_url:
status: human-review # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: imran
branch: feature/web-password-and-rename
---

# Remove confirm password from every password form

Companion API change: `saas-api` PR #6 (`feature/api-foundation`) removes `passwordConfirmation` from the mutations and also replaces `firstName` / `lastName` with `fullName`. API PR #6 and this PR must merge and deploy together: each is refused by the other's API or web version on its own. This PR also carries the `fullName` change (spec 010). It is not a row of the Module 1 Frontend Plan's PR table (there, W0 is `chore/web-client-header`); the plan's Change password row still mentions a confirmation and is the owner's to update.

## Clarifications

### Session 2026-11-30

- Q1: Which forms? → A: Sign-up, invitation setup (create password), reset password and Change password in Settings. No form keeps a confirm field.
- Q2: What stays? → A: The one password field with its rules checklist (`PasswordRequirements`) and its show/hide toggle (`PasswordToggle`). The current-password field in Change password is unchanged.

## Blocking Questions

(none)

## Context

Four forms ask the user to type the new password twice and send `passwordConfirmation` to the API. The plan decision is one password per form with the rules checklist and a show/hide toggle, and an API that takes no `passwordConfirmation`. The toggle already lets the user check what they typed.

## Audience & Roles

| Role                          | Where they meet this                       | Can they use it? |
| ----------------------------- | ------------------------------------------ | ---------------- |
| Visitor                       | `/signup`                                  | Yes              |
| Invited user                  | `/setup-account`, `/set-password`          | Yes              |
| Any user resetting a password | reset password screen after the code       | Yes              |
| Signed-in user                | Settings, Security, Change Password dialog | Yes              |

## Current State

Verified 2026-11-30 on `main` (e44fb50): `SignupForm`, `InviteSetupForm`, `ResetPasswordForm` and `ChangePasswordDialog` each render a confirm field with its own toggle and the `confirmPasswordError` validator (`shared/lib/schemas/auth.ts`). `REGISTER_USER`, `RESET_PASSWORD`, `ACCEPT_INVITATION` and `UPDATE_PASSWORD` declare `$passwordConfirmation` and send it. `useChangePassword` sends the new password as its own confirmation.

## Proposed Change

Remove the confirm field, its toggle state, the cross-field revalidation `onFieldChange` on the password field, the `confirmPassword` form value, `confirmPasswordError`, `$passwordConfirmation` and its input key in the four mutations, and the hooks that pass it. Update the e2e page objects (`PasswordFormPage`, `SetupAccountPage`, `ResetPasswordPage`, `SignupPage`, `SettingsPage`) and specs.

### Implementation Details

- Forms: `app/features/auth/{SignupForm,ResetPasswordForm}.tsx`, `app/features/onboarding/InviteSetupForm.tsx`, `app/features/settings/components/ChangePasswordDialog.tsx`.
- Hooks: `useSignupMutation`, `useResetPasswordMutation`, `useAcceptInviteMutation`, `useChangePassword`.
- Operations: `app/graphql/mutations/authMutations.ts`, `userMutations.ts`.
- `FormInput.onFieldChange` stays as a shared prop (now unused by these forms).

## Expected Behaviour per Role

| Role           | Happy path                                                                           | Empty                                        | Loading   | Error                                       | Permission denied |
| -------------- | ------------------------------------------------------------------------------------ | -------------------------------------------- | --------- | ------------------------------------------- | ----------------- |
| All four forms | One password field with checklist and toggle; submit sends no `passwordConfirmation` | Required / rules error on the password field | Unchanged | Unchanged (rules error, server error toast) | n/a               |

## Source of Truth

The API's `schema.graphql` is the contract; API PR #6 removes `passwordConfirmation` there. The web app only stops sending it.

## Acceptance Criteria

1. THE SYSTEM SHALL show no "Confirm password" field on the sign-up, invitation setup, reset password and Change password forms.
2. WHEN a user submits any of those forms with a password that meets the rules THE SYSTEM SHALL send the mutation without `passwordConfirmation`.
3. IF the password does not meet the rules THEN THE SYSTEM SHALL show the rules error and send nothing.
4. THE SYSTEM SHALL keep the rules checklist and the show/hide toggle on the one password field of each form.
5. Specs and page objects no longer fill or assert a confirmation; `npm run lint`, `npm run typecheck` and `npm run build` pass.

## Done When

On sign-up, invitation setup, reset password and Settings Change password the user types one new password, sees the checklist, can reveal it, and submits once.

## Testing Plan

| Layer        | What                                                                                                                                                                                          | Count   |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| E2E (mocked) | Existing signup, setup-account, reset-password, settings-account specs: mismatch cases removed, valid-submit cases assert no `passwordConfirmation` variable, signup asserts no confirm field | 4 files |

## Rollback Plan

Revert the PR. Must be reverted together with API PR #6 (the API now rejects the old argument), and with the `fullName` change in spec 010, which ships in the same PR.

## Files Reference

| File                                                        | Change                              |
| ----------------------------------------------------------- | ----------------------------------- |
| `app/features/auth/SignupForm.tsx`                          | field, toggle, revalidation removed |
| `app/features/auth/ResetPasswordForm.tsx`                   | same                                |
| `app/features/onboarding/InviteSetupForm.tsx`               | same                                |
| `app/features/settings/components/ChangePasswordDialog.tsx` | same                                |
| `app/features/*/hooks/*` (4)                                | stop passing `passwordConfirmation` |
| `app/graphql/mutations/{authMutations,userMutations}.ts`    | variable and input key removed      |
| `app/shared/lib/schemas/auth.ts`                            | `confirmPasswordError` removed      |
| `e2e/page-object/*` (5), `e2e/specs/**` (4)                 | follow                              |

## Must Not Change

- Password rules, the checklist and the show/hide toggle.
- The current-password field and error handling in Change password.
- Login, OTP and every other flow.

## Out of Scope

- The API change (`saas-api` PR #6, other repo).
- Removing the now-unused `onFieldChange` prop from `FormInput`.

## Related

- `saas-api` PR #6; spec 010 (full name), which ships in the same PR.

## Reopened Scope

(none)
