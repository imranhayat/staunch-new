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
  blue: 'text-site-ai-stat-blue',
  magenta: 'text-site-ai-stat-magenta',
  orange: 'text-site-ai-stat-orange',
  violet: 'text-site-ai-stat-violet',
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
      className="w-full max-w-[306px] justify-self-center rounded-[32px] bg-site-bg-light p-6 shadow-site-ai-stat-card sm:p-7"
      delay={delay}
      preset="lift"
      trigger="in-view"
    >
      <div className="flex h-full flex-col" data-breathing={inView} ref={ref}>
        <div className="flex items-center justify-between">
          <h3 className="text-site-ai-stat-title font-site-heading font-medium text-site-ai-stat-ink">
            {stat.title}
          </h3>
          <span className="rounded-full bg-site-ai-stat-pill px-3.5 py-2 font-site-mono text-site-ai-stat-index text-site-ai-stat-pill-text">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
        <p className="mt-6 min-h-[42px] sm:mt-10 font-site-heading text-site-ai-stat-caption text-site-ai-stat-muted">
          {stat.label}
        </p>
        <p
          aria-label={`${stat.prefix ?? ''}${stat.value}${stat.suffix ?? ''}+`}
          className="font-site-mono text-site-ai-stat-figure font-medium text-site-ai-stat-ink"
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
        <div aria-hidden className="mt-6 flex sm:mt-[34px] justify-center gap-1">
          {Array.from({ length: total }, (_, dash) => (
            <span
              className={cn(
                'h-[3px] w-[14px] rounded-xs',
                dash === index ? 'bg-site-ai-stat-ink' : 'bg-site-ai-stat-dash',
              )}
              key={dash}
            />
          ))}
        </div>
      </div>
    </Appear>
  );
}
