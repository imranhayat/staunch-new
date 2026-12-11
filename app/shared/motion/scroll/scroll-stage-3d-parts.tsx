import { motion, type MotionStyle, type MotionValue } from 'motion/react';
import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

export interface StageMotion {
  scale: MotionValue<number>;
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  glowOpacity: MotionValue<number>;
  glowX: MotionValue<string>;
  glowY: MotionValue<string>;
  glowX2: MotionValue<string>;
  glowY2: MotionValue<string>;
}

export interface StageFrameProps {
  children: ReactNode;
  className?: string;
  stageClassName?: string;
  glowColor: string;
  /** Scroll-linked values. Omit for the static end state. */
  motion?: StageMotion;
}

/** Soft translucent version of the glow colour, for gradient stops. */
function glow(color: string, percent: number) {
  return `color-mix(in srgb, ${color} ${percent}%, transparent)`;
}

/** The stage markup, shared by the animated and the static render. Motion values are optional. */
export function StageFrame({
  children,
  className,
  stageClassName,
  glowColor,
  motion: values,
}: StageFrameProps) {
  const stageStyle: MotionStyle | undefined = values
    ? { scale: values.scale, rotateX: values.rotateX, rotateY: values.rotateY }
    : undefined;

  return (
    <div className={cn('pointer-events-none z-[1] flex justify-center', className)}>
      <div
        className={cn('relative shrink-0 bg-transparent', stageClassName)}
        style={values ? { perspective: '1100px' } : undefined}
      >
        <motion.div className="relative h-full w-full bg-transparent" style={stageStyle}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-45%] z-0 overflow-visible"
          >
            <motion.div
              className="absolute inset-0 mix-blend-screen"
              style={{ opacity: values ? values.glowOpacity : 0.65 }}
            >
              <motion.div
                className="absolute inset-0"
                style={values ? { x: values.glowX, y: values.glowY } : undefined}
              >
                <div
                  className="absolute top-1/2 left-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[48px]"
                  style={{
                    background: `radial-gradient(circle, ${glow(glowColor, 70)} 0%, ${glow(glowColor, 35)} 32%, ${glow(glowColor, 10)} 52%, transparent 70%)`,
                  }}
                />
              </motion.div>
              <motion.div
                className="absolute inset-0"
                style={values ? { x: values.glowX2, y: values.glowY2 } : undefined}
              >
                <div
                  className="absolute top-[42%] left-[40%] h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[56px]"
                  style={{
                    background: `radial-gradient(circle, ${glow(glowColor, 55)} 0%, ${glow(glowColor, 18)} 40%, transparent 68%)`,
                  }}
                />
              </motion.div>
            </motion.div>
          </div>

          <div className="relative z-[1] h-full w-full">{children}</div>
        </motion.div>
      </div>
    </div>
  );
}
