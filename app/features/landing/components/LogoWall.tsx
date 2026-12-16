import { useInView, useReducedMotion } from 'motion/react';
import { useRef } from 'react';

import { cn } from '@/shared/lib/utils';

import { LOGO_WALL_SLOTS, REEL } from '../constants';
import { useReelTick } from '../hooks/useReelTick';
import { LogoReelSlot } from './LogoReelSlot';

interface LogoWallProps {
  /** Slim 118px band (logos only) instead of the roomy 260px one. */
  compact?: boolean;
  /** Overrides the band's padding where a page spaces it against the sections around it. */
  className?: string;
}

export function LogoWall({ className, compact = false }: LogoWallProps) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const tick = useReelTick(REEL.gapMs, !inView || Boolean(reduced));

  return (
    <section
      aria-label="Clients"
      className={cn('bg-white px-6', compact ? 'py-7' : 'py-25', className)}
    >
      <ul
        className="mx-auto flex max-w-338 flex-wrap items-center justify-center gap-x-12 gap-y-8 1400:flex-nowrap 1400:justify-between"
        ref={ref}
      >
        {LOGO_WALL_SLOTS.map((slot, index) => (
          <LogoReelSlot
            index={index}
            key={slot.map((logo) => logo.name).join('|')}
            slot={slot}
            slotCount={LOGO_WALL_SLOTS.length}
            tick={tick}
          />
        ))}
      </ul>
    </section>
  );
}
