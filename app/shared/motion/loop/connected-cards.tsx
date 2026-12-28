import {
  easeInOut,
  motion,
  type MotionValue,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
} from 'motion/react';
import { type CSSProperties, useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { ScrollReveal } from '@/shared/motion/scroll/scroll-reveal';
import { useReducedMotion } from '@/shared/ui/motion';

import { useLoopActive } from './use-loop-active';
import { useLoopingValue } from './use-looping-value';

export type ConnectedCardItem = {
  id: string;
  title: string;
  description: string;
};

export type ConnectedCardsProps = {
  items: readonly ConnectedCardItem[];
  /** Index of the first card in the whole list, so the loops stay staggered across several groups. */
  startIndex?: number;
  /** Alpha of each card's fill, lowest first, cycling. */
  fills?: readonly number[];
  /** Colour of the dashed line, badge ring and card highlight: lime (default) or the info blue. */
  accent?: 'blue' | 'lime';
  className?: string;
};

const LIME = 'var(--card-accent)';
const ACCENT_CLASS = {
  blue: '[--card-accent:var(--color-info-850)]',
  lime: '[--card-accent:var(--color-success-150)]',
} as const;
const DEFAULT_FILLS = [0.34, 0.38, 0.42, 0.46] as const;

function useCardClocks(index: number, active: boolean) {
  const reduced = useReducedMotion();
  const pulse = useMotionValue(0);
  const spin = useMotionValue(0);
  const sheen = useMotionValue(0);
  const enabled = !reduced;
  useLoopingValue(pulse, {
    active,
    delaySeconds: index * 1.2,
    durationSeconds: 9.6,
    enabled,
    from: 0,
    to: 1,
  });
  useLoopingValue(spin, { active, durationSeconds: 4.5, enabled, from: 0, to: 360 });
  useLoopingValue(sheen, {
    active,
    delaySeconds: index * 0.55,
    durationSeconds: 7,
    enabled,
    from: 0,
    to: 1,
  });

  return { pulse, sheen, spin };
}

function Badge({
  label,
  pulse,
  spin,
}: {
  label: string;
  pulse: MotionValue<number>;
  spin: MotionValue<number>;
}) {
  const spread = useTransform(pulse, [0, 0.11, 1], [0, 16, 16]);
  const alpha = useTransform(pulse, [0, 0.11, 1], [80, 0, 0]);
  const shadow = useMotionTemplate`0 0 0 calc(var(--s) * ${spread}) color-mix(in srgb, ${LIME} ${alpha}%, transparent)`;

  return (
    <motion.div
      className="absolute top-1/2 left-[calc(var(--s)*-31)] z-3 -mt-[calc(var(--s)*23)] grid size-[calc(var(--s)*46)] place-items-center rounded-full bg-info-650 font-display text-[calc(var(--s)*17)] font-medium text-white transition-[background,transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.12] group-hover/card:-rotate-6 group-hover/card:bg-(--card-accent) group-hover/card:text-info-1700"
      style={{ boxShadow: shadow }}
    >
      <motion.span
        aria-hidden
        className="absolute -inset-[calc(var(--s)*3)] rounded-full opacity-85 [mask:radial-gradient(farthest-side,transparent_calc(100%---spacing(0.5)),#000_calc(100%---spacing(0.5)))] bg-[conic-gradient(from_0deg,transparent_0deg_250deg,color-mix(in_srgb,var(--card-accent)_90%,transparent)_320deg,transparent_360deg)]"
        style={{ rotate: spin }}
      />
      <span className="relative">{label}</span>
    </motion.div>
  );
}

function Dot({ pulse }: { pulse: MotionValue<number> }) {
  const y = useTransform(pulse, [0, 0.105, 1], [0, 78, 78]);
  const opacity = useTransform(pulse, [0, 0.015, 0.105, 0.12, 1], [0, 1, 1, 0, 0]);
  const transform = useMotionTemplate`translateY(calc(var(--s) * ${y}))`;

  return (
    <motion.i
      aria-hidden
      className="absolute top-[calc(50%+var(--s)*23)] left-[calc(var(--s)*-13)] z-2 -mt-[calc(var(--s)*5)] size-[calc(var(--s)*10)] rounded-full bg-(--card-accent) shadow-[0_0_calc(var(--s)*12)_var(--card-accent)]"
      style={{ opacity, transform }}
    />
  );
}

function Card({
  fill,
  index,
  item,
  last,
  position,
}: {
  fill: number;
  index: number;
  item: ConnectedCardItem;
  last: boolean;
  position: number;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const active = useLoopActive(ref);
  const { pulse, sheen, spin } = useCardClocks(index, active);
  const { scrollYProgress } = useScroll({ offset: ['start end', 'end start'], target: ref });
  const glow = useTransform(scrollYProgress, [0.05, 0.41, 0.59, 0.95], [0, 1, 1, 0]);
  const sheenPercent = useTransform(sheen, [0, 0.22, 1], [-170, 320, 320], { ease: easeInOut });
  const sheenX = useMotionTemplate`${sheenPercent}%`;

  return (
    <ScrollReveal from="right" range={[0, 0.7]}>
      <div
        className="group/card relative grid grid-cols-1 items-center gap-y-2 rounded-xl border border-white/26 bg-[color-mix(in_srgb,var(--color-info-650)_calc(var(--fill)*100%),transparent)] py-5 pr-5 pl-9 shadow-[0_calc(var(--s)*24)_calc(var(--s)*50)_var(--color-neutral-2150-a50)] transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[calc(var(--s)*6)] hover:border-[color-mix(in_srgb,var(--card-accent)_85%,transparent)] hover:shadow-[0_calc(var(--s)*30)_calc(var(--s)*60)_var(--color-neutral-2150-a60),0_0_calc(var(--s)*26)_color-mix(in_srgb,var(--card-accent)_22%,transparent)] 900:grid-cols-[calc(var(--s)*230)_--spacing(0.25)_1fr] 900:gap-x-[calc(var(--s)*26)]"
        data-position={position}
        ref={ref}
        style={{ '--fill': fill } as CSSProperties}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-1 overflow-hidden rounded-[inherit]"
        >
          {reduced ? null : (
            <motion.span
              className="absolute top-0 bottom-0 left-0 w-[55%] bg-[linear-gradient(105deg,transparent,var(--color-white-a25),transparent)]"
              style={{ skewX: -12, x: sheenX }}
            />
          )}
        </span>
        <Badge label={String(position).padStart(2, '0')} pulse={pulse} spin={spin} />
        {last ? null : (
          <>
            <span
              aria-hidden
              className="absolute top-[calc(50%+var(--s)*23)] left-[calc(var(--s)*-9)] h-[calc(100%-var(--s)*16)] border-l-2 border-dashed border-[color-mix(in_srgb,var(--card-accent)_60%,transparent)]"
            />
            {reduced ? null : <Dot pulse={pulse} />}
          </>
        )}
        <div className="relative z-2 font-sans text-heading-md font-medium sm:text-heading-lg">
          {item.title}
        </div>
        <div className="relative z-2 hidden self-stretch bg-white/40 900:block" />
        <p className="relative z-2 m-0 text-body-base text-white/86 sm:text-body-lg 900:col-auto max-900:col-span-full">
          {item.description}
        </p>
        <motion.i
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-[inherit] border-2 border-(--card-accent) shadow-[0_0_calc(var(--s)*28)_color-mix(in_srgb,var(--card-accent)_35%,transparent),inset_0_0_calc(var(--s)*24)_color-mix(in_srgb,var(--card-accent)_12%,transparent)]"
          style={{ opacity: reduced ? 0 : glow }}
        />
      </div>
    </ScrollReveal>
  );
}

/**
 * Numbered cards joined by a dashed line (catalog name: connected-cards). Cards slide in from the right as they enter, a light
 * sweeps across each every 7s, each badge pulses and carries a spinning ring, a dot travels down every connector and a lime edge
 * glows while the card crosses the middle of the screen. Hover lifts the card and turns its badge the accent colour (lime, or
 * blue with `accent="blue"`). Card text and padding use the type and Card scale; only the badge and the motion follow `--s`
 * (set it on an ancestor, e.g. `calc(100cqw / 1440)`). Loops pause off screen; static under reduced motion.
 */
export function ConnectedCards({
  accent = 'lime',
  className,
  fills = DEFAULT_FILLS,
  items,
  startIndex = 0,
}: ConnectedCardsProps) {
  return (
    <div className={cn('flex flex-col gap-[calc(var(--s)*30)]', ACCENT_CLASS[accent], className)}>
      {items.map((item, i) => (
        <Card
          fill={fills[i % fills.length] ?? DEFAULT_FILLS[0]}
          index={startIndex + i}
          item={item}
          key={item.id}
          last={i === items.length - 1}
          position={startIndex + i + 1}
        />
      ))}
    </div>
  );
}
