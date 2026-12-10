import { useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import {
  DatePicker,
  DatePickerDay,
  DatePickerInline,
  type DateRangeValue,
} from '@/shared/ui/date-picker';
import { Label } from '@/shared/ui/label';

const WIDTH = 'w-[320px] max-w-full';
const TODAY = new Date(2026, 9, 1);
const MONTH = new Date(2026, 9, 1);
const SELECTED = new Date(2026, 9, 14);
const RANGE = { from: new Date(2026, 9, 15), to: new Date(2026, 9, 17) };
const FUTURE_ONLY = 'Pick a date in the future.';

/** The same custom properties the field sets on hover and focus, forced for a specimen. */
const FORCE_HOVER = '[--bd-hover:var(--border-strong)]';
const FORCE_FOCUS = '[--bd-focus:var(--border-focus)] [--sh-focus:var(--shadow-focus)]';

type DayState = {
  caption: string;
  date: Date;
  force?: 'focus' | 'hover' | 'pressed';
  outside?: boolean;
  disabled?: boolean;
  range?: 'mid';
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
  { caption: 'Range middle', date: new Date(2026, 9, 16), range: 'mid', selected: true },
  { caption: 'Outside month', date: new Date(2026, 8, 29), outside: true },
  { caption: 'Disabled', date: new Date(2026, 9, 3), disabled: true },
];

function noop() {}

function DaySpecimen({ state }: { state: DayState }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="font-body text-body-sm text-fg-secondary">{state.caption}</span>
      <table className="table-fixed border-collapse [--_cell:var(--size-control-md)]">
        <tbody>
          <tr>
            <DatePickerDay
              date={state.date}
              disabled={state.disabled}
              focused={false}
              forceState={state.force}
              onKeyDown={noop}
              onSelect={noop}
              outside={Boolean(state.outside)}
              range={state.range}
              selected={Boolean(state.selected) && !state.range}
              today={Boolean(state.today)}
            />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function DatePickerSection() {
  const [date, setDate] = useState<Date | undefined>();
  const [twoMonth, setTwoMonth] = useState<Date | undefined>();
  const [range, setRange] = useState<DateRangeValue>({});

  return (
    <ComponentSection
      description="A date field with a calendar popover for one date or a range. Dates read 14 Oct 2026. Days are 40px; the selected day fills with primary, a range draws a band between its two ends. The popover floats above the page, so no container clips it."
      id="date-picker"
      title="Date picker"
    >
      <Example title="Field states">
        <DsCase id="DatePicker-field">
          <div className={WIDTH}>
            <DatePicker aria-label="Due date" clearable={false} size="md" />
          </div>
        </DsCase>
        <DsCase id="DatePicker-field-hover">
          <div className={`${WIDTH} ${FORCE_HOVER}`}>
            <DatePicker clearable={false} size="md" />
          </div>
        </DsCase>
        <DsCase id="DatePicker-field-focus">
          <div className={`${WIDTH} ${FORCE_FOCUS}`}>
            <DatePicker clearable={false} size="md" />
          </div>
        </DsCase>
        <DsCase id="DatePicker-field-filled">
          <div className={WIDTH}>
            <DatePicker clearable={false} defaultValue={SELECTED} size="md" />
          </div>
        </DsCase>
        <DsCase id="DatePicker-field-disabled">
          <div className={WIDTH}>
            <DatePicker clearable={false} defaultValue={SELECTED} disabled size="md" />
          </div>
        </DsCase>
        <DsCase id="DatePicker-field-invalid">
          <div className={WIDTH}>
            <DatePicker clearable={false} error helperText={FUTURE_ONLY} size="md" />
          </div>
        </DsCase>
      </Example>

      <Example description="Static specimens of one day cell in each state." title="Day states">
        <DsCase id="DatePicker-day-states">
          <div className="flex flex-wrap items-end gap-4">
            {DAY_STATES.map((state) => (
              <DaySpecimen key={state.caption} state={state} />
            ))}
          </div>
        </DsCase>
      </Example>

      <Example
        description="Today ringed, one day selected, two disabled. The calendar as it looks open, shown in place."
        title="Calendar"
      >
        <DsCase id="DatePicker-open-single">
          <DatePickerInline
            defaultMonth={MONTH}
            defaultValue={SELECTED}
            footer
            maxDate={new Date(2026, 9, 28)}
            minDate={new Date(2026, 9, 4)}
            today={TODAY}
          />
        </DsCase>
        <DsCase id="DatePicker-open-single-nofooter">
          <DatePickerInline defaultMonth={MONTH} defaultValue={SELECTED} today={TODAY} />
        </DsCase>
        <DsCase id="DatePicker-open-limited">
          <DatePickerInline
            defaultMonth={MONTH}
            defaultValue={SELECTED}
            maxDate={new Date(2026, 9, 20)}
            today={TODAY}
          />
        </DsCase>
      </Example>

      <Example
        description="Start, middle band and end, with the footer's Clear and Today."
        title="Date range"
      >
        <DsCase id="DatePicker-open-range">
          <DatePickerInline
            defaultMonth={MONTH}
            defaultValue={RANGE}
            footer
            mode="range"
            today={TODAY}
          />
        </DsCase>
        <DsCase id="DatePicker-range-field">
          <div className={WIDTH}>
            <DatePicker clearable={false} defaultValue={RANGE} mode="range" size="md" />
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="w-full max-w-[400px] flex-col items-stretch overflow-visible"
        description="Open the calendar, pick a day, and the field shows that date."
        title="Single date"
      >
        <div className="flex w-full flex-col gap-2">
          <Label htmlFor="date-picker-single">Date</Label>
          <DatePicker id="date-picker-single" onValueChange={setDate} value={date} />
        </div>
      </Example>

      <Example
        contentClassName="w-full max-w-[400px] flex-col items-stretch overflow-visible"
        description="Two months in the popover. They stack on small screens."
        title="Two months"
      >
        <div className="flex w-full flex-col gap-2">
          <Label htmlFor="date-picker-two-month">Date</Label>
          <DatePicker
            footer
            id="date-picker-two-month"
            months={2}
            onValueChange={setTwoMonth}
            value={twoMonth}
          />
        </div>
      </Example>

      <Example
        contentClassName="w-full max-w-[400px] flex-col items-stretch overflow-visible"
        description="Click a start date, then an end date. Both appear in the field."
        title="Interactive date range"
      >
        <div className="flex w-full flex-col gap-2">
          <Label htmlFor="date-picker-range">Date range</Label>
          <DatePicker
            id="date-picker-range"
            mode="range"
            months={2}
            onValueChange={setRange}
            value={range}
          />
        </div>
      </Example>
    </ComponentSection>
  );
}
