import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

interface DiagramNodeProps {
  children?: ReactNode;
  className?: string;
  icon: ReactNode;
  label: string;
  variant?: 'chip' | 'rail' | 'tile';
}

/** Glass tile for the diagram cards. Lifts and brightens on hover, rings on keyboard focus. */
export function DiagramNode({ className, icon, label, variant = 'tile' }: DiagramNodeProps) {
  return (
    <div
      className={cn(
        'group/node flex items-center justify-center gap-2 border border-white-a14 bg-black-a20 px-6 py-4 text-body-base text-fg-inverse backdrop-blur-md transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out outline-none hover:border-white-a40 hover:bg-black-a34 focus-visible:border-white-a40 focus-visible:shadow-focus motion-safe:hover:-translate-y-0.5',
        variant === 'tile' && 'flex-col rounded-2xl shadow-lift hover:shadow-lift-hover',
        variant === 'chip' && 'rounded-full shadow-halo',
        variant === 'rail' &&
          'flex-col-reverse rounded-full px-4 py-6 shadow-halo motion-safe:hover:-translate-y-0.5',
        className,
      )}
    >
      <span aria-hidden className="flex size-7 items-center justify-center text-3xl">
        {icon}
      </span>
      <span
        className={cn(
          'whitespace-nowrap',
          variant === 'rail' && '[writing-mode:vertical-rl] rotate-180',
        )}
      >
        {label}
      </span>
    </div>
  );
}
