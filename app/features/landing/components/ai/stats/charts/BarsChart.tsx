import type { CSSProperties } from 'react';
import { useId } from 'react';

import type { ChartProps } from './chart-motion';
import { BAR_HEIGHTS, BAR_STEP, BAR_WIDTH, CHART_HEIGHT, CHART_WIDTH } from './chart-paths';

export function BarsChart({ label }: ChartProps) {
  const id = useId();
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
      {BAR_HEIGHTS.map((height, index) => (
        <rect
          className="fx-chart-bar"
          fill={`url(#${id}-${index === last ? 'last' : 'bar'})`}
          height={height}
          key={index}
          rx="7"
          style={{ '--i': index } as CSSProperties}
          width={BAR_WIDTH}
          x={index * BAR_STEP}
          y={CHART_HEIGHT - height}
        />
      ))}
    </svg>
  );
}
