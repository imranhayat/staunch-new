import { useInView } from 'motion/react';
import { useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import { LOGO_WALL_NARROW_SLOTS, LOGO_WALL_SLOTS, REEL } from '../constants';
import { useReelTick } from '../hooks/useReelTick';
import type { LogoSlot } from '../types';
import { LogoReelSlot } from './LogoReelSlot';

interface LogoWallProps {
  /** Slim 118px band (logos only) instead of the roomy 260px one. */
  compact?: boolean;
  /** Overrides the band's padding where a page spaces it against the sections around it. */
  className?: string;
}

function LogoReel({ className, slots }: { className: string; slots: readonly LogoSlot[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const tick = useReelTick(REEL.gapMs, !inView || reduced);

  return (
    <ul className={className} ref={ref}>
      {slots.map((slot, index) => (
        <LogoReelSlot
          index={index}
          key={slot.map((logo) => logo.name).join('|')}
          slot={slot}
          slotCount={slots.length}
          tick={tick}
        />
      ))}
    </ul>
  );
}

/** One row of three slots up to 1023px, showing every client in turn; from 1024px the full wall (wrapping, then one row from 1440px). */
export function LogoWall({ className, compact = false }: LogoWallProps) {
  return (
    <section
      aria-label="Clients"
      className={cn(
        'bg-white px-(--page-gutter) dark:bg-neutral-2200',
        compact ? 'py-7' : 'py-25',
        className,
      )}
    >
      <LogoReel
        className="mx-auto flex max-w-content flex-nowrap items-center justify-center gap-2 lg:hidden"
        slots={LOGO_WALL_NARROW_SLOTS}
      />
      <LogoReel
        className="mx-auto hidden max-w-content flex-wrap items-center justify-center gap-x-12 gap-y-8 lg:flex 1440:flex-nowrap 1440:justify-between"
        slots={LOGO_WALL_SLOTS}
      />
    </section>
  );
}
