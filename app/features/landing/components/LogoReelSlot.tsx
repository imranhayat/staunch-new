import { motion, useReducedMotion } from 'motion/react';

import { REEL } from '../constants';
import type { LogoItem, LogoSlot } from '../types';

function LogoMark({ logo }: { logo: LogoItem }) {
  return (
    <div className="flex h-[60px] w-[182px] items-center justify-center px-4">
      {logo.src ? (
        <img
          alt={logo.name}
          className="h-auto max-h-full max-w-full object-contain"
          src={logo.src}
          style={{ width: logo.width }}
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
  showSecond: boolean;
  slot: LogoSlot;
}

export function LogoReelSlot({ showSecond, slot }: LogoReelSlotProps) {
  const reduced = useReducedMotion();

  return (
    <li className="h-[60px] w-[182px] shrink-0 overflow-hidden">
      <motion.div
        animate={{ y: showSecond && !reduced ? -REEL.stepPx : 0 }}
        initial={false}
        transition={{ duration: REEL.durationSeconds, ease: REEL.ease }}
      >
        <LogoMark logo={slot[0]} />
        <LogoMark logo={slot[1]} />
      </motion.div>
    </li>
  );
}
