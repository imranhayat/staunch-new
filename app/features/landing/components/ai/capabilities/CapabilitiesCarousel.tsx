import { ArrowLeftIcon } from '@phosphor-icons/react/ArrowLeft';
import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight';
import { motion } from 'motion/react';

import { cn } from '@/shared/lib/utils';
import { useCardCarousel } from '@/shared/motion/pointer';

import { AI_CAPABILITIES, AI_CAPABILITIES_COPY } from '../../../ai-capabilities-content';
import { CapabilityCard } from './CapabilityCard';

interface CapabilitiesCarouselProps {
  className?: string;
  onActiveChange: (index: number) => void;
}

const arrowClass =
  'grid size-12 cursor-pointer place-items-center rounded-full shadow-float-sm outline-none transition-[transform,opacity,background-color] duration-200 ease-out focus-visible:shadow-focus enabled:hover:-translate-y-0.5 enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none';

export function CapabilitiesCarousel({ className, onActiveChange }: CapabilitiesCarouselProps) {
  const { canNext, canPrev, index, next, prev, trackRef, viewportRef, x } = useCardCarousel({
    count: AI_CAPABILITIES.length,
    onIndexChange: onActiveChange,
  });

  return (
    <div className={cn('relative z-10', className)}>
      <div
        aria-label={AI_CAPABILITIES_COPY.carouselLabel}
        aria-roledescription="carousel"
        className="cursor-grab touch-pan-y overflow-hidden pt-3 pb-11 outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-4 focus-visible:outline-primary data-[dragging=true]:cursor-grabbing"
        ref={viewportRef}
        role="region"
        // Focusable so ArrowLeft/ArrowRight page the carousel from the keyboard.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
      >
        <motion.ul
          className="flex w-max gap-5 pr-(--page-gutter) pl-(--page-gutter)"
          ref={trackRef}
          style={{ x }}
        >
          {AI_CAPABILITIES.map((capability, position) => (
            <CapabilityCard
              active={position === index}
              capability={capability}
              index={position}
              key={capability.id}
              total={AI_CAPABILITIES.length}
            />
          ))}
        </motion.ul>
      </div>
      <div className="flex justify-center gap-3">
        <button
          aria-label={AI_CAPABILITIES_COPY.previous}
          className={cn(
            arrowClass,
            'bg-white text-neutral-1700 dark:bg-neutral-1600 dark:text-white',
          )}
          disabled={!canPrev}
          onClick={prev}
          type="button"
        >
          <ArrowLeftIcon aria-hidden size={18} weight="bold" />
        </button>
        <button
          aria-label={AI_CAPABILITIES_COPY.next}
          className={cn(arrowClass, 'bg-primary-600 text-white')}
          disabled={!canNext}
          onClick={next}
          type="button"
        >
          <ArrowRightIcon aria-hidden size={18} weight="bold" />
        </button>
      </div>
    </div>
  );
}
