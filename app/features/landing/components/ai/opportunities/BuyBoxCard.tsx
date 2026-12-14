import { ArrowUUpLeftIcon } from '@phosphor-icons/react/ArrowUUpLeft';
import { CurrencyDollarSimpleIcon } from '@phosphor-icons/react/CurrencyDollarSimple';
import { PackageIcon } from '@phosphor-icons/react/Package';
import { ShieldCheckIcon } from '@phosphor-icons/react/ShieldCheck';
import { StackIcon } from '@phosphor-icons/react/Stack';
import { StarIcon } from '@phosphor-icons/react/Star';
import { TimerIcon } from '@phosphor-icons/react/Timer';
import type { ComponentType } from 'react';

import { cn } from '@/shared/lib/utils';
import { SlotCycle, type SlotCycleSlot } from '@/shared/motion/loop';

import {
  BUY_BOX_CHECKS,
  type BuyBoxIcon,
  OPPORTUNITY_DESCRIPTIONS,
  OPPORTUNITY_TITLES,
} from '../../../ai-opportunities-content';
import { OpportunityCard } from './OpportunityCard';
import { ScaledStage } from './ScaledStage';

interface IconProps {
  'aria-hidden'?: boolean;
  className?: string;
  weight?: 'bold' | 'regular';
}

const ICONS: Record<BuyBoxIcon, ComponentType<IconProps>> = {
  eligibility: ShieldCheckIcon,
  fulfilment: PackageIcon,
  landed: CurrencyDollarSimpleIcon,
  return: ArrowUUpLeftIcon,
  seller: StarIcon,
  shipping: TimerIcon,
  stock: StackIcon,
};

const TILE_CLASS: Record<BuyBoxIcon, string> = {
  eligibility: 'bg-site-ai-opp-tile-eligibility',
  fulfilment: 'bg-site-ai-opp-tile-fulfilment',
  landed: 'bg-site-brand',
  return: 'bg-site-ai-opp-tile-return',
  seller: 'bg-site-ai-opp-tile-seller',
  shipping: 'bg-site-ai-opp-tile-shipping',
  stock: 'bg-site-ai-opp-tile-stock',
};

const SIZE_CLASS = {
  lg: 'h-[52px] w-[480px] gap-3 rounded-2xl px-3.5 text-site-ai-opp-17 blur-none [&_[data-tile]]:size-[30px] [&_[data-tile]]:rounded-[9px]',
  md: 'h-[45px] w-[413px] gap-[10.32px] rounded-[13.76px] px-[12.04px] text-site-ai-opp-14p5 blur-none [&_[data-tile]]:size-[26px] [&_[data-tile]]:rounded-[7.74px]',
  sm: 'h-[38px] w-[355px] gap-[8.88px] rounded-[11.84px] px-[10.36px] text-site-ai-opp-12p5 blur-site-ai-opp-near [&_[data-tile]]:size-[22px] [&_[data-tile]]:rounded-[6.66px]',
  xs: 'h-8 w-[298px] gap-[7.44px] rounded-[9.92px] px-[8.68px] text-site-ai-opp-10p5 blur-site-ai-opp-far [&_[data-tile]]:size-[19px] [&_[data-tile]]:rounded-[5.58px]',
} as const;

/** Slots top to bottom: the large middle pill is the highlighted check, the rest taper and fade. */
const SLOT_SIZES = ['xs', 'sm', 'md', 'lg', 'md', 'sm', 'xs'] as const;
const SLOT_HEIGHT = { lg: 52, md: 45, sm: 38, xs: 32 } as const;
const SLOT_OPACITY = { lg: 1, md: 0.8, sm: 0.5, xs: 0.25 } as const;
const SLOTS: SlotCycleSlot[] = SLOT_SIZES.map((size) => ({
  className: SIZE_CLASS[size],
  height: SLOT_HEIGHT[size],
  opacity: SLOT_OPACITY[size],
}));
const HIGHLIGHT_SLOT = SLOT_SIZES.indexOf('lg');

export function BuyBoxCard({ delay }: { delay?: number }) {
  return (
    <OpportunityCard
      delay={delay}
      description={OPPORTUNITY_DESCRIPTIONS.buyBox}
      shape="half"
      title={OPPORTUNITY_TITLES.buyBox}
      visual={
        <ScaledStage height={335} width={588}>
          <SlotCycle
            className="absolute top-3 left-[54px] w-[480px]"
            currentSlot={HIGHLIGHT_SLOT}
            gap={4.67}
            getKey={(check) => check.label}
            itemClassName="flex items-center overflow-hidden border border-site-diagram-node-stroke bg-site-glass-10 font-site-heading font-medium whitespace-nowrap text-fg-inverse transition-[width,height,padding,gap,font-size,border-radius,filter]"
            items={BUY_BOX_CHECKS}
            label="Buy Box checks"
            renderItem={(check) => {
              const Icon = ICONS[check.icon];
              return (
                <>
                  <span
                    className={cn(
                      'flex shrink-0 items-center justify-center text-fg-inverse transition-[width,height,border-radius] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none',
                      TILE_CLASS[check.icon],
                    )}
                    data-tile
                  >
                    <Icon aria-hidden className="size-[58%]" weight="bold" />
                  </span>
                  <span>{check.label}</span>
                </>
              );
            }}
            slots={SLOTS}
          />
        </ScaledStage>
      }
    />
  );
}
