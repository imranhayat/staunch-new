import { cn } from '@/shared/lib/utils';
import { Appear } from '@/shared/motion/reveal';

import { type Capability, CAPABILITY_METER_TICKS } from '../../../ai-capabilities-content';
import { TickMeter } from './TickMeter';

interface CapabilityCardProps {
  active: boolean;
  capability: Capability;
  index: number;
  total: number;
}

export function CapabilityCard({ active, capability, index, total }: CapabilityCardProps) {
  return (
    <Appear
      as="li"
      className="flex w-75 shrink-0 md:w-95"
      delay={Math.min(index, 3) * 0.1}
      preset="lift"
      trigger="in-view"
    >
      <div
        aria-label={`${index + 1} of ${total}`}
        aria-roledescription="slide"
        className="group relative flex min-h-88 w-full flex-col rounded-4xl pr-6 pl-6.5 pt-8 pb-6 opacity-90 transition-opacity duration-300 ease-out hover:opacity-100 data-[active=true]:opacity-100"
        data-active={active}
        role="group"
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10 rounded-4xl border border-white-a90 bg-white-a70 shadow-white-a70 backdrop-blur-md dark:border-white-a10 dark:bg-white-a05 dark:shadow-none"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 rounded-4xl border-2 border-primary bg-(image:--gradient-card-highlight) opacity-0 shadow-card-hover transition-opacity duration-300 ease-out group-hover:opacity-100 motion-reduce:transition-none"
        />
        <p className="w-fit px-3 py-1.5 font-label text-body-base font-medium text-neutral-1700 dark:text-white">
          {String(index + 1).padStart(2, '0')}
        </p>
        <h3
          className={cn(
            'mt-5 font-display font-medium text-neutral-1700 dark:text-white',
            capability.compactTitle ? 'text-heading-lg tracking-tighter' : 'text-heading-lg',
          )}
        >
          {capability.title}
        </h3>
        {/* Tight tracking keeps the line breaks of the design, whose copy sits right on the 328px measure. */}
        <p className="mt-5 font-display text-body-lg tracking-[-0.007em] text-neutral-1000 dark:text-neutral-300">
          {capability.description}
        </p>
        <div className="mt-auto pt-6">
          <div className="rounded-lg bg-neutral-1700-a05 p-3.5 dark:bg-white-a05">
            <TickMeter active={active} filled={capability.filled} total={CAPABILITY_METER_TICKS} />
          </div>
        </div>
      </div>
    </Appear>
  );
}
