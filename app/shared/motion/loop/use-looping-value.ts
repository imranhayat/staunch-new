import { animate, type AnimationPlaybackControls, type MotionValue } from 'motion/react';
import { useEffect, useRef } from 'react';

interface LoopingValueOptions {
  /** Value at the start of each cycle. */
  from: number;
  /** Value at the end of each cycle (jumps back to `from` and repeats). */
  to: number;
  durationSeconds: number;
  /** Seconds to wait before the first cycle only (staggers loops that share a clock). */
  delaySeconds?: number;
  /** False renders the static `from` value and runs nothing (reduced motion, nothing to loop). */
  enabled: boolean;
  /** False pauses the loop in place (off-screen, hidden tab, hover). */
  active: boolean;
}

/** Drives a motion value from `from` to `to` forever, linearly, and pauses or resumes with `active`. */
export function useLoopingValue(
  value: MotionValue<number>,
  { delaySeconds = 0, from, to, durationSeconds, enabled, active }: LoopingValueOptions,
) {
  const controlsRef = useRef<AnimationPlaybackControls | null>(null);
  const activeRef = useRef(active);

  useEffect(() => {
    if (!enabled || durationSeconds <= 0) {
      return;
    }

    const controls = animate(value, [from, to], {
      delay: delaySeconds,
      duration: durationSeconds,
      ease: 'linear',
      repeat: Infinity,
      repeatType: 'loop',
    });
    controlsRef.current = controls;

    if (!activeRef.current) {
      controls.pause();
    }

    return () => {
      controls.stop();
      controlsRef.current = null;
      value.set(from);
    };
  }, [value, from, to, durationSeconds, delaySeconds, enabled]);

  useEffect(() => {
    activeRef.current = active;

    if (active) {
      controlsRef.current?.play();
    } else {
      controlsRef.current?.pause();
    }
  }, [active]);
}
