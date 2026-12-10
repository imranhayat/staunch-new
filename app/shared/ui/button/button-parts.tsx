import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { CheckIcon } from '@/shared/ui/icons';

const glyphClass =
  'inline-flex size-(--_icon) shrink-0 items-center justify-center [&>svg]:size-full';

interface ButtonIconProps {
  children: ReactNode;
  chip?: boolean;
}

/** Leading or trailing icon, sized by the button's `--_icon`. */
export function ButtonIcon({ children, chip = false }: ButtonIconProps) {
  if (chip) {
    return (
      <span
        className="-ms-2 grid size-icon-lg flex-none place-items-center rounded-[calc(var(--radius-md)/2)] bg-bg-primary-chip text-fg-primary [&>svg]:size-icon-sm"
        data-slot="button-chip"
      >
        {children}
      </span>
    );
  }
  return (
    <span className={glyphClass} data-slot="button-icon">
      {children}
    </span>
  );
}

export function ButtonDots() {
  const dotClass = String.raw`size-1.5 rounded-full bg-current motion-reduce:animate-none animate-[\_btnDot_900ms_var(--ease-standard)_infinite]`;
  return (
    <span aria-label="Processing" className="inline-flex gap-1" data-slot="button-dots">
      <i className={dotClass} />
      <i className={cn(dotClass, '[animation-delay:150ms]')} />
      <i className={cn(dotClass, '[animation-delay:300ms]')} />
    </span>
  );
}

const doneClass = String.raw`pointer-events-none absolute -inset-0.5 z-3 flex motion-reduce:animate-none animate-[\_doneUp_500ms_var(--ease-standard)_both] items-center justify-center gap-2 rounded-[inherit] bg-bg-success-subtle text-fg-success data-[out]:animate-[\_doneOut_500ms_var(--ease-standard)_both]`;

export function ButtonDone({ children, out }: { children: ReactNode; out: boolean }) {
  return (
    <span className={doneClass} data-out={out ? '' : undefined} data-slot="button-done">
      <CheckIcon className="size-icon-sm" />
      {children}
    </span>
  );
}
