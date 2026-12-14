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
      aria-label={`${index + 1} of ${total}`}
      aria-roledescription="slide"
      as="li"
      className="flex w-[300px] shrink-0 md:w-[380px]"
      delay={Math.min(index, 3) * 0.1}
      preset="lift"
      role="group"
      trigger="in-view"
    >
      <div
        className="group relative flex min-h-[353px] w-full flex-col rounded-site-ai-caps-card px-[26px] pt-8 pb-6 opacity-90 transition-opacity duration-300 ease-out hover:opacity-100 data-[active=true]:opacity-100"
        data-active={active}
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10 rounded-site-ai-caps-card border border-site-ai-caps-card-edge bg-site-ai-caps-card shadow-site-ai-caps-card backdrop-blur-site-ai-caps-card"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 rounded-site-ai-caps-card border-2 border-site-ai-caps-card-hover-edge bg-(image:--gradient-site-ai-caps-card-hover) opacity-0 shadow-site-ai-caps-card-hover transition-opacity duration-300 ease-out group-hover:opacity-100 motion-reduce:transition-none"
        />
        <p className="w-fit px-3 py-[5px] font-site-mono text-site-ai-caps-index font-medium text-site-ai-caps-navy">
          {String(index + 1).padStart(2, '0')}
        </p>
        <h3
          className={cn(
            'mt-[18px] font-site-heading font-medium text-site-ai-caps-navy',
            capability.compactTitle ? 'text-site-ai-caps-title-sm' : 'text-site-heading-md',
          )}
        >
          {capability.title}
        </h3>
        {/* Tight tracking keeps the line breaks of the design, whose copy sits right on the 328px measure. */}
        <p className="mt-[18px] font-site-heading text-site-ai-caps-body tracking-[-0.007em] text-site-ai-caps-text">
          {capability.description}
        </p>
        <div className="mt-auto pt-6">
          <div className="rounded-site-ai-caps-meter bg-site-ai-caps-meter p-3.5">
            <TickMeter active={active} filled={capability.filled} total={CAPABILITY_METER_TICKS} />
          </div>
        </div>
      </div>
    </Appear>
  );
}
