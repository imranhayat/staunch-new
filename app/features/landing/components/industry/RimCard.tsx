import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

interface RimCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

/** Frosted feature card: 1px grey rim, 4px translucent padding and a clipped inner surface. */
export function RimCard({ children, className, innerClassName }: RimCardProps) {
  return (
    <div
      className={cn(
        'relative isolate flex flex-col rounded-3xl border border-neutral-750 bg-white-a20 p-1 backdrop-blur-xl',
        'transition-colors duration-slow ease-standard hover:border-neutral-550 motion-reduce:transition-none',
        className,
      )}
    >
      <div className={cn('relative flex-1 overflow-hidden rounded-2xl', innerClassName)}>
        {children}
      </div>
    </div>
  );
}
