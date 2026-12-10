import type { ComponentProps } from 'react';

import { cn } from '@/shared/lib/utils';

function Kbd({ className, ...props }: ComponentProps<'kbd'>) {
  return (
    <kbd
      className={cn(
        'pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-xs border border-subtle bg-bg-muted px-1 font-sans text-label-sm font-medium text-fg-secondary select-none',
        'in-data-[slot=tooltip-content]:bg-fg-inverse/15 in-data-[slot=tooltip-content]:text-fg-inverse',
        "[&_svg:not([class*='size-'])]:size-icon-xs",
        className,
      )}
      data-slot="kbd"
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: ComponentProps<'div'>) {
  return (
    <kbd
      className={cn('inline-flex items-center gap-1', className)}
      data-slot="kbd-group"
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
