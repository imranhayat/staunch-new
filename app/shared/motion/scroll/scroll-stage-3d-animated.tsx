import { useScroll, useTransform } from 'motion/react';

import type { ScrollStage3DProps } from './scroll-stage-3d';
import { StageFrame } from './scroll-stage-3d-parts';

type AnimatedProps = Required<Pick<ScrollStage3DProps, 'scrollTargetRef' | 'glowColor'>> &
  Pick<ScrollStage3DProps, 'children' | 'className' | 'stageClassName'>;

/** The scroll-linked stage: scale and 3D turn plus two drifting glows, all driven by section progress. */
export function ScrollStage3DAnimated({
  scrollTargetRef,
  glowColor,
  children,
  className,
  stageClassName,
}: AnimatedProps) {
  const { scrollYProgress } = useScroll({
    target: scrollTargetRef,
    offset: ['start start', 'end end'],
  });

  const stops = [0, 0.3, 0.48, 0.68, 1];
  const scale = useTransform(scrollYProgress, stops, [1, 1.04, 1.16, 1.03, 1]);
  const rotateY = useTransform(scrollYProgress, stops, [0, -8, 16, 4, 0]);
  const rotateX = useTransform(scrollYProgress, stops, [0, 5, -5, 1, 0]);
  const glowOpacity = useTransform(scrollYProgress, stops, [0.55, 0.75, 1, 0.7, 0.55]);
  const drift = [0, 0.48, 1];
  const glowX = useTransform(scrollYProgress, drift, ['-12%', '6%', '14%']);
  const glowY = useTransform(scrollYProgress, drift, ['10%', '-6%', '-12%']);
  const glowX2 = useTransform(scrollYProgress, drift, ['10%', '-4%', '-12%']);
  const glowY2 = useTransform(scrollYProgress, drift, ['-8%', '6%', '10%']);

  return (
    <StageFrame
      className={className}
      glowColor={glowColor}
      motion={{ scale, rotateX, rotateY, glowOpacity, glowX, glowY, glowX2, glowY2 }}
      stageClassName={stageClassName}
    >
      {children}
    </StageFrame>
  );
}
