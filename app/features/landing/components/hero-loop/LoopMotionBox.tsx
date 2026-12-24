import {
  animate,
  type AnimationPlaybackControls,
  motion,
  type MotionValue,
  motionValue,
} from 'motion/react';
import { type ComponentProps, useEffect, useMemo, useRef } from 'react';

import { LOOP_SECONDS, type LoopTracks } from '../../motion';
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

const clamp = (times: number[]) => times.map((time) => Math.min(1, +time.toFixed(4)));

/**
 * A box whose properties loop through `tracks`. The loops run only while `playback` is `play`: they pause in place
 * when the card leaves the screen and resume from there, and `static` shows the settled state with no loop.
 */
export function LoopMotionBox({
  playback,
  staticOpacity = 1,
  style,
  tracks,
  ...props
}: LoopMotionBoxProps) {
  const values = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(tracks).map(([property, track]) => [
          property,
          motionValue(track.values[0] ?? 0),
        ]),
      ) as Record<string, MotionValue<number>>,
    [tracks],
  );
  const controlsRef = useRef<AnimationPlaybackControls[]>([]);
  const playbackRef = useRef(playback);
  const isStatic = playback === 'static';

  useEffect(() => {
    playbackRef.current = playback;
  }, [playback]);

  useEffect(() => {
    if (isStatic) {
      return;
    }

    const controls = Object.entries(tracks).map(([property, track]) =>
      animate(values[property]!, track.values, {
        duration: LOOP_SECONDS,
        ease: track.ease,
        repeat: Infinity,
        times: clamp(track.times),
      }),
    );
    controlsRef.current = controls;

    if (playbackRef.current !== 'play') {
      controls.forEach((control) => control.pause());
    }

    return () => {
      controls.forEach((control) => control.stop());
      controlsRef.current = [];
      Object.entries(tracks).forEach(([property, track]) =>
        values[property]!.set(track.values[0] ?? 0),
      );
    };
  }, [isStatic, tracks, values]);

  useEffect(() => {
    controlsRef.current.forEach((control) =>
      playback === 'play' ? control.play() : control.pause(),
    );
  }, [playback]);

  if (isStatic) {
    return (
      <motion.div
        {...props}
        // A separate element from the looping one: the looping one drives its opacity from motion values.
        key="static"
        animate={{ opacity: staticOpacity, scale: 1, scaleX: 1, scaleY: 1, y: 0 }}
        initial={false}
        style={style}
        transition={{ duration: 0 }}
      />
    );
  }

  return <motion.div {...props} key="loop" style={{ ...style, ...values }} />;
}
