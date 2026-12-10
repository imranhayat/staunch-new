# Tasks: Replace first and last name with one full name

## Setup

- [x] Search `first_?name|last_?name|first name|last name|givenName|familyName` across `app e2e specs` (AC1)
- [x] Read the API contract: `git show feature/api-foundation:schema.graphql` (`fullName` on `User`, `RegisterAttributesInput`, `UserAttributesInput`)

## Flows

### Flow: GraphQL operations (AC1)

- [x] `userSummaryFields`, `userSignInFields`, `smsLogUserFields` select `fullName` only
- [x] `RegisterUser`, `UpdateUser`, `UpdateManagedUser` take `$fullName`
- [x] `e2e/specs/project/graphql-contract.spec.ts` validates every exported operation against `SAAS_API_SCHEMA`

### Flow: Sign-up (AC2, AC7)

- [x] `SignupForm`, `useSignupMutation`, `fullNameSchema`
- [x] `e2e/specs/auth/signup.spec.ts`, `SignupPage`

### Flow: Onboarding step 1 (AC3, AC4, AC7)

- [x] `OnboardingProfileStep`, `useSaveOnboardingStep`, `OnboardingProgress` label for `fullName`
- [x] `e2e/specs/onboarding/onboarding-steps.spec.ts`, `OnboardingPage`, `e2e/fixtures/onboarding.ts`

### Flow: Edit details (AC5, AC7)

- [x] `EditDetailsDialog`, `AccountTab`, `mapUserToProfile`, `useProfileMutations`
- [x] `e2e/specs/settings/settings-account.spec.ts`, `settings.authed.spec.ts`, `SettingsPage`

### Flow: Admin edit user, Users page, SMS logs (AC6, AC8)

- [x] `UserFormFields`, `useUserActions`, `toFormValues`, `smsLogUserLabel`, `SmsLogDetailDrawer`
- [x] `e2e/specs/admin/users.spec.ts`, `sms-logs-data.spec.ts`, `UsersPage`

### Flow: Users import template (AC9)

- [x] `kinds.ts` template `email, full_name, phone`; `e2e/fixtures/imports.ts`, `upload-map.spec.ts`

## Other Tests

- [x] Old name scan over `app e2e` shows only the `not.toHaveProperty` assertions (AC1)

## Deep Regression Pass (before shipping)

- [x] Mocked Playwright suite (`VITE_APP_API_URL=http://api.example.test`, `chromium` project); result in the PR body and plan.md Delivery Log
- [ ] `*.authed.spec.ts` against a saved real session: not run (needs a real session)

## Docs / Cleanup

- [x] `npm run lint`, `npm run typecheck`, `npm run build`, `npx prettier --check app e2e specs`
