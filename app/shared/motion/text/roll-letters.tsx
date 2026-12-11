import { motion } from 'motion/react';
import { useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { ROLL_EASE } from '@/shared/motion/constants';
import { useReducedMotion } from '@/shared/ui/motion';

export type RollLettersProps = {
  /** Text to roll. Each character is animated on its own. */
  label: string;
  /** Controlled hover. Leave undefined and the label tracks its own pointer. */
  hovered?: boolean;
  /** Colour and type classes (the text uses `currentColor`). */
  className?: string;
  /** Classes added while hovered, usually a text colour. */
  hoverClassName?: string;
  /** Roll duration in seconds. */
  duration?: number;
  /** Share of the duration spread across the letters (0.55 = 55%). */
  stagger?: number;
};

/**
 * Per-letter roll-up text with a stagger, controlled or uncontrolled (catalog name: roll-letters).
 * Two copies of each letter are stacked and clipped to one line; static under reduced motion.
 */
export function RollLetters({
  label,
  hovered: hoveredProp,
  className,
  hoverClassName,
  duration = 0.4,
  stagger = 0.55,
}: RollLettersProps) {
  const reduced = useReducedMotion();
  const [hoveredInternal, setHoveredInternal] = useState(false);
  const controlled = hoveredProp !== undefined;
  const hovered = hoveredProp ?? hoveredInternal;
  const letters = [...label];

  return (
    <span
      className={cn('relative inline-flex', className, hovered && hoverClassName)}
      onPointerEnter={controlled ? undefined : () => setHoveredInternal(true)}
      onPointerLeave={controlled ? undefined : () => setHoveredInternal(false)}
      style={{
        transitionDuration: `${duration}s`,
        transitionProperty: 'color',
        transitionTimingFunction: `cubic-bezier(${ROLL_EASE.join(',')})`,
      }}
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="inline-flex h-lh w-max overflow-hidden select-none">
        {letters.map((char, index) => (
          <motion.span
            animate={{ y: hovered && !reduced ? '-50%' : '0%' }}
            className="flex flex-col whitespace-pre"
            initial={false}
            key={`${char}-${index}`}
            transition={{
              delay: (duration / letters.length) * index * stagger,
              duration,
              ease: ROLL_EASE,
            }}
          >
            <span className="block">{char}</span>
            <span className="block">{char}</span>
          </motion.span>
        ))}
      </span>
    </span>
  );
}
