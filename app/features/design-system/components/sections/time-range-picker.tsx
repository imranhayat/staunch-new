import { useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { DatePicker } from '@/shared/ui/date-picker';
import { CircleAlertIcon } from '@/shared/ui/icons';
import { Label } from '@/shared/ui/label';
import {
  type DayAvailability,
  TimePicker,
  TimePickerOption,
  TimeRangePicker,
} from '@/shared/ui/time-range-picker';

const INITIAL: DayAvailability[] = [
  { day: 'mon', enabled: true, ranges: [{ start: '09:00', end: '17:00' }] },
  { day: 'tue', enabled: true, ranges: [{ start: '09:00', end: '17:00' }] },
  { day: 'wed', enabled: false, ranges: [{ start: '09:00', end: '17:00' }] },
];

const WIDTH = 'w-[320px] max-w-full';
const FORCE_HOVER = '[--bd-hover:var(--border-strong)]';
const FORCE_FOCUS = '[--bd-focus:var(--border-focus)] [--sh-focus:var(--shadow-focus)]';

const OPTION_STATES = [
  { caption: 'Default', label: '09' },
  { caption: 'Hover', forceState: 'hover', label: '09' },
  { caption: 'Pressed', forceState: 'pressed', label: '09' },
  { caption: 'Focus', forceState: 'focus', label: '09' },
  { caption: 'Selected', label: '09', selected: true },
  { caption: 'Disabled', disabled: true, label: '09' },
] as const;

export function TimeRangePickerSection() {
  const [value, setValue] = useState(INITIAL);

  return (
    <ComponentSection
      description="A time field with a popover of scrolling columns: hour, minute and, for 12-hour time, AM or PM. The weekly availability editor below builds its ranges from the same field."
      id="time-range-picker"
      title="Time picker and range"
    >
      <Example title="Field states">
        <DsCase id="TimePicker-field">
          <div className={WIDTH}>
            <TimePicker aria-label="Start time" size="md" />
          </div>
        </DsCase>
        <DsCase id="TimePicker-field-hover">
          <div className={`${WIDTH} ${FORCE_HOVER}`}>
            <TimePicker aria-label="Start time" size="md" />
          </div>
        </DsCase>
        <DsCase id="TimePicker-field-focus">
          <div className={`${WIDTH} ${FORCE_FOCUS}`}>
            <TimePicker aria-label="Start time" size="md" />
          </div>
        </DsCase>
        <DsCase id="TimePicker-field-filled">
          <div className={WIDTH}>
            <TimePicker aria-label="Start time" defaultValue="09:30" size="md" />
          </div>
        </DsCase>
        <DsCase id="TimePicker-field-disabled">
          <div className={WIDTH}>
            <TimePicker aria-label="Start time" defaultValue="09:30" disabled size="md" />
          </div>
        </DsCase>
        <DsCase id="TimePicker-field-invalid">
          <div className={`${WIDTH} flex flex-col gap-1`}>
            <TimePicker aria-label="Start time" defaultValue="22:00" error size="md" />
            <span className="flex items-center gap-1 font-body text-body-sm text-fg-danger">
              <CircleAlertIcon className="size-icon-sm" />
              Pick a time before closing.
            </span>
          </div>
        </DsCase>
      </Example>

      <Example
        description="Hour, minute and AM or PM columns over a Now and OK footer. Click a field below to float the same list."
        title="12 hour"
      >
        <DsCase id="TimePicker-open-12h">
          <div className={WIDTH}>
            <TimePicker
              aria-label="Start time"
              defaultValue="03:30"
              inline
              isTimeDisabled={(time) => time.endsWith(':15')}
              size="md"
            />
          </div>
        </DsCase>
      </Example>

      <Example description="No period column." title="24 hour">
        <DsCase id="TimePicker-open-24h">
          <div className={WIDTH}>
            <TimePicker
              aria-label="Start time"
              defaultValue="14:15"
              hour12={false}
              inline
              size="md"
            />
          </div>
        </DsCase>
      </Example>

      <Example title="Option states">
        <DsCase id="TimePicker-option-states">
          <div className="flex flex-wrap items-end gap-4" role="listbox" aria-label="Option states">
            {OPTION_STATES.map(({ caption, ...state }) => (
              <div className="flex flex-col items-center gap-2" key={caption}>
                <span className="font-body text-body-sm text-fg-secondary">{caption}</span>
                <TimePickerOption {...state} />
              </div>
            ))}
          </div>
        </DsCase>
      </Example>

      <Example
        description="Date and time are two fields side by side; there is no combined component."
        title="With a date"
      >
        <DsCase id="TimePicker-with-date">
          <div className="grid w-[560px] max-w-full grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="ds-with-date">Date</Label>
              <DatePicker
                clearable={false}
                defaultValue={new Date(2026, 9, 14)}
                id="ds-with-date"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="ds-with-time">Time</Label>
              <TimePicker defaultValue="09:30" id="ds-with-time" />
            </div>
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="w-full max-w-[400px] flex-col items-stretch overflow-visible"
        description="Click to open the floating list."
        title="Floating list"
      >
        <TimePicker aria-label="Meeting time" />
      </Example>

      <Example contentClassName="block w-full max-w-[560px]" title="Week days">
        <TimeRangePicker onChange={setValue} value={value} />
      </Example>
    </ComponentSection>
  );
}
