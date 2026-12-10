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
        'group/node flex items-center justify-center gap-2 border border-site-diagram-node-stroke bg-site-diagram-node px-6 py-4 text-site-label-sm text-fg-inverse backdrop-blur-site-glass-card transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out outline-none hover:border-site-diagram-node-stroke-hover hover:bg-site-diagram-node-hover focus-visible:border-site-diagram-node-stroke-hover focus-visible:shadow-site-focus-ring motion-safe:hover:-translate-y-0.5',
        variant === 'tile' &&
          'flex-col rounded-site-glass-inner shadow-site-node hover:shadow-site-node-hover',
        variant === 'chip' && 'rounded-full shadow-site-chip',
        variant === 'rail' &&
          'flex-col-reverse rounded-full px-4 py-6 shadow-site-chip motion-safe:hover:-translate-y-0.5',
        className,
      )}
    >
      <span aria-hidden className="flex size-7 items-center justify-center text-[28px]">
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
