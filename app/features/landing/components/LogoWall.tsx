import { useInView } from 'motion/react';
import { useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import { LOGO_WALL_SLOTS, LOGO_WALL_SLOTS_PHONE, REEL } from '../constants';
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

export function LogoWall({ className, compact = false }: LogoWallProps) {
  return (
    <section
      aria-label="Clients"
      className={cn('bg-white px-6 dark:bg-neutral-2200', compact ? 'py-7' : 'py-25', className)}
    >
      <LogoReel
        className="mx-auto flex max-w-338 flex-col items-center gap-y-2 md:hidden"
        slots={LOGO_WALL_SLOTS_PHONE}
      />
      <LogoReel
        className="mx-auto hidden max-w-338 flex-wrap items-center justify-center gap-x-12 gap-y-8 md:flex 1400:flex-nowrap 1400:justify-between"
        slots={LOGO_WALL_SLOTS}
      />
    </section>
  );
}
