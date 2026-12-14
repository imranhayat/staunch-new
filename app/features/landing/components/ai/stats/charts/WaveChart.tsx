import { motion } from 'motion/react';
import { useId } from 'react';

import { type ChartProps, DRAW_EASE, DRAW_SECONDS, POP_ORIGIN, useChartPlay } from './chart-motion';
import { CHART_HEIGHT, CHART_WIDTH, WAVE_LINE, WAVE_PEAK, WAVE_TOP } from './chart-paths';

/** Fraction of the draw at which the line reaches the peak. */
const PEAK_AT = 0.2;

export function WaveChart({ cycle, delay = 0, label }: ChartProps) {
  const id = useId();
  const { animated, show } = useChartPlay(cycle);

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
      {show ? (
        <g key={cycle} transform={`translate(0 ${WAVE_TOP})`}>
          <motion.path
            animate={{ opacity: 1, pathLength: 1 }}
            d={WAVE_LINE}
            fill="none"
            initial={animated ? { opacity: 0, pathLength: 0 } : false}
            stroke={`url(#${id})`}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="9"
            transition={{
              opacity: { delay, duration: 0.1 },
              pathLength: { delay, duration: DRAW_SECONDS, ease: DRAW_EASE },
            }}
          />
          <motion.circle
            animate={{ scale: 1 }}
            cx={WAVE_PEAK.x}
            cy={WAVE_PEAK.y}
            fill="var(--color-site-ai-stat-blue)"
            initial={animated ? { scale: 0 } : false}
            r="7"
            stroke="var(--color-site-bg-light)"
            strokeWidth="2"
            style={POP_ORIGIN}
            transition={{
              bounce: 0.5,
              delay: delay + DRAW_SECONDS * PEAK_AT,
              duration: 0.5,
              type: 'spring',
            }}
          />
        </g>
      ) : null}
    </svg>
  );
}
