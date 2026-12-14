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

const REPLAY_MS = 8000;
const EASE = [0.22, 1, 0.36, 1] as const;
const BARS = Array.from({ length: SUPPLY_CHAIN.barCount }, (_, index) => index);

function Meter({ play, reduced }: { play: boolean; reduced: boolean }) {
  return (
    <div aria-hidden className="flex h-11 gap-[0.4%]">
      {BARS.map((index) => {
        const filled = index < SUPPLY_CHAIN.filledBars;
        return (
          <motion.span
            animate={play ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0.3 }}
            className={cn(
              'h-full min-w-0 flex-1 origin-bottom rounded-[2px]',
              filled ? 'bg-site-ai-opp-supply-meter' : 'bg-site-ai-opp-supply-empty',
            )}
            initial={reduced ? false : { opacity: 0, scaleY: 0.3 }}
            key={index}
            transition={{ delay: reduced ? 0 : index * 0.012, duration: 0.5, ease: EASE }}
          />
        );
      })}
    </div>
  );
}

function Stepper() {
  return (
    <span className="flex h-[30px] w-[62px] items-center max-sm:hidden justify-around rounded-[9px] border border-site-ai-opp-panel-stroke bg-site-ai-opp-chip text-fg-inverse/70">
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
    <div className="flex h-[188px] flex-col justify-between font-site-heading" ref={ref}>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2 text-base font-medium text-fg-inverse/90 sm:text-site-ai-opp-17">
            {label}
            <InfoIcon
              aria-hidden
              className="size-[18px] shrink-0 text-fg-inverse/50"
              weight="regular"
            />
          </span>
          <span className="flex h-9 w-[76px] shrink-0 items-center justify-center rounded-full border border-site-ai-opp-pill-stroke bg-site-ai-opp-pill text-site-ai-opp-15 font-medium">
            {details}
          </span>
        </div>
        <div className="flex items-baseline gap-2.5">
          <span className="text-[38px]/[44px] font-semibold text-fg-inverse/95">{stat.value}</span>
          <span className="text-sm/[22px] font-medium text-site-ai-opp-supply-up sm:text-base/[22px]">
            {stat.delta}
          </span>
          <span className="text-sm/[22px] whitespace-nowrap text-fg-inverse/50 sm:text-base/[22px]">
            {stat.note}
          </span>
        </div>
      </div>
      <div key={cycle}>
        <Meter play={play} reduced={reduced} />
      </div>
      <div className="flex items-center justify-between text-base/[22px]">
        <span className="flex items-center gap-3 font-medium whitespace-nowrap">
          {stepper}
          <Stepper />
        </span>
        <span className="flex gap-2.5 whitespace-nowrap">
          <span className="font-medium">{claims.value}</span>
          <span aria-hidden className="text-fg-inverse/50">
            ·
          </span>
          <span className="font-medium text-site-ai-opp-supply-up">{claims.delta}</span>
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
