import { motion } from 'motion/react';
import { type ComponentProps, useMemo } from 'react';

import { loopMotion, type LoopTracks } from '../../motion';
import type { LoopPlayback } from '../../types';

interface LoopMotionBoxProps extends Omit<
  ComponentProps<typeof motion.div>,
  'animate' | 'initial' | 'transition'
> {
  playback: LoopPlayback;
  /** Opacity shown when motion is reduced. Cards that leave the loop stay hidden. */
  staticOpacity?: number;
  tracks: LoopTracks;
}

export function LoopMotionBox({
  playback,
  staticOpacity = 1,
  tracks,
  ...props
}: LoopMotionBoxProps) {
  const { animate, initial, transition } = useMemo(() => loopMotion(tracks), [tracks]);

  if (playback === 'static') {
    return (
      <motion.div
        {...props}
        animate={{ opacity: staticOpacity, scale: 1, scaleX: 1, scaleY: 1, y: 0 }}
        initial={false}
        transition={{ duration: 0 }}
      />
    );
  }

  return (
    <motion.div
      {...props}
      animate={playback === 'play' ? animate : undefined}
      initial={initial}
      transition={transition}
    />
  );
}
