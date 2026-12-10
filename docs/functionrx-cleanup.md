# FunctionRx leftovers: what can be removed

This codebase borrowed code from FunctionRx (clinic, pharmacy, provider, patient, Stripe billing). The saas-api backend has none of these concepts. This file lists what can go, so we can decide before deleting anything.

Status: all app code, e2e, demo copy, docs and rules cleanup is done. What is left is listed under "Still open" below. Paths are relative to the repo root.

## Done

- Section 1: onboarding clinic/billing screens, their routes, `authUser.ts`, pharmacy pricing schemas, `UserStatus`, clinic/subscription GraphQL files, the credits banner, and the matching e2e specs and fixtures.
- Section 2 (code): `nextStep.ts`, `auth.ts`, `flowStorage.ts` and `auth/model/types.ts` no longer carry clinic, billing or legacy-role code. `AppRole` is `'admin' | 'user'`. Unused profile schemas and unused sidebar icons are gone. `OnboardingLogoutButton` only shows on `/onboarding/*`. The `import '@/features/onboarding'` side effect in `ClientStateHydration.tsx` is removed.
- Roles: saas-api only has `user` and `super_admin` (`User.role` enum), so `team_member` is removed from `Role`, `UserRole`, `toAppRole`, the dashboard view check and the e2e fixtures and specs. `AdminLayout` is deleted; `/crud` now sits under `SuperAdminLayout` with the other admin pages.
- Section 2 (e2e): `legacyRoles.ts` is deleted, `MockRole` is `super_admin | user`, and the legacy-role cases are removed or rewritten. `e2e/README.md` no longer mentions clinics or deleted page objects.
- Section 3: the resources feature (pages, route, GraphQL, fragment, specs, page object) is deleted. saas-api has no `allResources` query.
- Demo copy: the `/crud` seeds, table, stepper and accordion demos use neutral SaaS wording. The `patients` sidebar icon is renamed `users`.
- Sidebar "Contact Support" button is removed from `AppSidebar.tsx`.
- Docs and rules: `.claude/rules`, `.cursor/rules` and `TanStackTable-README.md` carry no order, pharmacy or provider examples.
- Behavior change: a `team_member` is no longer sent to the deleted `/profile-setup`. The role no longer exists.
- e2e fixes found while verifying: empty-state text with a search term, the cleared-search URL check, CRUD pagination and row-menu timing, and the removed Resources/CRUD nav links.

## Still open

- e2e flake: `e2e/specs/admin/role-gating.authed.spec.ts` "logs out and blocks the dashboard afterwards" revokes the shared saved session, so specs that run after it bounce to `/login`. `users.spec.ts:337` (two toasts match one locator) and `impersonation.spec.ts:65` are intermittent. To be decided later.

## What the backend actually supports (keep)

- Auth: register, login, OTP, Google sign-in, forgot/reset password, accept/validate invitation, email change, logout, impersonate
- Users: fetch/update user, update password, remove image, onboarding `step1` / `step2`
- Feature flags, users (invite, resend, archive, revoke, update), email logs, SMS logs
- Real roles: `super_admin`, `user`

## Keep

- Auth (login, OTP, signup, Google, forgot/reset, impersonation, `session.ts`, `authStore.ts`)
- `OnboardingProfileStep`, `OnboardingPhoneStep`, `OnboardingProgress`, `useSaveOnboardingStep`
- `SetupAccountPage`, `InviteSetupForm`, `useAcceptInviteMutation`, `OnboardingLogoutButton`
- Features: users, email-logs, sms-logs (`providerSid` is a Twilio SID, not the provider role), feature-flags, settings, dashboard
- `SuperAdminLayout`
- GraphQL: auth, managed user, email/SMS log, feature-flag, user operations, and their fragments

After each change run `npm run typecheck` and `npm run lint`. Playwright only runs with the user's approval.
