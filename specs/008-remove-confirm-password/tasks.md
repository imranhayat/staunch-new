# Tasks: Remove confirm password from every password form

## Setup

- [x] Search `confirmPassword|passwordConfirmation|Confirm password` across `app e2e specs` (AC1)

## Flows

### Flow: Sign-up (AC1, AC2, AC3)

- [x] Remove the confirm field, toggle and revalidation from `SignupForm`; `useSignupMutation` stops sending it; `REGISTER_USER` drops the variable
- [x] `e2e/specs/auth/signup.spec.ts`: no confirm field, mismatch case removed, no `passwordConfirmation` sent

### Flow: Invitation setup (AC1, AC2)

- [x] `InviteSetupForm`, `useAcceptInviteMutation`, `ACCEPT_INVITATION`
- [x] `e2e/specs/auth/setup-account.spec.ts`

### Flow: Reset password (AC1, AC2, AC3)

- [x] `ResetPasswordForm`, `useResetPasswordMutation`, `RESET_PASSWORD`
- [x] `e2e/specs/auth/reset-password.spec.ts`: mismatch case removed

### Flow: Change password (AC1, AC2, AC3)

- [x] `ChangePasswordDialog`, `useChangePassword`, `UPDATE_PASSWORD`
- [x] `e2e/specs/settings/settings-account.spec.ts`, `SettingsPage.submitPassword`

## Other Tests

- [x] `confirmPasswordError` removed from `shared/lib/schemas/auth.ts`; page objects follow (AC5)

## Deep Regression Pass (before shipping)

- ~~[ ] Playwright run~~ — not run by the agent (no-dev-server rule); human to run `npm run e2e`

## Docs / Cleanup

- [x] `npm run lint`, `npm run typecheck`, `npm run build`
