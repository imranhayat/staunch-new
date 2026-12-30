import { SparkleIcon } from '@phosphor-icons/react/Sparkle';
import { motion, type MotionValue, useScroll, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { useMediaQuery } from '@/shared/motion/hooks';
import { useReducedMotion } from '@/shared/ui/motion';

import {
  DEFAULT_PILL_LAYOUT,
  narrowPose,
  type PillLayout,
  type PillPose,
  widePose,
} from './scroll-pill-math';

export type ScrollPillItem = {
  /** Artwork for this card, shown as is (no tile) in place of the stage's `icon`. */
  icon?: ReactNode;
  id: string;
  /** Text on the card. */
  label: string;
};

export type ScrollPillStageProps = {
  /** Picture behind everything, sized and placed by its own classes (absolute). */
  background?: ReactNode;
  className?: string;
  /** The device or picture the cards gather around, sized and placed by its own classes (absolute, above the cards). */
  device?: ReactNode;
  /** Eyebrow, title and button, centred at the top of the stage. */
  heading: ReactNode;
  /** Glyph in the card's icon tile. Defaults to a sparkle. */
  icon?: ReactNode;
  items: readonly ScrollPillItem[];
  /** Where the cards settle on wide screens. */
  layout?: PillLayout;
  /** For a device that sits low on phones: the heading rises, and two or three settled cards stay above the device. */
  roomy?: boolean;
  /** How many screen heights of scrolling the stage stays pinned for. */
  scrollScreens?: number;
};

const NARROW_QUERY = '(max-width: 700px)';
const TALL_QUERY = '(min-height: 780px)';

function usePillStyle(progress: MotionValue<number>, pose: (p: number) => PillPose) {
  // Position is a transform, not left/top, so scrolling never triggers layout. The stage is a size container,
  // so cqw and cqh are its own width and height.
  return {
    x: useTransform(progress, (p) => `calc(${pose(p).x}cqw - 50%)`),
    y: useTransform(progress, (p) => `calc(${pose(p).y}cqh - 50%)`),
    opacity: useTransform(progress, (p) => pose(p).opacity),
    rotate: useTransform(progress, (p) => pose(p).rotate),
    scale: useTransform(progress, (p) => pose(p).scale),
    visibility: useTransform(progress, (p) => (pose(p).opacity <= 0.001 ? 'hidden' : 'visible')),
  } as const;
}

function PillChrome({ icon, label, own }: { icon: ReactNode; label: string; own: boolean }) {
  return (
    <>
      {own ? (
        <span className="-my-1 -mr-0.5 -ml-1 grid size-10 flex-none place-items-center 1100:size-13">
          {icon}
        </span>
      ) : (
        <span className="grid size-8 flex-none place-items-center rounded-md bg-linear-to-br from-primary-hover to-primary text-white shadow-primary-glow 700:size-9.5">
          {icon}
        </span>
      )}
      <span className="text-balance">{label}</span>
    </>
  );
}

const PILL_CLASS =
  'flex items-center gap-3 rounded-2xl bg-white py-2.5 pr-4 pl-2.5 font-sans text-body-lg leading-snug text-neutral-1450 shadow-card dark:bg-neutral-1850 dark:text-white dark:shadow-none dark:ring-1 dark:ring-white-a10 700:gap-3.5 700:pr-5 700:pl-3.5 700:max-1100:text-body-base 1100:text-body-lg';

/** The ribbons are a size smaller on phones when the stage is roomy. */
const ROOMY_PILL_CLASS = 'max-700:text-body-base max-700:leading-4.75';

function FlyingPill({
  count,
  icon,
  index,
  item,
  layout,
  narrow,
  progress,
  slots,
}: {
  count: number;
  icon: ReactNode;
  index: number;
  item: ScrollPillItem;
  layout: PillLayout;
  narrow: boolean;
  progress: MotionValue<number>;
  slots: number;
}) {
  const style = usePillStyle(progress, (p) =>
    narrow ? narrowPose(p, index, count, slots) : widePose(p, index, count, layout),
  );

  return (
    <motion.div
      className={cn(
        PILL_CLASS,
        'absolute top-0 left-0 z-3 w-[min(76vw,--spacing(80))] will-change-transform 700:w-[clamp(--spacing(57.5),26.4vw,--spacing(95))]',
        slots > 0 && ROOMY_PILL_CLASS,
      )}
      style={style}
    >
      <PillChrome icon={item.icon ?? icon} label={item.label} own={item.icon !== undefined} />
    </motion.div>
  );
}

/**
 * Pinned scroll stage with flying cards (catalog name: scroll-pill-stage). The stage sticks for `scrollScreens` screen
 * heights. On wide screens each card rises from the bottom centre, grows from 0.28 to 1 and straightens as it settles
 * into a two-column list around the `device`. On phones the cards arrive one at a time, then drift up and fade.
 * Under reduced motion everything shows at once in a plain column.
 */
export function ScrollPillStage({
  background,
  className,
  device,
  heading,
  icon = <SparkleIcon aria-hidden className="size-1/2" weight="fill" />,
  items,
  layout = DEFAULT_PILL_LAYOUT,
  roomy = false,
  scrollScreens = 4.2,
}: ScrollPillStageProps) {
  const reduced = useReducedMotion();
  const narrow = useMediaQuery(NARROW_QUERY);
  const tall = useMediaQuery(TALL_QUERY);
  const slots = roomy ? (tall ? 3 : 2) : 0;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ offset: ['start start', 'end end'], target: trackRef });

  if (reduced) {
    return (
      <div className={cn('relative isolate overflow-hidden', className)}>
        {background}
        <div className="relative flex flex-col items-center gap-3.5 px-5 pt-14 pb-30 md:pt-18">
          <div className="text-center">{heading}</div>
          <ul className="mt-4 flex w-full max-w-105 flex-col gap-3.5">
            {items.map((item) => (
              <li className={cn(PILL_CLASS, roomy && ROOMY_PILL_CLASS)} key={item.id}>
                <PillChrome
                  icon={item.icon ?? icon}
                  label={item.label}
                  own={item.icon !== undefined}
                />
              </li>
            ))}
          </ul>
          {device}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn('relative', className)}
      ref={trackRef}
      style={{ height: `${(scrollScreens + 1) * 100}svh` }}
    >
      <div className="sticky top-0 isolate h-svh overflow-hidden [container-type:size]">
        {background}
        <div
          className={cn(
            'absolute inset-x-0 z-5 px-5 text-center',
            roomy && narrow ? 'top-10' : 'top-[clamp(--spacing(24),12svh,--spacing(32))]',
          )}
        >
          {heading}
        </div>
        {items.map((item, index) => (
          <FlyingPill
            count={items.length}
            icon={icon}
            index={index}
            item={item}
            key={item.id}
            layout={layout}
            narrow={narrow}
            progress={scrollYProgress}
            slots={slots}
          />
        ))}
        {device}
      </div>
    </div>
  );
}
