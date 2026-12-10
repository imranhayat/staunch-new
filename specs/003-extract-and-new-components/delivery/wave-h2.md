# Wave H2 delivery log (N4 timeline, N5 sub-nav, N6 password-rules)

Branch `feature/design-file-alignment`, nothing committed. Sections are not registered in `DesignSystemPage.tsx` / `constants.ts` (coordinator).

Method: the `/design-system` page does not list the new sections yet, so a throwaway rolldown bundle (scratchpad `h2/`) mounts the real section components in a bare page that loads `app.css` from the dev server (same approach as wave H1). `cmp.mjs` is `ds-compare.mjs` with that mount; reference = design-file CSS stack plus `cases-df/*.html`. Light and dark, reduced motion, 800x600.

## N4 timeline

- Created `app/shared/ui/timeline/{timeline.tsx,timeline-item.tsx,timeline-bar.tsx,timeline-context.ts,types.ts,constants.ts,utils.ts,index.ts}`. Exports: `Timeline`, `TimelineItem`, `TimelineBar`, constants `TIMELINE_VARIANTS|STATES|TONES|BAR_STATES`, types.
- `Timeline` is an `ol` (`variant` steps | rows); `TimelineItem` is an `li` (`state` done | current | upcoming, `tone` neutral | brand | warning | danger, `title`, `meta`, `actions`, `marker`, `stateLabel`, nested children). `aria-current="step"` on the current item; every title carries a visually hidden state word (Completed, Current, Upcoming) so state is not colour only. `TimelineBar` is the proportional journey bar (`role="img"`, segment label as tooltip).
- Section `sections/timeline.tsx` (`TimelineSection`, id `timeline`), specimens: `Timeline-steps`, `Timeline-steps-nested`, `Timeline-rows`, `Timeline-bar` (+ "Rows with actions", no case id).
- Case `cases-df/Timeline.html` (steps = `pa-tl`, rows = `pl-steps`, bar = `ov-tl`, CSS lifted from the boards; for rows the parent indent is dropped).
- Result (tol 1, rest): `Timeline-steps` light and dark 0 diff, `Timeline-bar` light and dark 0 diff, `Timeline-rows` light 0 diff, dark 32476 px in the brand row only: the tint is `color-mix(bg-primary 6%, surface)`, and `bg-primary` is violet-600 in dark where the design file hardcodes violet-500 (measured 1 to 2 levels per channel: ref rgb(28,25,36) vs web rgb(27,23,36)).
- Deviations/gaps: brand marker icon uses `text-bg-primary` (design `#8B5CF6`); tints use `color-mix(... fg-danger 7% / fg-warning 8% / bg-primary 6% ... bg-surface)` (the `bg-*-faint` tokens are 1 to 2 levels lighter in light). Two private geometry literals mirror `.pl-steps` (1.5px connector, 1.5px dashed idle ring): `before:w-[1.5px]`, `after:border-[1.5px]`. No horizontal 4-node variant (C6 mentions it; no board markup to lift besides the bar).

## N5 sub-nav

- Created `app/shared/ui/sub-nav/{sub-nav.tsx,sub-nav-item.tsx,types.ts,constants.ts,utils.ts,index.ts}`. Exports `SubNav` (`nav`), `SubNavHeading`, `SubNavItem` (`a` by default; `asChild` via Radix Slot + Slottable like `SidebarMenuButton`, so a router `NavLink` works; `current` sets `aria-current="page"`; `icon` prop; `aria-disabled` muted).
- Section `sections/sub-nav.tsx` (`SubNavSection`, id `sub-nav`): `SubNav-default`, `SubNav-plain` (+ Disabled and Router link examples, no case id).
- Case `cases-df/SubNav.html` (`st-nav`). Result light, rest: geometry identical (box, row height, gaps); at tol 12 only the heading text differs (294 px: design `#8A8A94` = `fg-muted`, we use `fg-tertiary` for AA); `SubNav-plain` passes at tol 6. Current-row fill uses `bg-primary-faint` (design `#F3F0FC`), hover `state-ghost-hover` (design rgba .05, token .06), text `fg-default` (design `#17171A`). Hover in the design shows an underline from the global `a:hover` rule (not intended); we do not underline. Dark cannot be compared: the design file's `st-nav` is hardcoded light hex, in dark it stays a white pill on dark.

## N6 password-rules

- Created `app/shared/ui/password-rules/{password-rules.tsx,types.ts,constants.ts,utils.ts,index.ts}` (`PasswordRules`, props `password`, optional `rules` default `PASSWORD_RULES`, optional `announce`). `app/shared/lib/PasswordRequirements.tsx` is now `export { PasswordRules as PasswordRequirements } from '@/shared/ui/password-rules'`; 4 importers (SignupForm, ResetPasswordForm, InviteSetupForm, ChangePasswordDialog) untouched.
- Equivalence: old component (copy from HEAD) vs `PasswordRequirements`, 6 passwords (empty, a, abc, Abcdefgh, Abcdef1!, ABCDEFG!), light and dark: `innerHTML` identical after stripping the added `data-*` attributes, and element screenshots byte-identical.
- The old component had NO `aria-live`. Default stays that way (rule zero). `announce` (optional, off) adds `aria-live="polite"` and a visually hidden "Requirement met / not met" per rule, because the icons are aria-hidden and a live region over text that never changes would say nothing.
- Section `sections/password-rules.tsx` (`PasswordRulesSection`, id `password-rules`): `PasswordRules-empty`, `-partial`, `-met`, `-announce`. No design-file case: the design (12px, minus icon, green `#1F7A52`) is a different look and the brief keeps the current rendering.

## Gates

- `npm run typecheck` clean; eslint and `prettier --check` clean on all changed files; hardcoded grep: only the two 1.5px hits above; no phosphor/lucide; longest file 85 lines; `grep` in `e2e` for the names: none.
- Mounted sections in light and dark: 0 console errors, 10 `DsCase` ids, one `aria-live`, `aria-current` as expected.
