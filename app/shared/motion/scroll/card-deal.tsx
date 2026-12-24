import {
  animate,
  motion,
  type MotionValue,
  useInView,
  useMotionValue,
  useTransform,
} from 'motion/react';
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { cn } from '@/shared/lib/utils';
import { useMediaQuery } from '@/shared/motion/hooks';
import { useReducedMotion } from '@/shared/ui/motion';

import { dealPose, dealProgress, flipAt, headAt } from './card-deal-math';

export type CardDealItem = {
  /** Face shown once the card has turned over. */
  front: ReactNode;
  /** Face shown while the card is stacked. */
  back: ReactNode;
  id: string;
};

export type CardDealProps = {
  className?: string;
  /** Classes for each card's box (size, radius, surface). Both faces fill it. */
  cardClassName?: string;
  /** Heading block above the row. On wide screens it fades in once the cards have turned. */
  header?: ReactNode;
  items: readonly CardDealItem[];
};

const WIDE_QUERY = '(min-width: 900px)';
const FLIP_EASE = [0.22, 1, 0.36, 1] as const;
/** The stage is laid out on a 1440 wide canvas and scaled down on narrower screens. */
const STAGE_WIDTH = 1440;
const HEAD_RISE = 28;

/** Hover lifts the whole card 14px and tips it; `group` sits on the slot so a moving card never changes the hit area. */
const LIFT_CLASS =
  'h-full transition-transform duration-350 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-y-3.5 group-hover:-rotate-[1.5deg] motion-reduce:transition-none';

function CardFaces({
  card,
  cardClassName,
  flip,
}: {
  card: CardDealItem;
  cardClassName?: string;
  flip: MotionValue<number>;
}) {
  const rotateY = useTransform(flip, [0, 1], [180, 360]);

  return (
    <motion.div className={cn('relative h-full transform-3d', cardClassName)} style={{ rotateY }}>
      <div className="h-full backface-hidden">{card.front}</div>
      <div aria-hidden className="absolute inset-0 rotate-y-180 backface-hidden">
        {card.back}
      </div>
    </motion.div>
  );
}

function StageCard({
  card,
  cardClassName,
  count,
  index,
  progress,
}: {
  card: CardDealItem;
  cardClassName?: string;
  count: number;
  index: number;
  progress: MotionValue<number>;
}) {
  const flip = useTransform(progress, (p) => flipAt(p, index));
  const x = useTransform(progress, (p) => dealPose(p, index, count).x);
  const y = useTransform(progress, (p) => dealPose(p, index, count).y);
  const rotate = useTransform(progress, (p) => dealPose(p, index, count).rotate);

  return (
    <li className="group h-105 w-76.5" style={{ zIndex: index + 1 }}>
      <motion.div className="h-full will-change-transform" style={{ rotate, x, y }}>
        <div className={LIFT_CLASS}>
          <CardFaces card={card} cardClassName={cardClassName} flip={flip} />
        </div>
      </motion.div>
    </li>
  );
}

/** Scroll progress of the stage: 0 while it is still low in the viewport, 1 once it has scrolled up past the middle. */
function useDealProgress(target: RefObject<HTMLElement | null>, still: boolean) {
  const progress = useMotionValue(still ? 1 : 0);

  useEffect(() => {
    if (still) {
      progress.set(1);

      return;
    }

    const measure = () => {
      const el = target.current;

      if (el) progress.set(dealProgress(el.getBoundingClientRect().top, window.innerHeight));
    };

    measure();
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);

    return () => {
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [progress, still, target]);

  return progress;
}

/** Scale that fits the 1440 wide canvas into its parent: 1 on wide screens, smaller below. */
function useStageZoom(parent: RefObject<HTMLElement | null>) {
  const [zoom, setZoom] = useState(1);

  useLayoutEffect(() => {
    const el = parent.current;

    if (!el) return;

    const fit = () => setZoom(Math.min(1, el.clientWidth / STAGE_WIDTH));

    fit();
    const observer = new ResizeObserver(fit);

    observer.observe(el);

    return () => observer.disconnect();
  }, [parent]);

  return zoom;
}

function DealStage({
  cardClassName,
  header,
  items,
  still,
}: Pick<CardDealProps, 'cardClassName' | 'header' | 'items'> & { still: boolean }) {
  const parentRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const zoom = useStageZoom(parentRef);
  const progress = useDealProgress(stageRef, still);
  const head = useTransform(progress, headAt);
  const headY = useTransform(head, (h) => HEAD_RISE * (1 - h));

  return (
    <div className="w-full" ref={parentRef}>
      <div
        className="relative mx-auto h-262.5 w-360 overflow-hidden"
        ref={stageRef}
        style={{ zoom }}
      >
        <motion.div className="absolute top-24 left-18 w-324" style={{ opacity: head, y: headY }}>
          {header}
        </motion.div>
        <ul className="absolute top-140 left-18 flex w-324 gap-6">
          {items.map((card, index) => (
            <StageCard
              card={card}
              cardClassName={cardClassName}
              count={items.length}
              index={index}
              key={card.id}
              progress={progress}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

function FlipOnEnterCard({
  card,
  cardClassName,
  index,
  reduced,
}: {
  card: CardDealItem;
  cardClassName?: string;
  index: number;
  reduced: boolean;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { amount: 0.5, once: true });
  const flip = useMotionValue(reduced ? 1 : 0);

  useEffect(() => {
    if (!inView || reduced) return;

    const controls = animate(flip, 1, {
      delay: (index % 2) * 0.15,
      duration: 0.9,
      ease: FLIP_EASE,
    });

    return () => controls.stop();
  }, [flip, inView, index, reduced]);

  return (
    <li className="group" ref={ref}>
      <div className={LIFT_CLASS}>
        <CardFaces card={card} cardClassName={cardClassName} flip={flip} />
      </div>
    </li>
  );
}

/**
 * Scroll-dealt cards (catalog name: card-deal). On wide screens the stage is a 1440 by 1050 canvas, scaled down on
 * narrower screens. As it scrolls into view the cards leave one stack above the row, fan out into it with a slight
 * tilt, turn over one after another from `back` to `front`, and then the `header` fades up. Hover lifts a card.
 * Below 900px nothing is scroll-driven: the header sits above a grid (one column on phones, two from 640px) and each card turns over as it enters
 * view. Under reduced motion every card shows its front at once.
 */
export function CardDeal({ cardClassName, className, header, items }: CardDealProps) {
  const reduced = useReducedMotion();
  const wide = useMediaQuery(WIDE_QUERY);

  if (wide) {
    return (
      <div className={className}>
        <DealStage cardClassName={cardClassName} header={header} items={items} still={reduced} />
      </div>
    );
  }

  return (
    <div className={className}>
      {header ? <div className="mx-auto w-full max-w-324 px-6">{header}</div> : null}
      <ul className="mx-auto mt-12 grid w-full max-w-324 grid-cols-1 gap-4 px-6 sm:grid-cols-2">
        {items.map((card, index) => (
          <FlipOnEnterCard
            card={card}
            cardClassName={cardClassName}
            index={index}
            key={card.id}
            reduced={reduced}
          />
        ))}
      </ul>
    </div>
  );
}
