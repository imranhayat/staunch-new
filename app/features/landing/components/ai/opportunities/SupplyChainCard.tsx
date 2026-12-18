import { CaretLeftIcon } from '@phosphor-icons/react/CaretLeft';
import { CaretRightIcon } from '@phosphor-icons/react/CaretRight';
import { InfoIcon } from '@phosphor-icons/react/Info';
import { motion } from 'motion/react';
import { useRef } from 'react';

import { cn } from '@/shared/lib/utils';

import {
  OPPORTUNITY_DESCRIPTIONS,
  OPPORTUNITY_TITLES,
  SUPPLY_CHAIN,
} from '../../../ai-opportunities-content';
import { OpportunityCard } from './OpportunityCard';
import { useReplayCycle } from './use-replay-cycle';

const BARS = Array.from({ length: SUPPLY_CHAIN.barCount }, (_, index) => index);
const LAST_FILLED = SUPPLY_CHAIN.filledBars - 1;

/** Every bar is still; only the last filled one blinks, like a live marker. */
function Meter({ blink }: { blink: boolean }) {
  return (
    <div aria-hidden className="flex h-11 gap-[0.4%]">
      {BARS.map((index) => (
        <motion.span
          animate={blink && index === LAST_FILLED ? { opacity: [1, 0.25, 1] } : undefined}
          className={cn(
            'h-full min-w-0 flex-1 rounded-xs',
            index < SUPPLY_CHAIN.filledBars ? 'bg-warning-700' : 'bg-white-a10',
          )}
          key={index}
          transition={{ duration: 1, ease: 'easeInOut', repeat: Infinity }}
        />
      ))}
    </div>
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
  const { active } = useReplayCycle(ref);
  const { claims, details, label, stat, stepper } = SUPPLY_CHAIN;

  return (
    <div className="flex h-47 flex-col justify-between font-display" ref={ref}>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2 text-body-lg font-medium text-fg-inverse/90 sm:text-body-lg">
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
          <span className="text-4xl/11 font-semibold text-fg-inverse/95 tabular-nums">
            {stat.value}
          </span>
          <span className="text-body-base/5.5 font-medium text-success-350 sm:text-body-lg/5.5">
            {stat.delta}
          </span>
          <span className="text-body-base/5.5 whitespace-nowrap text-fg-inverse/50 sm:text-body-lg/5.5">
            {stat.note}
          </span>
        </div>
      </div>
      <Meter blink={active} />
      <div className="flex items-center justify-between text-body-lg/5.5">
        <span className="flex items-center gap-3 font-medium whitespace-nowrap">
          {stepper}
          <Stepper />
        </span>
        <span className="flex gap-2.5 whitespace-nowrap">
          <span className="font-medium tabular-nums">{claims.value}</span>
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
