import { motion, useTransform } from 'motion/react';
import { useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { useLoopActive } from '@/shared/motion/loop/use-loop-active';
import { useFinePointer } from '@/shared/motion/pointer/use-fine-pointer';
import { Entrance } from '@/shared/motion/reveal';
import { useReducedMotion } from '@/shared/ui/motion';

import { AI_HERO_MEDIA } from '../../../ai-hero-content';
import { RobotFace } from './RobotFace';
import { usePointerLook } from './use-pointer-look';

const FLOAT_SECONDS = 5;
const PULSE_SECONDS = 2.4;

/**
 * The robot only ever floats downwards from its resting spot: the image is cut flat where the
 * frame hairline sits, so moving it up would show that edge.
 */
const FLOAT = { y: ['0%', '1.2%', '0%'] };
/** How far the whole robot turns toward the pointer, in degrees. */
const TURN_Y = 5;
const TURN_X = 3;
const PULSE = { opacity: [0.15, 0.7, 0.15], scale: [0.9, 1.25, 0.9] };

export function HeroRobot({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useLoopActive(ref);
  const reduced = useReducedMotion();
  const play = active && !reduced;
  const finePointer = useFinePointer();
  const faceRef = useRef<HTMLDivElement>(null);
  const [pokes, setPokes] = useState(0);
  const look = usePointerLook(faceRef, play && finePointer);
  const rotateY = useTransform(look.x, (value) => value * TURN_Y);
  const rotateX = useTransform(look.y, (value) => value * -TURN_X);
  const { glow, robot } = AI_HERO_MEDIA;

  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none [mask-image:linear-gradient(to_right,transparent,black_14%,black_93%,transparent)]',
        className,
      )}
      ref={ref}
    >
      <Entrance kind="settle">
        <div className="[mask-image:linear-gradient(to_bottom,transparent,black_12%)]">
          <div className="relative aspect-[1600/1378] overflow-hidden [perspective:1100px]">
            <motion.div className="absolute inset-0 origin-bottom" style={{ rotateX, rotateY }}>
              <motion.div
                animate={play ? FLOAT : { y: '0.6%' }}
                className="absolute inset-0"
                transition={
                  play
                    ? { duration: FLOAT_SECONDS, ease: 'easeInOut', repeat: Infinity }
                    : { duration: 0 }
                }
              >
                <img
                  alt=""
                  className="size-full"
                  decoding="async"
                  fetchPriority="high"
                  height={robot.height}
                  src={robot.src}
                  width={robot.width}
                />
                <RobotFace blinking={play} faceRef={faceRef} look={look} pokes={pokes} />
                <motion.span
                  animate={play ? PULSE : { opacity: 0.4, scale: 1 }}
                  className="absolute top-[35.8%] left-[51.1%] size-[6%] -translate-1/2 rounded-full bg-[radial-gradient(circle,var(--color-site-brand-lighter),transparent_70%)] mix-blend-screen"
                  transition={
                    play
                      ? { duration: PULSE_SECONDS, ease: 'easeInOut', repeat: Infinity }
                      : { duration: 0 }
                  }
                />
              </motion.div>
            </motion.div>
            <div
              className="pointer-events-auto absolute top-[32.6%] bottom-0 left-[25%] w-[41.5%] cursor-pointer"
              onPointerDown={() => setPokes((count) => count + 1)}
            />
          </div>
        </div>
        <img
          alt=""
          className="block w-full"
          height={glow.height}
          loading="lazy"
          src={glow.src}
          width={glow.width}
        />
      </Entrance>
    </div>
  );
}
