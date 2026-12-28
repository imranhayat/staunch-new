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
  /** On phones the logos sit in one row instead of a column (the home page). */
  phoneRow?: boolean;
  /** Overrides the band's padding where a page spaces it against the sections around it. */
  className?: string;
}

function LogoReel({
  className,
  phoneRow,
  slots,
}: {
  className: string;
  phoneRow?: boolean;
  slots: readonly LogoSlot[];
}) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const tick = useReelTick(REEL.gapMs, !inView || reduced);

  return (
    <ul className={className} ref={ref}>
      {slots.map((slot, index) => (
        <LogoReelSlot
          index={index}
          phoneRow={phoneRow}
          key={slot.map((logo) => logo.name).join('|')}
          slot={slot}
          slotCount={slots.length}
          tick={tick}
        />
      ))}
    </ul>
  );
}

export function LogoWall({ className, compact = false, phoneRow = false }: LogoWallProps) {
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
        className={cn(
          'mx-auto flex max-w-content md:hidden',
          phoneRow ? 'flex-row items-center justify-center gap-3' : 'flex-col items-center gap-y-2',
        )}
        phoneRow={phoneRow}
        slots={LOGO_WALL_SLOTS_PHONE}
      />
      <LogoReel
        className="mx-auto hidden max-w-content flex-wrap items-center justify-center gap-x-12 gap-y-8 md:flex 1440:flex-nowrap 1440:justify-between"
        slots={LOGO_WALL_SLOTS}
      />
    </section>
  );
}
