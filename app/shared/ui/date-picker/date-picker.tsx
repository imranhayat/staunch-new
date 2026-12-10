import { Popover as PopoverPrimitive } from 'radix-ui';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { Calendar } from '@/shared/ui/calendar';
import { CalendarIcon, XIcon } from '@/shared/ui/icons';
import { Input } from '@/shared/ui/input';

import {
  DEFAULT_PLACEHOLDER,
  DEFAULT_RANGE_PLACEHOLDER,
  fieldRootClass,
  popoverClass,
} from './constants';
import type { DatePickerProps } from './types';
import { useDatePicker } from './use-date-picker';

export function DatePicker(props: DatePickerProps) {
  const {
    className,
    clearable = true,
    error,
    footer,
    helperText,
    name,
    placeholder,
    size = 'lg',
    today,
  } = props;
  const {
    calendarId,
    canClear,
    clearValue,
    disabled,
    displayMonth,
    displayValue,
    focusedDate,
    handleInputBlur,
    handleInputChange,
    handleTriggerKeyDown,
    hiddenValue,
    maxDate,
    minDate,
    months,
    onCalendarKeyDown,
    onDaySelect,
    onNextMonth,
    onNextYear,
    onPrevMonth,
    onPrevYear,
    open,
    pickerId,
    popoverRef,
    rootRef,
    selected,
    setOpen,
  } = useDatePicker(props);
  const isRange = props.mode === 'range';

  return (
    <div
      className={cn(fieldRootClass, className)}
      data-disabled={disabled || undefined}
      data-open={open || undefined}
      data-slot="date-picker"
      ref={rootRef}
    >
      <PopoverPrimitive.Root open={open}>
        <PopoverPrimitive.Anchor asChild>
          <div onClick={() => setOpen(true)} role="presentation">
            <Input
              aria-controls={open ? calendarId : undefined}
              aria-expanded={open}
              aria-haspopup="dialog"
              autoComplete="off"
              disabled={disabled}
              error={error}
              helperText={helperText}
              id={pickerId}
              onBlur={handleInputBlur}
              onChange={(event) => handleInputChange(event.target.value)}
              onKeyDown={handleTriggerKeyDown}
              placeholder={
                placeholder ?? (isRange ? DEFAULT_RANGE_PLACEHOLDER : DEFAULT_PLACEHOLDER)
              }
              leftIcon={<CalendarIcon />}
              rightIcon={
                canClear && clearable ? (
                  <Button
                    aria-label="Clear date"
                    onClick={(event) => {
                      event.stopPropagation();
                      clearValue();
                    }}
                    onMouseDown={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                    }}
                    size="icon-sm"
                    variant="ghost"
                  >
                    <XIcon />
                  </Button>
                ) : undefined
              }
              role="combobox"
              size={size}
              value={displayValue}
            />
          </div>
        </PopoverPrimitive.Anchor>
        {name ? <input name={name} type="hidden" value={hiddenValue} /> : null}
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            align="start"
            className={popoverClass}
            data-slot="date-picker-popover"
            id={calendarId}
            onCloseAutoFocus={(event) => event.preventDefault()}
            onEscapeKeyDown={(event) => event.preventDefault()}
            onInteractOutside={(event) => event.preventDefault()}
            onOpenAutoFocus={(event) => event.preventDefault()}
            ref={popoverRef}
            role="dialog"
            sideOffset={4}
          >
            <Calendar
              disabled={disabled}
              displayMonth={displayMonth}
              focusedDate={focusedDate}
              footer={footer}
              maxDate={maxDate}
              minDate={minDate}
              months={months}
              onDaySelect={onDaySelect}
              onClear={clearValue}
              onKeyDown={onCalendarKeyDown}
              onNextMonth={onNextMonth}
              onNextYear={onNextYear}
              onPrevMonth={onPrevMonth}
              onPrevYear={onPrevYear}
              selected={selected}
              today={today}
            />
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    </div>
  );
}
