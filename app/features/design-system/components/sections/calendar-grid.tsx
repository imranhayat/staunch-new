import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import {
  Calendar,
  CalendarDay,
  type CalendarDayForceState,
  type CalendarMonths,
  type CalendarRangePart,
  type DateRangeValue,
} from '@/shared/ui/calendar';

const TODAY = new Date(2026, 9, 1);
const MONTH = new Date(2026, 9, 1);
const SELECTED = new Date(2026, 9, 14);
const RANGE: DateRangeValue = { from: new Date(2026, 9, 15), to: new Date(2026, 9, 17) };
const NONE: DateRangeValue = {};

type DayState = {
  caption: string;
  date: Date;
  disabled?: boolean;
  force?: CalendarDayForceState;
  outside?: boolean;
  range?: CalendarRangePart;
  selected?: boolean;
  today?: boolean;
};

const DAY_STATES: DayState[] = [
  { caption: 'Default', date: new Date(2026, 9, 8) },
  { caption: 'Hover', date: new Date(2026, 9, 8), force: 'hover' },
  { caption: 'Pressed', date: new Date(2026, 9, 8), force: 'pressed' },
  { caption: 'Focus', date: new Date(2026, 9, 8), force: 'focus' },
  { caption: 'Today', date: new Date(2026, 9, 1), today: true },
  { caption: 'Selected', date: SELECTED, selected: true },
  { caption: 'Selected, hover', date: SELECTED, force: 'hover', selected: true },
  { caption: 'Range start', date: new Date(2026, 9, 15), range: 'start', selected: true },
  { caption: 'Range middle', date: new Date(2026, 9, 16), range: 'mid' },
  { caption: 'Range end', date: new Date(2026, 9, 17), range: 'end', selected: true },
  { caption: 'Outside month', date: new Date(2026, 8, 29), outside: true },
  { caption: 'Disabled', date: new Date(2026, 9, 3), disabled: true },
];

function noop() {}

type GridProps = {
  disabled?: boolean;
  footer?: boolean;
  maxDate?: Date;
  minDate?: Date;
  month?: Date;
  months?: CalendarMonths;
  selected?: DateRangeValue;
};

/** A controlled calendar: the grid renders whatever it is given and every handler is a no-op. */
function StaticCalendar({
  disabled,
  footer,
  maxDate,
  minDate,
  month = MONTH,
  months = 1,
  selected = NONE,
}: GridProps) {
  return (
    <Calendar
      disabled={disabled}
      displayMonth={month}
      focusedDate={selected.from ?? month}
      footer={footer}
      maxDate={maxDate}
      minDate={minDate}
      months={months}
      onClear={noop}
      onDaySelect={noop}
      onKeyDown={noop}
      onNextMonth={noop}
      onNextYear={noop}
      onPrevMonth={noop}
      onPrevYear={noop}
      selected={selected}
      today={TODAY}
    />
  );
}

function DaySpecimen({ state }: { state: DayState }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="font-body text-body-sm text-fg-secondary">{state.caption}</span>
      <table className="table-fixed border-collapse [--_cell:var(--size-control-md)]">
        <tbody>
          <tr>
            <CalendarDay
              date={state.date}
              disabled={state.disabled}
              focused={false}
              forceState={state.force}
              onKeyDown={noop}
              onSelect={noop}
              outside={Boolean(state.outside)}
              range={state.range}
              selected={Boolean(state.selected)}
              today={Boolean(state.today)}
            />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function CalendarGridSection() {
  return (
    <ComponentSection
      description="The month grid on its own: header with year and month steps, weekday row, 40px day cells and an optional Clear and Today footer. It is fully controlled (the date picker drives it), so it also stands alone in a page, a panel or a popover. Today is ringed, the selected day fills with primary and a range draws a band between its ends."
      id="calendar-grid"
      title="Calendar grid"
    >
      <Example
        description="One cell in each state: rest, hover, pressed, focus, today, selected, the three parts of a range, outside the month and disabled."
        title="Day states"
      >
        <DsCase id="Calendar-day-states">
          <div className="flex flex-wrap items-end gap-4">
            {DAY_STATES.map((state) => (
              <DaySpecimen key={state.caption} state={state} />
            ))}
          </div>
        </DsCase>
      </Example>

      <Example
        description="October 2026 starts on a Thursday, so the first row begins with days of September, drawn muted and not selectable."
        title="Month"
      >
        <DsCase id="Calendar-month">
          <StaticCalendar />
        </DsCase>
        <DsCase id="Calendar-month-selected">
          <StaticCalendar selected={{ from: SELECTED }} />
        </DsCase>
        <DsCase id="Calendar-month-footer">
          <StaticCalendar footer selected={{ from: SELECTED }} />
        </DsCase>
      </Example>

      <Example
        description="Start, middle band and end. Days outside minDate and maxDate are disabled."
        title="Range and limits"
      >
        <DsCase id="Calendar-range">
          <StaticCalendar footer selected={RANGE} />
        </DsCase>
        <DsCase id="Calendar-limited">
          <StaticCalendar
            maxDate={new Date(2026, 9, 20)}
            minDate={new Date(2026, 9, 4)}
            selected={{ from: SELECTED }}
          />
        </DsCase>
      </Example>

      <Example
        description="months=2 shows two panes side by side. A day that spills into the neighbouring pane is drawn once."
        title="Two months"
      >
        <DsCase id="Calendar-two-months">
          <StaticCalendar footer months={2} selected={RANGE} />
        </DsCase>
      </Example>

      <Example description="disabled dims the whole grid and its steps." title="Disabled">
        <DsCase id="Calendar-disabled">
          <StaticCalendar disabled selected={{ from: SELECTED }} />
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
