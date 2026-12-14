import { useId } from 'react';

import type { ChartProps } from './chart-motion';
import { CHART_HEIGHT, CHART_WIDTH, WAVE_LINE, WAVE_PEAK, WAVE_TOP } from './chart-paths';

export function WaveChart({ label }: ChartProps) {
  const id = useId();

  return (
    <svg
      aria-label={label}
      className="h-auto w-full overflow-visible"
      role="img"
      viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
    >
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id={id}
          x1="0"
          x2={CHART_WIDTH}
          y1="0"
          y2="0"
        >
          <stop
            offset="0"
            style={{ stopColor: 'var(--color-site-ai-stat-blue)', stopOpacity: 0 }}
          />
          <stop
            offset="0.35"
            style={{ stopColor: 'var(--color-site-ai-stat-blue-soft)', stopOpacity: 0.9 }}
          />
          <stop
            offset="0.55"
            style={{ stopColor: 'var(--color-site-ai-stat-blue-soft)', stopOpacity: 0.95 }}
          />
          <stop
            offset="1"
            style={{ stopColor: 'var(--color-site-ai-stat-blue)', stopOpacity: 0 }}
          />
        </linearGradient>
      </defs>
      <g transform={`translate(0 ${WAVE_TOP})`}>
        <path
          className="fx-chart-fade"
          d={WAVE_LINE}
          fill="none"
          stroke={`url(#${id})`}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="9"
        />
        <circle
          className="fx-chart-pulse"
          cx={WAVE_PEAK.x}
          cy={WAVE_PEAK.y}
          fill="var(--color-site-ai-stat-blue)"
          r="7"
          stroke="var(--color-site-bg-light)"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}
