---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: imran
branch: feature/dev-otp-prefill
---

# Fill in the one-time code on development and staging

Companion API spec: `saas-api/specs/002-dev-otp-in-message/` (the message format lives there).

## Clarifications

### Session 2026-11-28

- Q1: How does the web app get the code? → A: From the end of the `message` of the mutation that sent it. On development and staging the API appends a space and the 6-digit code (`We sent a verification code to your email. 482915`); on production the message is unchanged. No new field and no web env flag: the API is the only switch.
- Q2: When is it read as a code? → A: Only when the last 6 characters of the message are digits (`/(?<!\d)\d{6}$/`). A message that merely contains digits elsewhere is not a code.
- Q3: Which flows? → A: Login, sign-up, forgot password, resend on the OTP screen, email change request and email change resend. After the field is filled the user only presses Verify.

## Blocking Questions

(none)

## Context

Testers on development and staging had to open the inbox to finish every sign-in, sign-up, password reset and email change. The API now ends those messages with the code; this feature reads it and fills the code field.

## Audience & Roles

Anyone on a development or staging app. On production nothing changes (no code in the message, so the field starts empty).

## Current State

The OTP screen (`OtpPage` / `OtpForm`) and the email-change dialog (`VerifyCodeDialog`) start with an empty code field. The login, sign-up, forgot-password, resend and email-change hooks use the mutations' `message` only for a toast.

## Proposed Change

- `otpFromMessage(message)` (`shared/session/devOtp.ts`) returns the 6-digit code at the end of a message, or null.
- The code is kept in `flowStorage` (`sessionStorage`, same 15-minute expiry as the login email) under `dev_otp`; `setDevOtp` also fires an event so `useDevOtp()` (`useSyncExternalStore`) refills an open screen. It is cleared with the other flow keys.
- The six hooks call `setDevOtp(otpFromMessage(message))` before showing the code screen: `useLoginMutation`, `useSignupMutation`, `useForgotPasswordMutation`, `useOtpMutation.resend`, and `useEmailChange` (request, resend; cleared on confirm).
- `OtpForm` (`prefillOtp`) and `VerifyCodeDialog` fill the slots with the code, keep it when a resend brings a new one, and show "Code filled in automatically (development and staging)." while the field still holds it.

## Expected Behaviour per Role

| State                                                          | Behaviour                                                                      |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Message ends with 6 digits                                     | Field filled, hint shown, one click on Verify finishes the flow                |
| Message has no trailing 6 digits (production, or no code sent) | Field empty, no hint                                                           |
| User edits the field                                           | The hint goes away; nothing refills until a new code arrives                   |
| Resend                                                         | The new code replaces the old one (production: the field is cleared as before) |

## Source of Truth

The API's message. The web app stores the code only to carry it to the next screen, for at most 15 minutes, in `sessionStorage`, and removes it when the flow ends.

## Acceptance Criteria

1. WHEN the login, sign-up or forgot-password mutation answers with a message ending in 6 digits THE SYSTEM SHALL show the OTP screen with those digits in the code field, and WHEN the user presses Verify THE SYSTEM SHALL send that code.
2. IF the message does not end with exactly 6 digits THEN THE SYSTEM SHALL leave the field empty and show no hint.
3. WHEN a resend answers with a message ending in a code THE SYSTEM SHALL replace the field's value with the new code.
4. WHEN requesting or resending an email change answers with such a message THE SYSTEM SHALL fill the verification dialog the same way.
5. WHEN the flow ends (signed in, code confirmed, flow keys cleared) THE SYSTEM SHALL NOT keep the code in storage.
6. THE SYSTEM SHALL NOT read any env flag to decide this; the message is the only input.
7. Tests written and passing; `npm run lint`, `npm run typecheck` and `npm run format` clean.

## Done When

On a development app with `EXPOSE_OTP=true` on the API, logging in, resetting a password, signing up, resending, and changing an email each reach a code screen with the code already in place, and Verify completes the flow.

## Testing Plan

Mocked Playwright: `e2e/specs/auth/dev-otp.spec.ts` (login fill and verify; no code; digits elsewhere in the message; resend replaces the code; forgot password; storage cleared after sign-in) and one case in `e2e/specs/settings/settings-account.spec.ts` (email change dialog). A live pass against the real API with the switch on.

## Rollback Plan

Revert the PR; the field starts empty again. Unsetting `EXPOSE_OTP` on the API has the same effect with no deploy.

## Files Reference

`app/shared/session/{devOtp,useDevOtp,flowStorage}.ts`, `app/features/auth/{OtpForm,OtpPage}.tsx`, `app/features/auth/hooks/{useLoginMutation,useSignupMutation,useForgotPasswordMutation,useOtpMutation}.ts`, `app/features/settings/{hooks/useEmailChange.ts,components/VerifyCodeDialog.tsx}`, e2e page objects and specs.

## Must Not Change

Validation of the code field, the resend cooldown, what is sent to `validateOtp` / `confirmEmailChange`, and the production behaviour.

## Out of Scope

A separate GraphQL field; auto-submitting the form; production use.

## Related

API spec `saas-api/specs/002-dev-otp-in-message/`.

## Reopened Scope
