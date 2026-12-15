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
  eligibility: 'bg-warning-650',
  fulfilment: 'bg-success',
  landed: 'bg-primary',
  return: 'bg-accent-150',
  seller: 'bg-info-850',
  shipping: 'bg-info-700',
  stock: 'bg-neutral-550',
};

const SIZE_CLASS = {
  lg: 'h-control-xl w-120 gap-3 rounded-2xl px-3.5 text-body-lg blur-none [&_[data-tile]]:size-control-sm [&_[data-tile]]:rounded-sm',
  md: 'h-hit-min w-103 gap-2.5 rounded-md px-3 text-body-base blur-none [&_[data-tile]]:size-icon-lg [&_[data-tile]]:rounded-sm',
  sm: 'h-control-md w-89 gap-2 rounded-md px-2.5 text-body-sm blur-2xs [&_[data-tile]]:size-icon-lg [&_[data-tile]]:rounded-sm',
  xs: 'h-8 w-75 gap-2 rounded-sm px-2 text-xxs blur-xs [&_[data-tile]]:size-icon-md [&_[data-tile]]:rounded-xs',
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
            className="absolute top-3 left-14 w-120"
            currentSlot={HIGHLIGHT_SLOT}
            gap={4.67}
            getKey={(check) => check.label}
            itemClassName="flex items-center overflow-hidden border border-white-a14 bg-white-a10 font-display font-medium whitespace-nowrap text-fg-inverse transition-[width,height,padding,gap,font-size,border-radius,filter]"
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
