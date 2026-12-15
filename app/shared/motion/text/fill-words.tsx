import {
  motion,
  type MotionValue,
  motionValue,
  useMotionTemplate,
  useTransform,
} from 'motion/react';
import { Fragment } from 'react';

const FULL_TONE = motionValue(100);

export type FillWordsProps = {
  /** Words of this segment, in reading order. */
  words: readonly string[];
  /** 0 to 1: how far the fill has swept. */
  progress: MotionValue<number>;
  /** Index of the segment's first word inside the whole text, so words fill in order across segments. */
  offset?: number;
  /** How many words one full sweep of `progress` fills. */
  span: number;
  /** Extra tail on each word's window, so neighbours overlap. 0 fills them strictly one after another. */
  overlap?: number;
  restColor: string;
  activeColor: string;
  /** From this word index on, words fill to `softColor` first and move on to `activeColor` as `softTone` goes 0 to 100. */
  softFrom?: number;
  softColor?: string;
  softTone?: MotionValue<number>;
  /** Classes for every word. */
  className?: string;
  /** Add a space after the last word (when another segment follows on the same line). */
  trailingSpace?: boolean;
};

function FillWord({
  active,
  className,
  index,
  overlap,
  progress,
  rest,
  soft,
  span,
  tone,
  word,
}: {
  active: string;
  className?: string;
  index: number;
  overlap: number;
  progress: MotionValue<number>;
  rest: string;
  soft: string;
  span: number;
  tone: MotionValue<number>;
  word: string;
}) {
  const start = Math.min(index / span, 0.999);
  const end = Math.min(start + 1 / span + overlap, 1);
  const fill = useTransform(progress, [start, end], [0, 100]);
  // color-mix accepts `var(...)` tokens, which motion's own colour interpolation cannot parse.
  const color = useMotionTemplate`color-mix(in srgb, color-mix(in srgb, ${active} ${tone}%, ${soft}) ${fill}%, ${rest})`;

  return (
    <motion.span className={className} style={{ color }}>
      {word}
    </motion.span>
  );
}

/** Words that fill from `restColor` to `activeColor` as `progress` goes 0 to 1 (used by scroll-fill-text and scroll-rows). */
export function FillWords({
  activeColor,
  className,
  offset = 0,
  overlap = 0,
  progress,
  restColor,
  softColor,
  softFrom = Number.POSITIVE_INFINITY,
  softTone,
  span,
  trailingSpace = false,
  words,
}: FillWordsProps) {
  return (
    <>
      {words.map((word, i) => {
        const index = offset + i;
        const isSoft = index >= softFrom && softTone !== undefined;

        return (
          <Fragment key={`${index}-${word}`}>
            <FillWord
              active={activeColor}
              className={className}
              index={index}
              overlap={overlap}
              progress={progress}
              rest={restColor}
              soft={isSoft ? (softColor ?? activeColor) : activeColor}
              span={span}
              tone={isSoft ? softTone : FULL_TONE}
              word={word}
            />
            {i < words.length - 1 || trailingSpace ? ' ' : null}
          </Fragment>
        );
      })}
    </>
  );
}
