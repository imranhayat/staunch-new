import { useInView } from 'motion/react';
import { type ComponentType, useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReplayCounter } from '@/shared/motion/loop';
import { Appear, CountUp } from '@/shared/motion/reveal';

import { AreaChart } from './charts/AreaChart';
import { BarsChart } from './charts/BarsChart';
import type { ChartProps } from './charts/chart-motion';
import { CurveChart } from './charts/CurveChart';
import { WaveChart } from './charts/WaveChart';
import type { OutcomeStat, StatAccent, StatChartKind } from './types';

/** The figures count up again this often while the card is on screen. The charts only breathe. */
const REPLAY_SECONDS = 7;
const STAGGER_SECONDS = 0.1;

const CHARTS: Record<StatChartKind, ComponentType<ChartProps>> = {
  area: AreaChart,
  bars: BarsChart,
  curve: CurveChart,
  wave: WaveChart,
};

const ACCENT_CLASS: Record<StatAccent, string> = {
  blue: 'text-info-850',
  magenta: 'text-primary-400',
  orange: 'text-warning-500',
  violet: 'text-primary-600',
};

interface OutcomeStatCardProps {
  /** A copy for the phone marquee: no entrance and hidden from screen readers (the list holds the readable copy). */
  decorative?: boolean;
  index: number;
  /** Fixed-width card for a swipeable row, on every screen size. */
  row?: boolean;
  stat: OutcomeStat;
  total: number;
}

export function OutcomeStatCard({
  decorative = false,
  index,
  row = false,
  stat,
  total,
}: OutcomeStatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const cycle = useReplayCounter(ref, { every: REPLAY_SECONDS });
  const inView = useInView(ref);
  const delay = index * STAGGER_SECONDS;
  const Chart = CHARTS[stat.chart];

  const className = cn(
    'rounded-4xl bg-white p-6 shadow-card dark:bg-neutral-1850 sm:p-7',
    row
      ? 'w-72 shrink-0 snap-start sm:w-77'
      : 'w-full max-w-77 justify-self-center max-xl:w-72 max-xl:shrink-0 max-xl:snap-start max-xl:sm:w-77',
  );
  const content = (
    <div className="flex h-full flex-col" data-breathing={inView} ref={ref}>
      <h3 className="text-heading-md font-display font-medium text-neutral-1800 dark:text-white">
        {stat.title}
      </h3>
      <p className="mt-6 min-h-hit-min sm:mt-10 font-display text-body-lg text-info-800">
        {stat.label}
      </p>
      <p className="font-label text-display-3xl font-medium text-neutral-1800 dark:text-white">
        <span className="sr-only">{`${stat.prefix ?? ''}${stat.value}${stat.suffix ?? ''}+`}</span>
        <span aria-hidden>
          <CountUp
            delay={delay}
            key={cycle}
            prefix={stat.prefix}
            suffix={stat.suffix}
            to={stat.value}
          />
          <span className={ACCENT_CLASS[stat.accent]}>+</span>
        </span>
      </p>
      <div className="mt-4">
        <Chart label={stat.chartLabel} />
      </div>
      <div aria-hidden className="mt-6 flex sm:mt-9 justify-center gap-1">
        {Array.from({ length: total }, (_, dash) => (
          <span
            className={cn(
              'h-1 w-icon-sm rounded-xs',
              dash === index ? 'bg-neutral-1800 dark:bg-white' : 'bg-neutral-250 dark:bg-white-a20',
            )}
            key={dash}
          />
        ))}
      </div>
    </div>
  );

  if (decorative) {
    return (
      <li aria-hidden className={className}>
        {content}
      </li>
    );
  }

  return (
    <Appear as="li" className={className} delay={delay} preset="lift" trigger="in-view">
      {content}
    </Appear>
  );
}
