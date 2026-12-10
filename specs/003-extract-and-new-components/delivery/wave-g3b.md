> **Withdrawn 2026-11-27:** N9 `date-nav/` and `schedule-grid/` were removed on the owner's instruction (spec 003 Q5). Only E10 (`calendar/`, `event-chip/`) remains.

# Wave G3b: E10 calendar + event-chip, N9 date-nav + schedule-grid

Agent G3b. Nothing committed. Sections are NOT registered (coordinator): they were mounted temporarily in
`DesignSystemPage.tsx` for the harness runs and removed again (`grep g3b` returns nothing).

## E10 calendar/ (extracted from date-picker)

Files created `app/shared/ui/calendar/`: `calendar.tsx` (Calendar, was DatePickerCalendar), `calendar-month.tsx`
(CalendarMonth), `calendar-day.tsx` (CalendarDay), `types.ts`, `constants.ts`, `utils.ts` (pure date-grid helpers
moved from date-picker), `index.ts`.
Changed in `date-picker/`: `constants.ts` (calendar classes moved out; keeps ARROW_DAY_STEP, field/popover classes,
placeholders), `utils.ts` (re-exports the moved helpers, keeps display/format/range helpers), `types.ts`
(`DateRangeValue` re-exported from calendar), `date-picker.tsx` and `inline.tsx` (use `Calendar`), `index.ts`
(`DatePickerDay` is `CalendarDay` re-exported). Deleted (moved): `date-picker-calendar.tsx`, `date-picker-day.tsx`,
`date-picker-month.tsx` (no deep importers: grep over app and e2e).
`DatePickerInline` stays in `date-picker/` because it is driven by `useDatePicker` (moving it would make
calendar import date-picker: a cycle). `data-slot` values changed `date-picker-calendar|month|header|grid|day|footer`
to `calendar|calendar-month|calendar-header|calendar-grid|calendar-day|calendar-footer` (nothing reads them: grep).
Section: `sections/calendar-grid.tsx`, `CalendarGridSection`, id `calendar-grid`. Specimens (DsCase): Calendar-day-states,
Calendar-month, Calendar-month-selected, Calendar-month-footer, Calendar-range, Calendar-limited, Calendar-two-months,
Calendar-disabled (8).
Verification: Playwright 1440x1000, reduced motion, `#date-picker` section element screenshot before vs after:
light and dark byte-identical (0 diff; the before shot was byte-stable across two runs). `Calendar-month-selected` vs
`DatePicker-open-single-nofooter` and `Calendar-range` vs `DatePicker-open-range`: identical, light and dark.

## E10 event-chip/ (from features/calendar/components/EventChip.tsx)

Files `app/shared/ui/event-chip/`: `event-chip.tsx`, `types.ts`, `constants.ts`, `utils.ts`, `index.ts`.
Feature `EventChip.tsx` is now a thin adapter (computes `describeRecurrence`, passes the old Phosphor
`ArrowsClockwise` bold via the new optional `repeatIcon` prop so the render is unchanged); `CalendarView.tsx` untouched.
Shared default icon is DS `RepeatIcon`. Class strings from the host calendar replace the defaults (not merged).
Section `sections/event-chip.tsx`, `EventChipSection`, id `event-chip`. Specimens: EventChip-default, -no-time,
-repeating, -repeating-long (4).
Verification: `/design-system#calendar` demo, chip "Team standup": svg rect, margins, vertical-align, colour, attrs
identical before vs after (all 4 events, light and dark); chip element screenshot byte-identical light and dark.

## N9 date-nav/

Files `app/shared/ui/date-nav/`: `date-nav.tsx`, `types.ts`, `constants.ts`, `utils.ts`, `index.ts`. Composes Button
(secondary sm/md, ghost icon-sm/icon-md).
Cases `cases/DateNav.html` (4: sm-week, md-week, sm-day, md-month). Section `sections/date-nav.tsx`, `DateNavSection`, id `date-nav`.
ds-compare: layout, label and gaps match (md rest passes in light and dark). Remaining failures (60 of 80 checks) are ALL
the shared Button, not DateNav: sm radius 12 vs DS 8, press transform scale(0.96/0.97) vs none, ghost hover/pressed
background-image layering. `ds-compare Button --case Button-secondary-sm` fails the same way, so Button has drifted from
DS 0.33 (spec 002 design-file alignment). Not fixed here (Button is not mine).

## N9 schedule-grid/

Files `app/shared/ui/schedule-grid/`: `schedule-grid.tsx`, `schedule-grid-head.tsx` (Head, Corner, Day),
`schedule-grid-row.tsx` (Row, Foot, Total, Person, Cell), `schedule-grid-shift.tsx` (Shift, Add), `types.ts`,
`constants.ts`, `utils.ts`, `index.ts`. Root uses `scrollbarClass`.
Cases `cases/ScheduleGrid.html` (2: ScheduleGrid-week, ScheduleGrid-shift-tones). Section `sections/schedule-grid.tsx`,
`ScheduleGridSection`, id `schedule-grid`; specimens ScheduleGrid-week, -shift-tones, -person-avatar (web-only, no case:
see below).
ds-compare (viewport 1440x1024, all states): 100 checks, 100 pass, 0 failing, light and dark, against a scratch copy of the
DS whose bundle.css has `ds-design-file.css` appended (scratchpad `g3b/ds`). Reason: the web tokens intentionally
differ from DS 0.33 (spec 002: `--fg-secondary` #55555e vs the DS grey, `--state-ghost-hover`, ...), so a pure DS
reference can never reach 0 on any text in `fg-secondary`. Against the unmodified DS the grid fails only on those token
values and on the Avatar (see below).
Cases have no avatar in the person cell: Avatar differs from DS 0.33 (brand tone is purple in web, same as neutral in
DS; initials weight 600 vs 500), so the avatar cell is a web-only specimen.
Not covered by the harness: sticky header/first column while scrolling, max-height scroll, overflow scrollbar (web uses
the branded 4px scrollbar), grid keyboard scroll.

## Gates

`npm run typecheck` clean; eslint and `prettier --check` clean on all changed files; hardcoded grep: no hits (the
regex does not match `[--_col:128px] [--_label-w:220px]` in schedule-grid/constants.ts, DS private geometry
(bundle.css L2440-2441), and `align-[-1px]` in event-chip/constants.ts, optical alignment that must stay 1px to keep
the pixels); no phosphor/lucide in shared/ui; max file 173 lines; e2e has no reference to these names.

## Gaps and decisions

- Nav: `calendar` id is already the FullCalendar demo section (routes/design-system.tsx), not the date picker. New id
  `calendar-grid`.
- Button and Avatar drift from DS 0.33 (above).
- Phosphor stays in the feature adapter (`EventChip.tsx`) to keep the glyph identical; migrate to RepeatIcon when the
  owner accepts a glyph change.
- No missing tokens or icons.
