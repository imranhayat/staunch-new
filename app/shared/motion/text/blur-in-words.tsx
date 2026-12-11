import { motion, useInView, type Variants } from 'motion/react';
import { type ElementType, Fragment, useRef } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

import { splitLines } from './split-lines';

export type BlurInWordsProps = {
  /** Copy to reveal. `\n` starts a new line. */
  text: string;
  as?: ElementType;
  className?: string;
  /** Delay between words, in seconds. */
  staggerDelay?: number;
  /** Play once (default) or replay each time the text re-enters the viewport. */
  once?: boolean;
};

const WORD_VARIANTS: Variants = {
  hidden: { opacity: 0.001, filter: 'blur(2px)', y: 10 },
  visible: (delay: number) => ({
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { type: 'spring', bounce: 0, duration: 2.8, delay },
  }),
};

/**
 * Words spring in from a 2px blur, 10px low and transparent, one after another (catalog name: blur-in-words).
 * Plays when the text enters the viewport; renders plain text under reduced motion.
 */
export function BlurInWords({
  as: Tag = 'h1',
  className,
  once = true,
  staggerDelay = 0.25,
  text,
}: BlurInWordsProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3, once });
  const lines = splitLines(text);
  let counter = 0;

  return (
    <Tag className={className} ref={ref}>
      {lines.map((words, lineIndex) => (
        <span className="block" key={lineIndex}>
          {words.map((word, wordIndex) => {
            const delay = staggerDelay * counter++;
            return (
              <Fragment key={`${wordIndex}-${word}`}>
                {wordIndex > 0 ? ' ' : null}
                {reduced ? (
                  word
                ) : (
                  <motion.span
                    animate={inView ? 'visible' : 'hidden'}
                    className="inline-block"
                    custom={delay}
                    initial="hidden"
                    variants={WORD_VARIANTS}
                  >
                    {word}
                  </motion.span>
                )}
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
