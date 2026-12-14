import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

import { REEL } from '../constants';
import type { LogoItem, LogoSlot } from '../types';

function LogoMark({ logo }: { logo: LogoItem }) {
  return (
    <div className="flex h-[60px] w-[182px] items-center justify-center px-4">
      {logo.src ? (
        <img
          alt={logo.name}
          className="h-auto max-h-full max-w-full object-contain"
          height={logo.height}
          src={logo.src}
          style={{ width: logo.width }}
          width={logo.width}
        />
      ) : (
        <span className="truncate font-site-heading text-site-heading-sm font-medium text-site-text-dark">
          {logo.name}
        </span>
      )}
    </div>
  );
}

interface LogoReelSlotProps {
  /** Position of the slot in the wall; later slots move a beat after earlier ones. */
  index: number;
  slot: LogoSlot;
  step: number;
}

export function LogoReelSlot({ index, slot, step }: LogoReelSlotProps) {
  const reduced = useReducedMotion();
  const position = step % slot.length;
  const logo = slot[position];
  const offset = reduced ? 0 : REEL.stepPx;
  const transition = {
    delay: reduced ? 0 : index * REEL.staggerSeconds,
    duration: reduced ? 0 : REEL.durationSeconds,
    ease: REEL.ease,
  };

  return (
    <li className="relative h-[60px] w-[182px] shrink-0 overflow-hidden">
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
