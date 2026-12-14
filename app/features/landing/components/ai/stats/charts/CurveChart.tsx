import { motion } from 'motion/react';
import { useId } from 'react';

import { type ChartProps, DRAW_EASE, DRAW_SECONDS, POP_ORIGIN, useChartPlay } from './chart-motion';
import { CHART_HEIGHT, CHART_WIDTH, CURVE_END, CURVE_LINE, CURVE_TOP } from './chart-paths';

export function CurveChart({ cycle, delay = 0, label }: ChartProps) {
  const id = useId();
  const { animated, show } = useChartPlay(cycle);
  const arrive = { delay: delay + DRAW_SECONDS * 0.85, duration: 0.5 };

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
          <stop
            offset="0"
            style={{ stopColor: 'var(--color-site-ai-stat-orange)', stopOpacity: 0 }}
          />
          <stop offset="1" style={{ stopColor: 'var(--color-site-ai-stat-orange)' }} />
        </linearGradient>
      </defs>
      {show ? (
        <g key={cycle} transform={`translate(0 ${CURVE_TOP})`}>
          <motion.path
            animate={{ opacity: 1, pathLength: 1 }}
            d={CURVE_LINE}
            fill="none"
            initial={animated ? { opacity: 0, pathLength: 0 } : false}
            stroke={`url(#${id})`}
            strokeLinecap="round"
            strokeWidth="7"
            transition={{
              opacity: { delay, duration: 0.1 },
              pathLength: { delay, duration: DRAW_SECONDS, ease: DRAW_EASE },
            }}
          />
          <motion.circle
            animate={{ scale: 1 }}
            cx={CURVE_END.x}
            cy={CURVE_END.y}
            fill="var(--color-site-ai-stat-orange)"
            fillOpacity="0.22"
            initial={animated ? { scale: 0 } : false}
            r="20"
            style={POP_ORIGIN}
            transition={{ ...arrive, bounce: 0.3, type: 'spring' }}
          />
          <motion.circle
            animate={{ scale: 1 }}
            cx={CURVE_END.x}
            cy={CURVE_END.y}
            fill="var(--color-site-ai-stat-orange)"
            initial={animated ? { scale: 0 } : false}
            r="9.5"
            stroke="var(--color-site-bg-light)"
            strokeWidth="3"
            style={POP_ORIGIN}
            transition={{ ...arrive, bounce: 0.5, type: 'spring' }}
          />
        </g>
      ) : null}
    </svg>
  );
}
