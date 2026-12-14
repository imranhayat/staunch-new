import { useId } from 'react';

import type { ChartProps } from './chart-motion';
import { AREA_FILL, AREA_LINE, CHART_HEIGHT, CHART_WIDTH } from './chart-paths';

const TOP = 52;
const FLOOR = 138;
const END_Y = -4;

export function AreaChart({ label }: ChartProps) {
  const id = useId();

  return (
    <svg
      aria-label={label}
      className="h-auto w-full overflow-visible"
      role="img"
      viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
    >
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
          <stop
            offset="0"
            style={{ stopColor: 'var(--color-site-ai-stat-violet)', stopOpacity: 0.38 }}
          />
          <stop
            offset="1"
            style={{ stopColor: 'var(--color-site-ai-stat-violet)', stopOpacity: 0 }}
          />
        </linearGradient>
      </defs>
      <g transform={`translate(0 ${TOP})`}>
        <path className="fx-chart-fade" d={AREA_FILL} fill={`url(#${id}-fill)`} />
        <path
          d={AREA_LINE}
          fill="none"
          stroke="var(--color-site-ai-stat-violet)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <line
          opacity="0.6"
          stroke="var(--color-site-ai-stat-violet)"
          strokeDasharray="3 3"
          x1={CHART_WIDTH}
          x2={CHART_WIDTH}
          y1="0"
          y2={FLOOR}
        />
        <circle
          className="fx-chart-pulse"
          cx={CHART_WIDTH}
          cy={END_Y}
          fill="var(--color-site-ai-stat-violet)"
          r="4"
        />
      </g>
    </svg>
  );
}
