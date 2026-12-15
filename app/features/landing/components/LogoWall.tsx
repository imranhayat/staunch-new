import { useInView, useReducedMotion } from 'motion/react';
import { useRef } from 'react';

import { cn } from '@/shared/lib/utils';

import { LOGO_WALL_SLOTS, REEL } from '../constants';
import { useReelCycle } from '../hooks/useReelCycle';
import { LogoReelSlot } from './LogoReelSlot';

interface LogoWallProps {
  /** Slim 118px band (logos only) instead of the roomy 260px one. */
  compact?: boolean;
}

export function LogoWall({ compact = false }: LogoWallProps) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const step = useReelCycle(
    REEL.dwellMs + REEL.durationSeconds * 1000,
    REEL.steps,
    !inView || Boolean(reduced),
  );

  return (
    <section aria-label="Clients" className={cn('bg-white px-6', compact ? 'py-7' : 'py-25')}>
      <ul
        className="mx-auto flex max-w-314 flex-wrap items-center justify-center gap-x-22 gap-y-8 1400:flex-nowrap 1400:justify-between"
        ref={ref}
      >
        {LOGO_WALL_SLOTS.map((slot, index) => (
          <LogoReelSlot
            index={index}
            key={slot.map((logo) => logo.name).join('|')}
            slot={slot}
            step={step}
          />
        ))}
      </ul>
    </section>
  );
}
