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
    <div className="absolute top-[112px] left-[91px] h-[121px] w-[426px] rounded-[25px] border border-site-ai-opp-repair-progress-stroke bg-site-ai-opp-repair-progress-card p-[11px] shadow-site-ai-opp-repair-progress">
      <div className="flex size-full flex-col gap-3 rounded-[15px] bg-site-bg-light px-[15px] pt-[15px] pb-3">
        <div className="flex h-[21px] items-center justify-between">
          <span className="text-site-ai-opp-17 font-semibold text-site-ai-opp-repair-ink">
            {title}
          </span>
          <span className="text-site-ai-opp-13 font-medium text-site-ai-opp-repair-muted">
            {turnaround}
          </span>
        </div>
        <div className="flex h-[30px] items-center gap-[22px]">
          <span className="w-[65px] text-site-ai-opp-25 font-medium text-site-ai-opp-repair-ink tabular-nums">
            <CountUp delay={FILL_DELAY} suffix="%" to={percent} />
          </span>
          <div className="relative h-6 w-[285px]">
            <span
              className="absolute top-2.5 left-0 h-1.5 overflow-hidden rounded-[3px] bg-site-ai-opp-repair-milestone-idle"
              style={{ width: TRACK_WIDTH }}
            >
              <motion.span
                animate={{ scaleX: play ? 1 : 0 }}
                className="block size-full origin-left bg-site-ai-opp-repair-milestone"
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
                className="absolute top-2 size-[9px] rounded-full border-[1.5px] border-site-bg-light bg-site-ai-opp-repair-milestone-idle"
                key={left}
                style={{ left }}
              >
                <Fill
                  className="absolute -inset-[1.5px] rounded-full bg-site-ai-opp-repair-milestone"
                  delay={FILL_DELAY + (left / TRACK_WIDTH) * FILL_SECONDS}
                  play={play}
                  reduced={reduced}
                />
              </span>
            ))}
            <Fill
              className="absolute top-px left-[262px] flex size-[23px] items-center justify-center rounded-full bg-site-ai-opp-repair-complete"
              delay={FILL_DELAY + FILL_SECONDS}
              play={play}
              reduced={reduced}
            >
              <CheckIcon
                aria-hidden
                className="size-[11px] text-site-ai-opp-repair-complete-check"
                weight="bold"
              />
            </Fill>
          </div>
        </div>
      </div>
    </div>
  );
}
