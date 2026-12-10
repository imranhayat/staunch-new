import { Popover as PopoverPrimitive } from 'radix-ui';
import { useEffect, useId, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { ClockIcon } from '@/shared/ui/icons';
import { Input, type InputSize } from '@/shared/ui/input';

import { footerClass, pickerClass, popoverClass, rootClass } from './constants';
import { TimePickerColumns } from './time-picker-columns';
import {
  formatTime,
  getPeriod,
  parseTime,
  parseTyped,
  PERIODS,
  range,
  roundedNow,
  type TimeParts,
  toHour12,
  toHour24,
  toValue,
} from './time-picker-utils';

export type TimePickerProps = {
  'aria-label'?: string;
  className?: string;
  defaultOpen?: boolean;
  defaultValue?: string;
  disabled?: boolean;
  error?: boolean;
  /** 12-hour columns with AM and PM (default), or 24-hour columns. */
  hour12?: boolean;
  id?: string;
  /** Shows the list under the field instead of floating it, for static specimens. */
  inline?: boolean;
  /** Marks an "HH:mm" time as unavailable (for example, outside opening hours). */
  isTimeDisabled?: (time: string) => boolean;
  /** Minute options. Defaults to every `minuteStep` minutes. */
  minutes?: number[];
  /** Minutes between two minute options. */
  minuteStep?: number;
  onOpenChange?: (open: boolean) => void;
  onValueChange?: (value: string) => void;
  open?: boolean;
  placeholder?: string;
  size?: InputSize;
  /** "HH:mm", 24-hour. */
  value?: string;
};

/** A time field with a popover of scrolling columns: hour, minute and, for 12-hour time, AM or PM. */
export function TimePicker({
  'aria-label': ariaLabel,
  className,
  defaultOpen = false,
  defaultValue,
  disabled,
  error,
  hour12 = true,
  id,
  inline = false,
  isTimeDisabled,
  minutes: minutesProp,
  minuteStep = 15,
  onOpenChange,
  onValueChange,
  open: openProp,
  placeholder = 'Pick a time',
  size = 'lg',
  value: valueProp,
}: TimePickerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const pickerId = id ?? generatedId;
  const [openState, setOpenState] = useState(defaultOpen);
  const [valueState, setValueState] = useState(defaultValue);
  const [text, setText] = useState<string | null>(null);
  const open = openProp ?? openState;
  const value = valueProp ?? valueState;
  const committed = parseTime(value);
  const draft: TimeParts = committed ?? { hour: 9, minute: 0 };
  const period = getPeriod(draft.hour);
  const minutes =
    minutesProp ?? range(Math.ceil(60 / minuteStep), 0).map((step) => step * minuteStep);
  const blocked = (hour: number, minute: number) =>
    Boolean(isTimeDisabled?.(toValue({ hour, minute })));
  const hourBlocked = (hour: number) => minutes.every((minute) => blocked(hour, minute));

  function setOpen(next: boolean) {
    setOpenState(next);
    onOpenChange?.(next);
  }

  function commit(parts: TimeParts) {
    setValueState(toValue(parts));
    setText(null);
    onValueChange?.(toValue(parts));
  }

  useEffect(() => {
    if (!open) {
      return;
    }

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;

      if (!rootRef.current?.contains(target) && !popoverRef.current?.contains(target)) {
        setOpenState(false);
        onOpenChange?.(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenState(false);
        onOpenChange?.(false);
      }
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onOpenChange, open]);

  function commitText() {
    const parsed = text == null ? undefined : parseTyped(text);

    if (parsed && !blocked(parsed.hour, parsed.minute)) {
      commit(parsed);
    }
    setText(null);
  }

  const hours = hour12 ? range(12, 1) : range(24);
  const columns = [
    {
      label: 'Hour',
      onSelect: (hour: number | string) =>
        commit({
          ...draft,
          hour: hour12 ? toHour24(Number(hour), period) : Number(hour),
        }),
      options: hours.map((hour) => {
        const hour24 = hour12 ? toHour24(hour, period) : hour;

        return {
          disabled: hourBlocked(hour24),
          label: String(hour).padStart(2, '0'),
          selected: committed != null && (hour12 ? toHour12(draft.hour) : draft.hour) === hour,
          value: hour,
        };
      }),
    },
    {
      label: 'Minute',
      onSelect: (minute: number | string) => commit({ ...draft, minute: Number(minute) }),
      options: minutes.map((minute) => ({
        disabled: blocked(draft.hour, minute),
        label: String(minute).padStart(2, '0'),
        selected: committed != null && draft.minute === minute,
        value: minute,
      })),
    },
    ...(hour12
      ? [
          {
            label: 'AM or PM',
            onSelect: (next: number | string) =>
              commit({ ...draft, hour: toHour24(toHour12(draft.hour), next as 'AM' | 'PM') }),
            options: PERIODS.map((item) => ({
              disabled: range(12).every((hour) => hourBlocked(toHour24(hour || 12, item))),
              label: item,
              selected: committed != null && period === item,
              value: item,
            })),
          },
        ]
      : []),
  ];

  const panel = (
    <div className={pickerClass}>
      <TimePickerColumns columns={columns} />
      <div className={footerClass}>
        <Button
          onClick={() => commit(roundedNow(minuteStep))}
          size="sm"
          type="button"
          variant="ghost"
        >
          Now
        </Button>
        <Button onClick={() => setOpen(false)} size="sm" type="button" variant="primary">
          OK
        </Button>
      </div>
    </div>
  );

  const input = (
    <Input
      aria-expanded={open || inline}
      aria-haspopup="dialog"
      aria-label={ariaLabel}
      autoComplete="off"
      disabled={disabled}
      error={error}
      id={pickerId}
      leftIcon={<ClockIcon />}
      onBlur={commitText}
      onChange={(event) => setText(event.target.value)}
      onClick={() => !open && setOpen(true)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          commitText();
        }
      }}
      placeholder={placeholder}
      role="combobox"
      size={size}
      value={text ?? formatTime(committed, hour12)}
    />
  );

  if (inline) {
    return (
      <div className={cn(rootClass, 'gap-1', className)} data-slot="time-picker" ref={rootRef}>
        {input}
        <div aria-label="Choose time" data-slot="time-picker-popover" role="dialog">
          {panel}
        </div>
      </div>
    );
  }

  return (
    <div className={cn(rootClass, className)} data-slot="time-picker" ref={rootRef}>
      <PopoverPrimitive.Root open={open}>
        <PopoverPrimitive.Anchor asChild>
          <div>{input}</div>
        </PopoverPrimitive.Anchor>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            align="start"
            aria-label="Choose time"
            className={popoverClass}
            data-slot="time-picker-popover"
            onCloseAutoFocus={(event) => event.preventDefault()}
            onEscapeKeyDown={(event) => event.preventDefault()}
            onInteractOutside={(event) => event.preventDefault()}
            onOpenAutoFocus={(event) => event.preventDefault()}
            ref={popoverRef}
            role="dialog"
            sideOffset={4}
          >
            {panel}
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    </div>
  );
}
