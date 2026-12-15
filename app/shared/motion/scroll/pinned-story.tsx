import { easeInOut, motion, type MotionValue, useMotionTemplate, useTransform } from 'motion/react';
import { type CSSProperties, type ReactNode, useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { MobileAccordion } from '@/shared/motion/reveal/mobile-accordion';
import { useReducedMotion } from '@/shared/ui/motion';

import { storyTimeline, textStops } from './pinned-story-math';
import { useStickyProgress } from './use-sticky-progress';

export type PinnedStoryStep = {
  id: string;
  /** Counter, title and copy. */
  text: ReactNode;
  /** The picture, video, pair of pictures or diagram. */
  media: ReactNode;
  /** `split` puts the copy beside the media; `stack` puts the copy above media that fills the rest of the stage. */
  layout?: 'split' | 'stack';
  /** Classes for the media frame. */
  mediaClassName?: string;
  /** Phone version: title and counter in the trigger, picture and copy inside. When every step has one, phones get an accordion. */
  accordion?: { content: ReactNode; tag: string; title: string };
};

export type PinnedStoryProps = {
  steps: readonly PinnedStoryStep[];
  /** Pinned scroll spent on each step, px. */
  scrollPerStep?: number;
  /** Width of the media column on wide screens, percent. */
  mediaShare?: number;
  /** Width over height of the media frame on wide screens. Leave out to fill the stage height. */
  mediaAspect?: number;
  /** Height and offset classes of the pinned stage. */
  stageClassName?: string;
  className?: string;
};

const CLIP_RADIUS = 28;
const eased = { ease: easeInOut };

function StepText({
  index,
  length,
  count,
  px,
  step,
}: {
  count: number;
  index: number;
  length: number;
  px: MotionValue<number>;
  step: PinnedStoryStep;
}) {
  const stops = textStops(index, storyTimeline(index, count, length));
  const opacity = useTransform(px, stops.input, stops.opacity, eased);
  const y = useTransform(px, stops.input, stops.y, eased);

  return (
    <motion.div
      className={cn(
        'flex min-w-0 flex-col justify-center max-900:opacity-100! max-900:[transform:none]!',
        step.layout === 'stack' ? '900:flex-none 900:items-center 900:text-center' : '900:flex-1',
      )}
      style={{ opacity, y }}
    >
      {step.text}
    </motion.div>
  );
}

function StepMedia({
  count,
  index,
  length,
  px,
  step,
  tall,
}: {
  count: number;
  index: number;
  length: number;
  px: MotionValue<number>;
  step: PinnedStoryStep;
  tall: boolean;
}) {
  const timeline = storyTimeline(index, count, length);
  const { next, period, reveal } = timeline;
  const top = useTransform(px, [reveal, reveal + 0.5 * period], [100, 0], eased);
  const zoom = useTransform(px, [reveal, reveal + 0.6 * period], [1.18, 1], eased);
  const fade = useTransform(
    px,
    next === null ? [0, 1] : [next, next + 0.5 * period],
    [1, next === null ? 1 : 0],
    eased,
  );
  const stack = step.layout === 'stack';
  const roundedClip = useMotionTemplate`inset(${top}% 0 0 0 round ${CLIP_RADIUS}px)`;
  const squareClip = useMotionTemplate`inset(${top}% 0 0 0)`;
  const clipPath = stack ? squareClip : roundedClip;

  return (
    <motion.div
      data-step-id={step.id}
      className={cn(
        'relative h-90 w-full flex-none overflow-hidden rounded-3xl bg-neutral-1850 max-900:[clip-path:none]! max-900:opacity-100!',
        stack
          ? 'max-900:h-auto max-900:overflow-visible max-900:p-5 900:h-auto 900:flex-1 900:overflow-visible 900:bg-transparent'
          : cn(
              '900:h-auto 900:flex-[0_0_var(--story-media)]',
              tall ? '900:self-stretch' : '900:aspect-(--story-aspect) 900:self-center',
            ),
        step.mediaClassName,
      )}
      style={{ clipPath: index === 0 ? undefined : clipPath, opacity: fade }}
    >
      <motion.div
        className="size-full max-900:[transform:none]!"
        style={{ scale: index === 0 ? undefined : zoom }}
      >
        {step.media}
      </motion.div>
    </motion.div>
  );
}

/**
 * Pinned scroll story (catalog name: pinned-story): the stage sticks while each step's picture wipes up from the bottom
 * (clip-path 100% to 0) with a 1.18 to 1 zoom, the previous picture fades behind it and the copy swaps with a 24px lift.
 * A hairline bar tracks overall progress. Below 900px it becomes a tap-to-open accordion when the steps carry one; under reduced motion steps stack with everything visible.
 */
export function PinnedStory({
  className,
  mediaAspect,
  mediaShare = 58,
  scrollPerStep = 500,
  stageClassName,
  steps,
}: PinnedStoryProps) {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const count = steps.length;
  const length = count * scrollPerStep;
  const px = useStickyProgress(trackRef, 20, length);
  const bar = useTransform(px, [0, length], [0, 1]);
  const accordionItems = steps.flatMap((step) =>
    step.accordion ? [{ ...step.accordion, id: step.id }] : [],
  );
  const phoneAccordion = accordionItems.length === steps.length;
  const phoneHidden = phoneAccordion && 'max-900:hidden';
  const accordion = phoneAccordion ? (
    <MobileAccordion className="900:hidden" items={accordionItems} />
  ) : null;

  if (reduced) {
    return (
      <>
        {accordion}
        <div className={cn('flex flex-col gap-14', phoneHidden, className)}>
          {steps.map((step) => (
            <div className="flex flex-col gap-5 900:flex-row 900:gap-14" key={step.id}>
              <div className="flex min-w-0 flex-1 flex-col justify-center">{step.text}</div>
              <div
                className={cn(
                  'relative h-90 w-full flex-none overflow-hidden rounded-3xl bg-neutral-1850 900:w-[58%]',
                  step.layout === 'stack' &&
                    'max-900:h-auto max-900:overflow-visible max-900:p-5 900:h-140 900:overflow-visible',
                  step.mediaClassName,
                )}
              >
                {step.media}
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      {accordion}
      <div className={cn('relative', phoneHidden, className)} ref={trackRef}>
        <div
          className={cn(
            'relative 900:sticky 900:top-5 900:h-[clamp(--spacing(130),calc(100vh---spacing(15)),--spacing(245))]',
            stageClassName,
          )}
          style={
            {
              '--story-aspect': mediaAspect,
              '--story-media': `${mediaShare}%`,
            } as CSSProperties
          }
        >
          {steps.map((step, index) => (
            <div
              className={cn(
                'relative mb-14 flex flex-col gap-5 900:absolute 900:inset-0 900:mb-0 900:flex-row 900:items-stretch 900:gap-14',
                step.layout === 'stack' && '900:flex-col 900:gap-6 900:pb-5',
              )}
              key={step.id}
            >
              <StepText count={count} index={index} length={length} px={px} step={step} />
              <StepMedia
                count={count}
                index={index}
                length={length}
                px={px}
                step={step}
                tall={mediaAspect === undefined}
              />
            </div>
          ))}
          <div
            aria-hidden
            className="absolute bottom-0 left-0 z-[5] hidden h-0.5 overflow-hidden rounded-full bg-white-a14 900:block"
            style={{ width: `calc(${100 - mediaShare}% - 56px)` }}
          >
            <motion.i className="block h-full origin-left bg-white" style={{ scaleX: bar }} />
          </div>
        </div>
        <div aria-hidden className="hidden 900:block" style={{ height: length }} />
      </div>
    </>
  );
}
