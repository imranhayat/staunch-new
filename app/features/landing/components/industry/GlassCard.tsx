import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

/** Card with a thin grey stroke and a 4px translucent rim around a clipped inner surface. */
export function GlassCard({ children, className, innerClassName }: GlassCardProps) {
  return (
    <div
      className={cn(
        'relative isolate rounded-3xl border border-neutral-750 bg-white-a20 p-1 backdrop-blur-md',
        className,
      )}
    >
      <div className={cn('relative isolate size-full overflow-hidden rounded-2xl', innerClassName)}>
        {children}
      </div>
    </div>
  );
}
