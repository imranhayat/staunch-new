import { AnimatePresence, motion } from 'motion/react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import { DARK_LOGO_FILTER, REEL } from '../constants';
import type { LogoItem, LogoSlot } from '../types';

function LogoMark({ logo, row }: { logo: LogoItem; row: boolean }) {
  return (
    <div
      className={cn(
        'flex h-18 w-52 items-center justify-center px-4',
        row && 'max-md:w-full max-md:px-0',
      )}
    >
      {logo.src ? (
        <img
          alt={logo.name}
          className={cn(
            'h-auto max-h-full max-w-full object-contain max-md:scale-80',
            // The logo's own pixel width is inline, so the row's fluid width needs `!` to beat it.
            row && 'max-md:h-10 max-md:w-full! max-md:min-w-0',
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
  /** On phones the slots share one row and shrink to fit it, instead of standing in a column. */
  phoneRow?: boolean;
  slot: LogoSlot;
  slotCount: number;
  /** Counts up once per flip anywhere in the wall. */
  tick: number;
}

export function LogoReelSlot({
  index,
  phoneRow = false,
  slot,
  slotCount,
  tick,
}: LogoReelSlotProps) {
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
        phoneRow && 'max-md:w-auto max-md:min-w-0 max-md:flex-1',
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
            <LogoMark logo={logo} row={phoneRow} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}
