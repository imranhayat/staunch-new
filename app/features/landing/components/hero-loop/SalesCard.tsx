import { motion } from 'motion/react';

import { CARD_TRACKS, LOOP_SECONDS, SALES_LINE_TRACK } from '../../motion';
import type { LoopPlayback } from '../../types';
import { LoopMotionBox } from './LoopMotionBox';
import { LoopStat } from './LoopStat';

const LINE_PATH = 'M0 104 C40 98 60 70 104 76 S168 40 208 46 S264 10 304 2';
const AREA_PATH = `${LINE_PATH} L304 117 L0 117 Z`;

const lineTransition = {
  duration: LOOP_SECONDS,
  ease: SALES_LINE_TRACK.ease,
  repeat: Infinity,
  times: SALES_LINE_TRACK.times,
};

function SalesChart({ playback }: { playback: LoopPlayback }) {
  const isStatic = playback === 'static';
  const play = playback === 'play';

  return (
    <svg
      aria-hidden
      className="absolute top-[76px] -left-[32px] overflow-visible"
      fill="none"
      height="117"
      viewBox="0 0 304 117"
      width="304"
    >
      <defs>
        <linearGradient id="sales-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--color-site-accent-green)" stopOpacity="0.4" />
          <stop offset="1" stopColor="var(--color-site-accent-green)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        animate={play ? { opacity: SALES_LINE_TRACK.values } : undefined}
        d={AREA_PATH}
        fill="url(#sales-area)"
        initial={{ opacity: isStatic ? 1 : 0 }}
        transition={lineTransition}
      />
      <motion.path
        animate={play ? { strokeDasharray: ['0 1', '0 1', '1 1', '1 1'] } : undefined}
        d={LINE_PATH}
        initial={{ strokeDasharray: isStatic ? '1 1' : '0 1' }}
        pathLength={1}
        stroke="var(--color-site-accent-green)"
        strokeLinecap="round"
        strokeWidth="2.4"
        transition={lineTransition}
      />
    </svg>
  );
}

export function SalesCard({ playback }: { playback: LoopPlayback }) {
  return (
    <LoopMotionBox
      className="absolute inset-0 overflow-hidden rounded-2xl border border-site-glass-stroke bg-site-glass-10 backdrop-blur-site-md"
      playback={playback}
      staticOpacity={0}
      tracks={CARD_TRACKS[1]}
    >
      <LoopStat className="text-site-accent-green" label="Sales Generated" value="$845,294" />
      <SalesChart playback={playback} />
    </LoopMotionBox>
  );
}
