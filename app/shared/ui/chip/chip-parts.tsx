import type { MouseEvent, ReactNode } from 'react';

import { CheckIcon } from '@/shared/ui/icons';

import { checkClass, removeClass } from './constants';
import type { ChipVariant } from './types';

export function ChipCheck({ variant }: { variant: ChipVariant }) {
  return (
    <CheckIcon
      className={checkClass}
      data-slot="chip-check"
      {...(variant === 'choice' ? {} : { strokeWidth: 2.5 })}
    />
  );
}

export function ChipRemove({
  children,
  disabled,
  label,
  onRemove,
}: {
  children: ReactNode;
  disabled?: boolean;
  label: string;
  onRemove: (event: MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      aria-label={label}
      className={removeClass}
      data-slot="chip-remove"
      disabled={disabled}
      onClick={(event) => {
        event.stopPropagation();
        onRemove(event);
      }}
      type="button"
    >
      {children}
    </button>
  );
}
