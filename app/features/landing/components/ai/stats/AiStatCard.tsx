import { useInView } from 'motion/react';
import { type ComponentType, useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReplayCounter } from '@/shared/motion/loop';
import { Appear, CountUp } from '@/shared/motion/reveal';

import type { AiStat, StatAccent, StatChartKind } from '../../../ai-stats-content';
import { AreaChart } from './charts/AreaChart';
import { BarsChart } from './charts/BarsChart';
import type { ChartProps } from './charts/chart-motion';
import { CurveChart } from './charts/CurveChart';
import { WaveChart } from './charts/WaveChart';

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

interface AiStatCardProps {
  index: number;
  stat: AiStat;
  total: number;
}

export function AiStatCard({ index, stat, total }: AiStatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const cycle = useReplayCounter(ref, { every: REPLAY_SECONDS });
  const inView = useInView(ref);
  const delay = index * STAGGER_SECONDS;
  const Chart = CHARTS[stat.chart];

  return (
    <Appear
      as="li"
      className="w-full max-w-77 justify-self-center rounded-4xl bg-white p-6 shadow-card sm:p-7"
      delay={delay}
      preset="lift"
      trigger="in-view"
    >
      <div className="flex h-full flex-col" data-breathing={inView} ref={ref}>
        <div className="flex items-center justify-between">
          <h3 className="text-heading-md font-display font-medium text-neutral-1800">
            {stat.title}
          </h3>
          <span className="rounded-full bg-neutral-150 px-3.5 py-2 font-label text-body-sm text-info-1450">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
        <p className="mt-6 min-h-hit-min sm:mt-10 font-display text-body-lg text-info-800">
          {stat.label}
        </p>
        <p
          aria-label={`${stat.prefix ?? ''}${stat.value}${stat.suffix ?? ''}+`}
          className="font-label text-display-3xl font-medium text-neutral-1800"
        >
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
                dash === index ? 'bg-neutral-1800' : 'bg-neutral-250',
              )}
              key={dash}
            />
          ))}
        </div>
      </div>
    </Appear>
  );
}
