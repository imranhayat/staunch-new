import { AnimatePresence, motion } from 'motion/react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import { DARK_LOGO_FILTER, REEL } from '../constants';
import type { LogoItem, LogoSlot } from '../types';

function LogoMark({ logo }: { logo: LogoItem }) {
  return (
    <div
      className={cn('flex h-18 w-52 items-center justify-center px-4 max-lg:w-full max-lg:px-0')}
    >
      {logo.src ? (
        <img
          alt={logo.name}
          className={cn(
            'h-auto max-h-full max-w-full object-contain max-md:scale-80',
            // The logo's own pixel width is inline, so the row's fluid width needs `!` to beat it.
            'max-lg:h-10 max-lg:w-full! max-lg:min-w-0',
            DARK_LOGO_FILTER,
          )}
          decoding="async"
          height={logo.height}
          loading="lazy"
          src={logo.src}
          style={{ width: logo.width }}
          width={logo.width}
        />
      ) : (
        <span className="truncate font-display text-heading-md font-medium text-neutral-2200 dark:text-white">
          {logo.name}
        </span>
      )}
    </div>
  );
}

interface LogoReelSlotProps {
  /** Position of the slot in the wall: slots flip in turn from the first to the last, then start over. */
  index: number;
  slot: LogoSlot;
  slotCount: number;
  /** Counts up once per flip anywhere in the wall. */
  tick: number;
}

export function LogoReelSlot({ index, slot, slotCount, tick }: LogoReelSlotProps) {
  const reduced = useReducedMotion();
  const flips = Math.floor((tick - 1 - index) / slotCount) + 1;
  const position = flips % slot.length;
  const logo = slot[position];
  const offset = reduced ? 0 : REEL.stepPx;
  const transition = {
    duration: reduced ? 0 : REEL.durationSeconds,
    ease: REEL.ease,
  };

  return (
    <li
      className={cn(
        'relative h-18 w-52 shrink-0 overflow-hidden',
        // Up to 1023px: three logos share one row, the rest wait for the wide wall.
        'max-lg:w-auto max-lg:min-w-0 max-lg:flex-1 max-lg:nth-[n+4]:hidden',
      )}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {logo ? (
          <motion.div
            animate={{ y: 0 }}
            exit={{ y: -offset, transition }}
            initial={{ y: offset }}
            key={position}
            transition={transition}
          >
            <LogoMark logo={logo} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}
