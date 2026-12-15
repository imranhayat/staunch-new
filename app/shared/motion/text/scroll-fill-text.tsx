import { useScroll, type UseScrollOptions, useTransform } from 'motion/react';
import { type ElementType, useRef } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

import { FillWords } from './fill-words';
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
  /**
   * Index of the first word of a second, softer tone. Those words fill to `softColor` first and take on
   * `activeColor` as the heading finishes. Words count across lines, from 0.
   */
  softFrom?: number;
  softColor?: string;
  /** Scroll window: `[target edge, viewport edge]` pairs as in motion's `offset`. */
  scrollOffset?: UseScrollOptions['offset'];
  /** Progress (0 to 1) at which the last word is filled; the soft tone then settles over the rest. */
  fillEnd?: number;
  /** How far neighbouring words' fills overlap, as a share of one word's window. */
  overlap?: number;
};

const REST_COLOR = 'var(--color-site-text-medium)';
const ACTIVE_COLOR = 'var(--color-site-text-dark)';
const SCROLL_OFFSET: UseScrollOptions['offset'] = ['start 0.85', 'start 0.3'];
const DEFAULT_OVERLAP = 0.15;

function ScrollFillLive({
  activeColor = ACTIVE_COLOR,
  as: Tag = 'h2',
  className,
  lineClassName,
  restColor = REST_COLOR,
  fillEnd = 1,
  overlap = DEFAULT_OVERLAP,
  scrollOffset = SCROLL_OFFSET,
  softColor,
  softFrom,
  text,
}: ScrollFillTextProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: scrollOffset });
  const fill = useTransform(scrollYProgress, [0, fillEnd], [0, 1], { clamp: true });
  const softTone = useTransform(scrollYProgress, [Math.min(fillEnd, 0.9), 1], [0, 100]);
  const lines = splitLines(text);
  const total = lines.reduce((sum, words) => sum + words.length, 0);
  const offsets = lines.map((_, i) =>
    lines.slice(0, i).reduce((sum, words) => sum + words.length, 0),
  );

  return (
    <Tag className={className} ref={ref}>
      {lines.map((words, lineIndex) => (
        <span className={lineClassName ? `block ${lineClassName}` : 'block'} key={lineIndex}>
          <FillWords
            activeColor={activeColor}
            offset={offsets[lineIndex]}
            overlap={overlap}
            progress={fill}
            restColor={restColor}
            softColor={softColor}
            softFrom={softFrom}
            softTone={softTone}
            span={total}
            words={words}
          />
        </span>
      ))}
    </Tag>
  );
}

/**
 * Words fill from a rest colour to an active colour as the heading scrolls through the viewport (catalog name: scroll-fill-text).
 * Optional second tone through `softFrom` and `softColor`. Renders the active colour with no scroll linking under reduced motion.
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
