import { useId } from 'react';

import type { ChartProps } from './chart-motion';
import { CHART_HEIGHT, CHART_WIDTH, CURVE_END, CURVE_LINE, CURVE_TOP } from './chart-paths';

export function CurveChart({ label }: ChartProps) {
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
          x2={CURVE_END.x}
          y1="0"
          y2="0"
        >
          <stop offset="0" style={{ stopColor: 'var(--color-warning-500)', stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: 'var(--color-warning-500)' }} />
        </linearGradient>
      </defs>
      <g transform={`translate(0 ${CURVE_TOP})`}>
        <path
          d={CURVE_LINE}
          fill="none"
          stroke={`url(#${id})`}
          strokeLinecap="round"
          strokeWidth="7"
        />
        <circle
          className="fx-chart-halo"
          cx={CURVE_END.x}
          cy={CURVE_END.y}
          fill="var(--color-warning-500)"
          fillOpacity="0.22"
          r="20"
        />
        <circle
          cx={CURVE_END.x}
          cy={CURVE_END.y}
          fill="var(--color-warning-500)"
          r="9.5"
          stroke="var(--color-white)"
          strokeWidth="3"
        />
      </g>
    </svg>
  );
}
