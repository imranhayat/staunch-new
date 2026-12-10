# Wave F delivery log (auth, settings, onboarding styling)

Verified with headless Chromium against :5173 (light and dark), `/login`, `/reset-password/success`, `/otp`. `/settings` redirects to login without a session, so settings changes were checked by class only.

## Auth layout (`app/layouts/auth/AuthFrame.tsx`, `AuthHeroPanel.tsx`) - analysis 12, foundation 3

- Done: page background = DS drifting gradient (`canvas-1..4`, same as app shell) instead of flat `bg-canvas`, padding 16; white frame (radius `2xl`, padding 16, gap 16) wrapping pane + hero (one added wrapper div, no selectors affected); pane = hairline `border-subtle`, radius 24, content padding 48 (24 on mobile), card max width 440 (was 491); hero panel = radius 24, `bg-primary-subtle`, 1.2:1 proportion and visually first (`md:order-first`, DOM order unchanged). Header row padding approximates design logo 40 / logout 32 offsets.
- Measured (light): pane radius 24px, border 1px rgb(236,236,240) = border-subtle.
- Skipped: carousel, video, glass cards, entrance stagger (BEHAVIOUR/assets), brand mark swap (MARKUP/ASSET), frame radius 32 (no token: using `rounded-2xl` 24), hero lilac `#C9B6F5` (no token: using `bg-primary-subtle`).

## Auth headings (`shared/layout/AuthScreenHeader.tsx`, `AuthMessagePanel.tsx`)

- h1 now 28/36/600 centred (`text-(length:--display-size-mobile) leading-3xl font-semibold`, existing DS variable, no literal); measured 28px/36px/600. Sub text `fg-tertiary` (rgb 107,107,118), 14px. Centred.
- Icon tile: 44px (`size-11`), radius 14 (`rounded-popup`), `bg-primary-subtle`, icon 22px (`size-5.5`), `fg-accent` stroke, `fill-icon-brand` fill, centred above the heading.

## Captions (fg-muted/fg-secondary -> fg-tertiary): Login "Don't have an account", Signup footer, Google "or", OTP resend line, onboarding progress caption, VerifyCodeDialog resend line, SettingsListItem description.

## OTP error: scoped override in `OtpForm` (font-medium, gap 6, centred) per F6; colour stays `fg-danger` (design `#B4342C` snaps to it). Icon 14px not done (icon class lives in shared `input/constants.ts`).

## Settings (tab layout kept)

- Row padding 24 (`SettingsRow`, `SettingsListItem`), column max width 560 centred, tab panel padding 48/56 from md. Vertical 260px nav (MARKUP) and dirty-tracking Cancel (BEHAVIOUR) not implemented.
