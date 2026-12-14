import { motion } from 'motion/react';
import { useId } from 'react';

import { type ChartProps, DRAW_EASE, useChartPlay } from './chart-motion';
import { BAR_HEIGHTS, BAR_STEP, BAR_WIDTH, CHART_HEIGHT, CHART_WIDTH } from './chart-paths';

const BAR_STAGGER_SECONDS = 0.08;
const GROW_ORIGIN = { transformBox: 'fill-box', transformOrigin: 'bottom' } as const;

export function BarsChart({ cycle, delay = 0, label }: ChartProps) {
  const id = useId();
  const { animated, show } = useChartPlay(cycle);
  const last = BAR_HEIGHTS.length - 1;

  return (
    <svg
      aria-label={label}
      className="h-auto w-full overflow-visible"
      role="img"
      viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
    >
      <defs>
        <linearGradient id={`${id}-bar`} x1="0" x2="0" y1="0" y2="1">
          <stop
            offset="0"
            style={{ stopColor: 'var(--color-site-ai-stat-magenta)', stopOpacity: 0.55 }}
          />
          <stop
            offset="1"
            style={{ stopColor: 'var(--color-site-ai-stat-magenta)', stopOpacity: 0.08 }}
          />
        </linearGradient>
        <linearGradient id={`${id}-last`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-site-ai-stat-magenta-soft)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-site-ai-stat-magenta)' }} />
        </linearGradient>
      </defs>
      {show ? (
        <g key={cycle}>
          {BAR_HEIGHTS.map((height, index) => (
            <motion.rect
              animate={{ scaleY: 1 }}
              fill={`url(#${id}-${index === last ? 'last' : 'bar'})`}
              height={height}
              initial={animated ? { scaleY: 0 } : false}
              key={index}
              rx="7"
              style={GROW_ORIGIN}
              transition={{
                delay: delay + index * BAR_STAGGER_SECONDS,
                duration: 0.9,
                ease: DRAW_EASE,
              }}
              width={BAR_WIDTH}
              x={index * BAR_STEP}
              y={CHART_HEIGHT - height}
            />
          ))}
        </g>
      ) : null}
    </svg>
  );
}
