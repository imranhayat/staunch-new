import { useInView, useReducedMotion } from 'motion/react';
import { useRef } from 'react';

import { LOGO_WALL_SLOTS, REEL } from '../constants';
import { isReelSlotFlipped, useReelCycle } from '../hooks/useReelCycle';
import { LogoReelSlot } from './LogoReelSlot';

export function LogoWall() {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const step = useReelCycle(
    REEL.dwellMs + REEL.durationSeconds * 1000,
    REEL.steps,
    !inView || Boolean(reduced),
  );

  return (
    <section aria-label="Clients" className="bg-site-bg-light px-6 py-[100px]">
      <ul
        className="mx-auto flex max-w-[1254px] flex-wrap items-center justify-center gap-x-[86px] gap-y-8 min-[1400px]:flex-nowrap min-[1400px]:justify-between"
        ref={ref}
      >
        {LOGO_WALL_SLOTS.map((slot, index) => (
          <LogoReelSlot
            key={`${slot[0].name}-${slot[1].name}`}
            showSecond={isReelSlotFlipped(index, step)}
            slot={slot}
          />
        ))}
      </ul>
    </section>
  );
}
