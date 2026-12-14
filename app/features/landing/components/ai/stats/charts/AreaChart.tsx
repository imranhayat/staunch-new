import { motion } from 'motion/react';
import { useId } from 'react';

import { type ChartProps, DRAW_EASE, DRAW_SECONDS, POP_ORIGIN, useChartPlay } from './chart-motion';
import { AREA_FILL, AREA_LINE, CHART_HEIGHT, CHART_WIDTH } from './chart-paths';

const TOP = 52;
const FLOOR = 138;
const END_Y = -4;

export function AreaChart({ cycle, delay = 0, label }: ChartProps) {
  const id = useId();
  const { animated, show } = useChartPlay(cycle);
  const draw = { delay, duration: DRAW_SECONDS, ease: DRAW_EASE };
  const settle = { delay: delay + DRAW_SECONDS * 0.8, duration: 0.4 };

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
        <clipPath id={`${id}-reveal`}>
          <motion.rect
            animate={{ width: CHART_WIDTH }}
            height={FLOOR + 10}
            initial={animated ? { width: 0 } : false}
            key={cycle}
            transition={draw}
            x="0"
            y="-10"
          />
        </clipPath>
      </defs>
      {show ? (
        <g key={cycle} transform={`translate(0 ${TOP})`}>
          <path clipPath={`url(#${id}-reveal)`} d={AREA_FILL} fill={`url(#${id}-fill)`} />
          <motion.path
            animate={{ opacity: 1, pathLength: 1 }}
            d={AREA_LINE}
            fill="none"
            initial={animated ? { opacity: 0, pathLength: 0 } : false}
            stroke="var(--color-site-ai-stat-violet)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            transition={{ opacity: { delay, duration: 0.1 }, pathLength: draw }}
          />
          <motion.line
            animate={{ opacity: 0.6 }}
            initial={animated ? { opacity: 0 } : false}
            stroke="var(--color-site-ai-stat-violet)"
            strokeDasharray="3 3"
            transition={settle}
            x1={CHART_WIDTH}
            x2={CHART_WIDTH}
            y1="0"
            y2={FLOOR}
          />
          <motion.circle
            animate={{ scale: 1 }}
            cx={CHART_WIDTH}
            cy={END_Y}
            fill="var(--color-site-ai-stat-violet)"
            initial={animated ? { scale: 0 } : false}
            r="4"
            style={POP_ORIGIN}
            transition={{ ...settle, bounce: 0.5, type: 'spring' }}
          />
        </g>
      ) : null}
    </svg>
  );
}
