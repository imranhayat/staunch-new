import { motion, type MotionValue, useMotionTemplate, useScroll, useTransform } from 'motion/react';
import { type ElementType, Fragment, useRef } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

import { splitLines } from './split-lines';

export type ScrollFillTextProps = {
  /** Heading copy. `\n` starts a new line. */
  text: string;
  as?: ElementType;
  className?: string;
  /** Classes for each line (a block). */
  lineClassName?: string;
  /** CSS colour before a word is filled. */
  restColor?: string;
  /** CSS colour once a word is filled. */
  activeColor?: string;
};

const REST_COLOR = 'var(--color-site-text-medium)';
const ACTIVE_COLOR = 'var(--color-site-text-dark)';
const SCROLL_OFFSET = ['start 0.85', 'start 0.3'] as const;

function ScrollFillWord({
  activeColor,
  index,
  progress,
  restColor,
  total,
  word,
}: {
  activeColor: string;
  index: number;
  progress: MotionValue<number>;
  restColor: string;
  total: number;
  word: string;
}) {
  const start = index / total;
  const end = Math.min(start + 1 / total + 0.15, 1);
  const fill = useTransform(progress, [start, end], [0, 100]);
  // color-mix accepts `var(...)` tokens, which motion's own colour interpolation cannot parse.
  const color = useMotionTemplate`color-mix(in srgb, ${activeColor} ${fill}%, ${restColor})`;

  return (
    <motion.span className="inline-block" style={{ color }}>
      {word}
    </motion.span>
  );
}

function ScrollFillLive({
  activeColor = ACTIVE_COLOR,
  as: Tag = 'h2',
  className,
  lineClassName,
  restColor = REST_COLOR,
  text,
}: ScrollFillTextProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: [...SCROLL_OFFSET] });
  const lines = splitLines(text);
  const total = lines.reduce((sum, words) => sum + words.length, 0);
  let counter = 0;

  return (
    <Tag className={className} ref={ref}>
      {lines.map((words, lineIndex) => (
        <span className={lineClassName ? `block ${lineClassName}` : 'block'} key={lineIndex}>
          {words.map((word, wordIndex) => (
            <Fragment key={`${wordIndex}-${word}`}>
              {wordIndex > 0 ? ' ' : null}
              <ScrollFillWord
                activeColor={activeColor}
                index={counter++}
                progress={scrollYProgress}
                restColor={restColor}
                total={total}
                word={word}
              />
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Words fill from a rest colour to an active colour as the heading scrolls through the viewport (catalog name: scroll-fill-text).
 * Renders the active colour with no scroll linking under reduced motion.
 */
export function ScrollFillText(props: ScrollFillTextProps) {
  const reduced = useReducedMotion();
  if (!reduced) return <ScrollFillLive {...props} />;

  const { activeColor = ACTIVE_COLOR, as: Tag = 'h2', className, lineClassName, text } = props;
  return (
    <Tag className={className} style={{ color: activeColor }}>
      {splitLines(text).map((words, index) => (
        <span className={lineClassName ? `block ${lineClassName}` : 'block'} key={index}>
          {words.join(' ')}
        </span>
      ))}
    </Tag>
  );
}
