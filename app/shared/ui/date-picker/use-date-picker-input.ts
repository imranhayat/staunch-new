import type {
  FocusEvent as ReactFocusEvent,
  KeyboardEvent as ReactKeyboardEvent,
  RefObject,
} from 'react';

import { isTypedDateComplete, maskTypedDigits, parseTypedValue } from './parse-typed';

type DatePickerInputOptions = {
  applyTypedValue: (text: string, close: boolean) => Date | undefined;
  disabled?: boolean;
  displayValue: string;
  draft: string | null;
  focusCalendarDay: (preferred?: Date) => void;
  isRange: boolean;
  onOpenChange?: (open: boolean) => void;
  open: boolean;
  popoverRef: RefObject<HTMLDivElement | null>;
  rootRef: RefObject<HTMLDivElement | null>;
  setDraft: (draft: string | null) => void;
  setOpen: (open: boolean) => void;
};

/** Keyboard, blur and typing handlers of the date input. */
export function useDatePickerInput({
  applyTypedValue,
  disabled,
  displayValue,
  draft,
  focusCalendarDay,
  isRange,
  onOpenChange,
  open,
  popoverRef,
  rootRef,
  setDraft,
  setOpen,
}: DatePickerInputOptions) {
  function handleTriggerKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (disabled) {
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusCalendarDay(draft === null ? undefined : applyTypedValue(draft, false));
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();

      if (draft !== null) {
        applyTypedValue(draft, true);
        return;
      }

      focusCalendarDay();
      return;
    }

    if (event.key === 'Escape' && (open || draft !== null)) {
      event.preventDefault();

      if (draft !== null) {
        applyTypedValue(draft, false);
      }

      setOpen(false);
    }
  }

  function handleInputBlur(event: ReactFocusEvent<HTMLInputElement>) {
    const next = event.relatedTarget;
    const stayedInside =
      next instanceof Node &&
      Boolean(rootRef.current?.contains(next) || popoverRef.current?.contains(next));
    const movedToDay =
      next instanceof Element && Boolean(next.closest('[data-slot="date-picker-day"]'));

    if (!movedToDay && draft !== null) {
      applyTypedValue(draft, false);
    } else if (movedToDay) {
      setDraft(null);
    }

    if (!stayedInside && !open) {
      onOpenChange?.(false);
    }
  }

  function handleInputChange(value: string) {
    if (/[A-Za-z]/.test(value)) {
      setDraft(value);
      return;
    }

    let digits = value.replace(/\D/g, '');

    // Backspacing over an auto-inserted separator should remove the digit before it.
    if (value.length < displayValue.length && digits === displayValue.replace(/\D/g, '')) {
      digits = digits.slice(0, -1);
    }

    const masked = maskTypedDigits(digits, isRange);

    setDraft(masked);

    if (isTypedDateComplete(digits, isRange) && parseTypedValue(masked, isRange)) {
      applyTypedValue(masked, true);
    }
  }

  return { handleInputBlur, handleInputChange, handleTriggerKeyDown };
}
