import { type HTMLMotionProps, motion, type Transition, useInView } from 'motion/react';
import { type ReactNode, useRef } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

export type AppearPreset = 'fade' | 'slide-left' | 'slide-right' | 'lift' | 'rise' | 'scale';
export type AppearTrigger = 'mount' | 'in-view';
export type AppearTag =
  | 'article'
  | 'aside'
  | 'div'
  | 'footer'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'header'
  | 'li'
  | 'p'
  | 'section'
  | 'span';

export type AppearProps = Omit<
  HTMLMotionProps<'div'>,
  'animate' | 'children' | 'exit' | 'initial' | 'transition' | 'variants' | 'whileInView'
> & {
  children?: ReactNode;
  /** Element to render. */
  as?: AppearTag;
  /**
   * `slide-left` travels leftwards (enters from the right, x 80); `slide-right` enters from the left.
   * `rise` is y 140 on a stiff spring; `lift` is a gentle 48px rise and fade over 0.8s (cards).
   */
  preset?: AppearPreset;
  /** `mount` plays on first render; `in-view` waits until the element is on screen. */
  trigger?: AppearTrigger;
  /** Seconds before the entrance starts. Defaults to the preset's own delay. */
  delay?: number;
  /** Play once (default) or replay whenever the element re-enters the viewport (in-view only). */
  once?: boolean;
  /** Share of the element that must be visible for `in-view`. */
  amount?: number;
  /** Replaces the preset's transition. */
  transition?: Transition;
};

type PresetConfig = {
  from: { opacity: number; scale?: number; x?: number; y?: number };
  transition: Transition;
};

const HEADLINE: Transition = {
  type: 'tween',
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1],
  delay: 0.12,
};
const LIFT: Transition = { type: 'tween', duration: 0.8, ease: [0.22, 1, 0.36, 1] };
const SOFT: Transition = { type: 'spring', bounce: 0.1, duration: 0.8 };

const PRESETS: Record<AppearPreset, PresetConfig> = {
  fade: { from: { opacity: 0.001 }, transition: SOFT },
  'slide-left': { from: { opacity: 1, x: 80 }, transition: HEADLINE },
  'slide-right': { from: { opacity: 1, x: -80 }, transition: HEADLINE },
  lift: { from: { opacity: 0, y: 48 }, transition: LIFT },
  rise: {
    from: { opacity: 0, y: 140 },
    transition: { type: 'spring', damping: 80, stiffness: 400, mass: 1 },
  },
  scale: { from: { opacity: 0.001, scale: 0.92 }, transition: SOFT },
};

const END = { opacity: 1, scale: 1, x: 0, y: 0 };

/**
 * Entrance for one element: fade, slide, rise or scale, on mount or when scrolled into view (catalog name: appear).
 * Renders the end state straight away under reduced motion.
 */
export function Appear({
  amount = 0.2,
  as = 'div',
  children,
  delay,
  once = true,
  preset = 'fade',
  transition,
  trigger = 'mount',
  ...props
}: AppearProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount, once });
  const Component = motion[as] as typeof motion.div;
  const config = PRESETS[preset];
  const visible = reduced || trigger === 'mount' || inView;
  const base = transition ?? config.transition;
  const resolved = reduced ? { duration: 0 } : delay === undefined ? base : { ...base, delay };

  return (
    <Component
      {...props}
      animate={visible ? END : config.from}
      initial={reduced ? false : config.from}
      ref={ref}
      transition={resolved}
    >
      {children}
    </Component>
  );
}
