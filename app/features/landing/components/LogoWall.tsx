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
    <section
      aria-label="Clients"
      className={cn('bg-site-bg-light px-6', compact ? 'py-[29px]' : 'py-[100px]')}
    >
      <ul
        className="mx-auto flex max-w-[1254px] flex-wrap items-center justify-center gap-x-[86px] gap-y-8 min-[1400px]:flex-nowrap min-[1400px]:justify-between"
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
