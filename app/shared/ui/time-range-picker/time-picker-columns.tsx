import { useLayoutEffect, useRef } from 'react';

import { cn } from '@/shared/lib/utils';

import { colClass, colsClass, optionClass } from './constants';

export type TimePickerOptionState = 'focus' | 'hover' | 'pressed';

type Option = { disabled?: boolean; label: string; selected: boolean; value: number | string };

function Column({
  label,
  onSelect,
  options,
}: {
  label: string;
  onSelect: (value: number | string) => void;
  options: Option[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const selectedValue = options.find((option) => option.selected)?.value;

  useLayoutEffect(() => {
    ref.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [selectedValue]);

  return (
    <div
      aria-label={label}
      className={colClass}
      data-slot="time-picker-column"
      ref={ref}
      role="listbox"
    >
      {options.map((option) => (
        <button
          aria-selected={option.selected}
          className={optionClass}
          disabled={option.disabled}
          key={option.value}
          onClick={() => onSelect(option.value)}
          role="option"
          type="button"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** One option on its own, with a forced hover, pressed or focus state, for static specimens. */
export function TimePickerOption({
  disabled,
  forceState,
  label,
  selected = false,
}: {
  disabled?: boolean;
  forceState?: TimePickerOptionState;
  label: string;
  selected?: boolean;
}) {
  return (
    <button
      aria-selected={selected}
      className={cn(optionClass, 'min-w-14')}
      data-force={forceState}
      data-slot="time-picker-option"
      disabled={disabled}
      role="option"
      type="button"
    >
      {label}
    </button>
  );
}

export function TimePickerColumns({
  columns,
}: {
  columns: { label: string; onSelect: (value: number | string) => void; options: Option[] }[];
}) {
  return (
    <div className={colsClass}>
      {columns.map((column) => (
        <Column key={column.label} {...column} />
      ))}
    </div>
  );
}
