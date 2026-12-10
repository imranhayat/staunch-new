# Tasks: fill in the one-time code

## Flows

### Flow: read and store the code (AC2, AC5, AC6)

- [x] `otpFromMessage`, `setDevOtp` / `getDevOtp` / `useDevOtp`, cleared with the flow keys

### Flow: login, sign-up, forgot password, resend (AC1, AC2, AC3)

- [x] Hooks store the code; `OtpPage` / `OtpForm` fill the field and keep a resent code
- [x] `e2e/specs/auth/dev-otp.spec.ts`

### Flow: email change (AC4)

- [x] `useEmailChange` and `VerifyCodeDialog`; one case in `settings-account.spec.ts`

### Flow: verify

- [x] lint, typecheck, format, auth and settings specs
- [x] live pass against the API with `EXPOSE_OTP=true` (login and forgot password)
