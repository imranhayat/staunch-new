import { CaretLeftIcon } from '@phosphor-icons/react/CaretLeft';
import { CaretRightIcon } from '@phosphor-icons/react/CaretRight';
import { InfoIcon } from '@phosphor-icons/react/Info';
import { motion } from 'motion/react';
import { useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { CountUp } from '@/shared/motion/reveal';

import {
  OPPORTUNITY_DESCRIPTIONS,
  OPPORTUNITY_TITLES,
  SUPPLY_CHAIN,
} from '../../../ai-opportunities-content';
import { OpportunityCard } from './OpportunityCard';
import { useReplayCycle } from './use-replay-cycle';

const REPLAY_MS = 8000;
const EASE = [0.22, 1, 0.36, 1] as const;
const BARS = Array.from({ length: SUPPLY_CHAIN.barCount }, (_, index) => index);

function Meter({ play, reduced }: { play: boolean; reduced: boolean }) {
  // The bars grow in from the left, then one bright pass runs over the filled part, like a live scan.
  const fillSeconds = BARS.length * 0.012 + 0.5;
  const filledShare = (SUPPLY_CHAIN.filledBars / SUPPLY_CHAIN.barCount) * 100;

  return (
    <div aria-hidden className="relative">
      <div className="flex h-11 gap-[0.4%]">
        {BARS.map((index) => {
          const filled = index < SUPPLY_CHAIN.filledBars;
          return (
            <motion.span
              animate={play ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0.3 }}
              className={cn(
                'h-full min-w-0 flex-1 origin-bottom rounded-xs',
                filled ? 'bg-warning-700' : 'bg-white-a10',
              )}
              initial={reduced ? false : { opacity: 0, scaleY: 0.3 }}
              key={index}
              transition={{ delay: reduced ? 0 : index * 0.012, duration: 0.5, ease: EASE }}
            />
          );
        })}
      </div>
      {reduced ? null : (
        <div
          className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${filledShare}%` }}
        >
          <motion.span
            animate={play ? { opacity: [0, 1, 1, 0], x: ['-30%', '420%'] } : { opacity: 0 }}
            className="absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-transparent via-white-a50 to-transparent mix-blend-overlay"
            initial={{ opacity: 0, x: '-30%' }}
            transition={{ delay: fillSeconds, duration: 1.3, ease: 'easeInOut' }}
          />
        </div>
      )}
    </div>
  );
}

function LiveDot({ reduced }: { reduced: boolean }) {
  return (
    <span aria-hidden className="relative flex size-2 shrink-0">
      {reduced ? null : (
        <motion.span
          animate={{ opacity: [0.6, 0, 0.6], scale: [1, 2.4, 1] }}
          className="absolute inset-0 rounded-full bg-success-350"
          transition={{ duration: 2, ease: 'easeOut', repeat: Infinity }}
        />
      )}
      <span className="relative size-2 rounded-full bg-success-350" />
    </span>
  );
}

function Stepper() {
  return (
    <span className="flex h-control-sm w-16 items-center max-sm:hidden justify-around rounded-sm border border-white-a14 bg-white-a05 text-fg-inverse/70">
      <CaretLeftIcon aria-hidden className="size-3.5" weight="bold" />
      <CaretRightIcon aria-hidden className="size-3.5" weight="bold" />
    </span>
  );
}

function SupplyPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const { cycle, play, reduced } = useReplayCycle(ref, REPLAY_MS);
  const { claims, details, label, stat, stepper } = SUPPLY_CHAIN;

  return (
    <div className="flex h-47 flex-col justify-between font-display" ref={ref}>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2 text-body-lg font-medium text-fg-inverse/90 sm:text-body-lg">
            <LiveDot reduced={reduced} />
            {label}
            <InfoIcon
              aria-hidden
              className="size-icon-md shrink-0 text-fg-inverse/50"
              weight="regular"
            />
          </span>
          <span className="flex h-9 w-19 shrink-0 items-center justify-center rounded-full border border-white-a20 bg-white-a10 text-body-base font-medium">
            {details}
          </span>
        </div>
        <div className="flex items-baseline gap-2.5">
          <CountUp
            amount={0.3}
            className="text-4xl/11 font-semibold text-fg-inverse/95 tabular-nums"
            delay={0.15}
            duration={1.4}
            key={cycle}
            suffix="%"
            to={Number.parseInt(stat.value, 10)}
          />
          <span className="text-body-base/5.5 font-medium text-success-350 sm:text-body-lg/5.5">
            {stat.delta}
          </span>
          <span className="text-body-base/5.5 whitespace-nowrap text-fg-inverse/50 sm:text-body-lg/5.5">
            {stat.note}
          </span>
        </div>
      </div>
      <div key={cycle}>
        <Meter play={play} reduced={reduced} />
      </div>
      <div className="flex items-center justify-between text-body-lg/5.5">
        <span className="flex items-center gap-3 font-medium whitespace-nowrap">
          {stepper}
          <Stepper />
        </span>
        <span className="flex gap-2.5 whitespace-nowrap">
          <span className="font-medium tabular-nums">
            <CountUp
              amount={0.3}
              delay={0.3}
              duration={1.2}
              key={cycle}
              suffix=" claims"
              to={Number.parseInt(claims.value, 10)}
            />
          </span>
          <span aria-hidden className="text-fg-inverse/50">
            ·
          </span>
          <span className="font-medium text-success-350">{claims.delta}</span>
        </span>
      </div>
    </div>
  );
}

export function SupplyChainCard({ delay }: { delay?: number }) {
  return (
    <OpportunityCard
      delay={delay}
      description={OPPORTUNITY_DESCRIPTIONS.supplyChain}
      shape="full"
      title={OPPORTUNITY_TITLES.supplyChain}
      visual={<SupplyPanel />}
    />
  );
}
