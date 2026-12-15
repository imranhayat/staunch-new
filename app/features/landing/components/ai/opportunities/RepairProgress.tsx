import { CheckIcon } from '@phosphor-icons/react/Check';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { CountUp } from '@/shared/motion/reveal';

import { REPAIR_ESTIMATE } from '../../../ai-opportunities-content';

const FILL_DELAY = 0.4;
const FILL_SECONDS = 1.4;
const EASE = [0.22, 1, 0.36, 1] as const;
/** Dot positions along the 273px track, left to right. */
const DOTS = [0, 90, 181] as const;
const TRACK_WIDTH = 273;

interface RepairProgressProps {
  play: boolean;
  reduced: boolean;
}

function Fill({
  children,
  className,
  delay,
  play,
  reduced,
}: {
  children?: ReactNode;
  className: string;
  delay: number;
  play: boolean;
  reduced: boolean;
}) {
  return (
    <motion.span
      animate={{ opacity: play ? 1 : 0, scale: play ? 1 : 0.4 }}
      aria-hidden
      className={className}
      initial={reduced ? false : { opacity: 0, scale: 0.4 }}
      transition={{ delay: reduced ? 0 : delay, duration: 0.35, ease: EASE }}
    >
      {children}
    </motion.span>
  );
}

/** Glass panel with the estimate percentage and a four-step progress line that fills left to right. */
export function RepairProgress({ play, reduced }: RepairProgressProps) {
  const { percent, title, turnaround } = REPAIR_ESTIMATE.progress;

  return (
    <div className="absolute top-28 left-23 h-30 w-107 rounded-2xl border border-neutral-200 bg-neutral-150 p-3 shadow-soft-sm">
      <div className="flex size-full flex-col gap-3 rounded-lg bg-white px-4 pt-4 pb-3">
        <div className="flex h-icon-md items-center justify-between">
          <span className="text-body-lg font-semibold text-neutral-1550">{title}</span>
          <span className="text-body-sm font-medium text-neutral-800">{turnaround}</span>
        </div>
        <div className="flex h-control-sm items-center gap-6">
          <span className="w-16 text-heading-lg font-medium text-neutral-1550 tabular-nums">
            <CountUp delay={FILL_DELAY} suffix="%" to={percent} />
          </span>
          <div className="relative h-6 w-71">
            <span
              className="absolute top-2.5 left-0 h-1.5 overflow-hidden rounded-xs bg-neutral-200"
              style={{ width: TRACK_WIDTH }}
            >
              <motion.span
                animate={{ scaleX: play ? 1 : 0 }}
                className="block size-full origin-left bg-success-300"
                initial={reduced ? false : { scaleX: 0 }}
                transition={{
                  delay: reduced ? 0 : FILL_DELAY,
                  duration: FILL_SECONDS,
                  ease: 'linear',
                }}
              />
            </span>
            {DOTS.map((left) => (
              <span
                className="absolute top-2 size-2.5 rounded-full border-2 border-white bg-neutral-200"
                key={left}
                style={{ left }}
              >
                <Fill
                  className="absolute -inset-0.5 rounded-full bg-success-300"
                  delay={FILL_DELAY + (left / TRACK_WIDTH) * FILL_SECONDS}
                  play={play}
                  reduced={reduced}
                />
              </span>
            ))}
            <Fill
              className="absolute top-px left-66 flex size-icon-lg items-center justify-center rounded-full bg-success-300"
              delay={FILL_DELAY + FILL_SECONDS}
              play={play}
              reduced={reduced}
            >
              <CheckIcon aria-hidden className="size-icon-xs text-success-650" weight="bold" />
            </Fill>
          </div>
        </div>
      </div>
    </div>
  );
}
