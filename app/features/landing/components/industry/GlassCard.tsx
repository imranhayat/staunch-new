import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

/** Darkens the left of a card in the dark theme, so white copy stays readable over light artwork. */
export function CardScrim({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 -z-10 hidden bg-linear-to-b from-neutral-1850 via-neutral-1850/60 to-transparent to-55% dark:block',
        className,
      )}
    />
  );
}

/** Frosted dark veil that fades in over a card while it is open (`data-open` on a `group` ancestor). */
export function OpenScrim({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 bg-neutral-1850-a55 opacity-0 backdrop-blur-md transition-opacity duration-300 ease-out group-data-[open=true]:opacity-100 motion-reduce:transition-none',
        className,
      )}
    />
  );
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
