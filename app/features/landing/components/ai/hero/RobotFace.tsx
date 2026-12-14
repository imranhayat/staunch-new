import { animate, motion, type MotionValue, useMotionValue, useTransform } from 'motion/react';
import { type Ref, useEffect } from 'react';

import { AI_HERO_MEDIA } from '../../../ai-hero-content';

interface RobotFaceProps {
  /** Blink on a timer while true, and on every poke. */
  blinking: boolean;
  /** The gaze is measured from the centre of this element. */
  faceRef: Ref<HTMLDivElement>;
  /** Gaze from `usePointerLook`, each axis between -1 and 1. */
  look: { x: MotionValue<number>; y: MotionValue<number> };
  /** Counts clicks on the robot; every change makes it blink at once. */
  pokes: number;
}

/** How far the eyes slide, as a share of their own width and height. */
const REACH_X = 0.55;
const REACH_Y = 0.28;

/** Both eyes shut and open together every `BLINK_EVERY` seconds, and straight away on a poke. */
const BLINK_EVERY = 5;
const BLINK_SECONDS = 0.22;

const EYE_CLASS = 'absolute h-[78.7%] w-[23.7%] rounded-full bg-site-ai-robot-eye';

/**
 * Draws the robot's eyes over the photo so they can move. The picture underneath still has its own eyes, so a
 * patch of the same screen without them sits between the two; with the gaze at rest the face looks unchanged.
 */
export function RobotFace({ blinking, faceRef, look, pokes }: RobotFaceProps) {
  const { face } = AI_HERO_MEDIA;
  const x = useTransform(look.x, (value) => `${value * REACH_X * 100}%`);
  const y = useTransform(look.y, (value) => `${value * REACH_Y * 100}%`);
  const lids = useMotionValue(1);

  useEffect(() => {
    if (!blinking) {
      return;
    }
    const blink = () => animate(lids, [1, 0.06, 1], { duration: BLINK_SECONDS, ease: 'easeInOut' });

    // A poke blinks now and restarts the timer, so the next timed blink is a full interval later.
    if (pokes > 0) {
      blink();
    }
    const timer = window.setInterval(blink, BLINK_EVERY * 1000);

    return () => window.clearInterval(timer);
  }, [blinking, lids, pokes]);

  return (
    <div
      className="absolute"
      ref={faceRef}
      style={{
        height: `${face.height}%`,
        left: `${face.left}%`,
        top: `${face.top}%`,
        width: `${face.width}%`,
      }}
    >
      <img
        alt=""
        className="size-full"
        height={face.imageHeight}
        src={face.src}
        width={face.imageWidth}
      />
      <motion.span
        className={EYE_CLASS}
        style={{ left: '5.3%', scaleY: lids, top: '11.1%', x, y }}
      />
      <motion.span
        className={EYE_CLASS}
        style={{ left: '70.8%', scaleY: lids, top: '11.1%', x, y }}
      />
    </div>
  );
}
