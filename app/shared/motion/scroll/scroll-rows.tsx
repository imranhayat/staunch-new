import { motion, type MotionValue, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { MobileAccordion, MobileAccordionMedia } from '@/shared/motion/reveal/mobile-accordion';
import { FillWords } from '@/shared/motion/text/fill-words';
import { splitLines } from '@/shared/motion/text/split-lines';
import { useReducedMotion } from '@/shared/ui/motion';

import { useStickyProgress } from './use-sticky-progress';

export type ScrollRow = {
  id: string;
  /** Row number shown in the margin, e.g. `01`. */
  label: string;
  /** Opening words (the problem name), tinted with `leadColor`. */
  lead: string;
  /** The rest of the sentence. */
  body: string;
  /** The picture that belongs to this row. */
  image: ReactNode;
  /** Extra classes for the row's list item. */
  className?: string;
};

export type ScrollRowsProps = {
  rows: readonly ScrollRow[];
  /** Heading block shown above the list inside the pinned stage. */
  heading?: ReactNode;
  /** Pinned scroll spent on each row, px. */
  scrollPerRow?: number;
  /** Frame around the stacked pictures on wide screens. */
  frameClassName?: string;
  /** Where the picture frame sits in the pinned stage: centred (default) or at the top. */
  frameAlign?: 'center' | 'start';
  /** Gap and padding of the list column. */
  listClassName?: string;
  /** Extra classes for the grid that holds the list and the frame (default top padding is 12px). */
  gridClassName?: string;
  className?: string;
};

const FILL_PX = 170;
const FADE_PX = 50;
const REST = 'var(--color-site-cs-dark-fade)';
const LEAD_REST = 'var(--color-site-cs-dark-lead-fade)';
const LEAD = 'var(--color-site-cs-lilac)';
const WHITE = 'var(--color-site-bg-light)';

function RowText({
  index,
  px,
  row,
  scrollPerRow,
}: {
  index: number;
  px: MotionValue<number>;
  row: ScrollRow;
  scrollPerRow: number;
}) {
  const start = index * scrollPerRow;
  const progress = useTransform(px, [start, start + FILL_PX], [0, 1]);
  const lead = splitLines(row.lead)[0] ?? [];
  const body = splitLines(row.body)[0] ?? [];

  return (
    <p className="m-0 max-w-[441px] text-[19px] leading-[27px] tracking-[-0.015em]">
      <FillWords
        activeColor={LEAD}
        className="font-medium max-[899px]:text-site-cs-lilac!"
        progress={progress}
        restColor={LEAD_REST}
        span={24}
        trailingSpace
        words={lead}
      />
      <FillWords
        activeColor={WHITE}
        className="max-[899px]:text-site-bg-light!"
        offset={lead.length}
        progress={progress}
        restColor={REST}
        span={24}
        words={body}
      />
    </p>
  );
}

function RowImage({
  count,
  index,
  px,
  scrollPerRow,
  node,
}: {
  count: number;
  index: number;
  node: ReactNode;
  px: MotionValue<number>;
  scrollPerRow: number;
}) {
  const before = index * scrollPerRow;
  const after = (index + 1) * scrollPerRow;
  const input = index > 0 ? [before - FADE_PX, before + FADE_PX] : [0];
  const output = index > 0 ? [0, 1] : [1];
  if (index < count - 1) {
    input.push(after - FADE_PX, after + FADE_PX);
    output.push(1, 0);
  }
  const opacity = useTransform(px, input, output, { ease: (t) => t });
  const scale = useTransform(opacity, [0, 1], [1.06, 1]);

  return (
    <motion.div className="absolute inset-0" style={{ opacity, scale }}>
      {node}
    </motion.div>
  );
}

/**
 * Pinned list that fills row by row (catalog name: scroll-rows): while the stage is stuck, each numbered row's words fill
 * in turn and the matching picture crossfades in (scale 1.06 to 1). Below 900px it is a tap-to-open accordion; under reduced
 * motion it is a plain list with every row filled and its picture underneath.
 */
export function ScrollRows({
  className,
  frameAlign = 'center',
  frameClassName,
  gridClassName,
  heading,
  listClassName,
  rows,
  scrollPerRow = 320,
}: ScrollRowsProps) {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const length = rows.length * scrollPerRow;
  const px = useStickyProgress(trackRef, -110, length);
  const pinned = !reduced;

  return (
    <div className={cn('relative', className)} ref={trackRef}>
      <div className={cn(pinned && 'min-[900px]:sticky min-[900px]:-top-[110px]')}>
        {heading}
        <div
          className={cn(
            'grid items-start gap-y-12 pt-3 max-[899px]:hidden',
            pinned && 'min-[900px]:-mx-[2vw] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,42%)]',
            gridClassName,
          )}
        >
          <ol className={cn('m-0 flex min-w-0 list-none flex-col gap-9 p-0', listClassName)}>
            {rows.map((row, index) => (
              <li
                className={cn(
                  'flex flex-col',
                  pinned && index % 2 === 0 && 'min-[900px]:pl-[71px]',
                  row.className,
                )}
                key={row.id}
              >
                <div className="flex">
                  <span
                    className={cn(
                      'w-10 flex-none pt-[3px] font-site-mono text-[11px] leading-[1.4] font-medium',
                      index === 0 ? 'text-site-bg-light' : 'text-site-cs-index',
                      pinned &&
                        (index % 2 === 1 ? 'min-[900px]:w-[168px]' : 'min-[900px]:w-[177px]'),
                    )}
                  >
                    {row.label}
                  </span>
                  {reduced ? (
                    <p className="m-0 max-w-[441px] text-[19px] leading-[27px] tracking-[-0.015em] text-site-bg-light">
                      <span className="font-medium text-site-cs-lilac">{row.lead} </span>
                      {row.body}
                    </p>
                  ) : (
                    <RowText index={index} px={px} row={row} scrollPerRow={scrollPerRow} />
                  )}
                </div>
                <div
                  className={cn(
                    'relative mt-5 aspect-[1.2] overflow-hidden rounded-[22px] bg-site-cs-stage',
                    pinned && 'min-[900px]:hidden',
                  )}
                >
                  {row.image}
                </div>
              </li>
            ))}
          </ol>
          {pinned ? (
            <div
              className={cn(
                'hidden h-[811px] min-w-0 min-[900px]:flex',
                frameAlign === 'start' ? 'items-start' : 'items-center',
              )}
            >
              <div
                className={cn(
                  'relative aspect-[1.2] w-full flex-none overflow-hidden rounded-[22px] bg-site-cs-stage shadow-[0_0_0_1px_rgb(255_255_255/0.08)]',
                  frameClassName,
                )}
              >
                {rows.map((row, index) => (
                  <RowImage
                    count={rows.length}
                    index={index}
                    key={row.id}
                    node={row.image}
                    px={px}
                    scrollPerRow={scrollPerRow}
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>
        <MobileAccordion
          className="min-[900px]:hidden"
          items={rows.map((row) => ({
            content: (
              <>
                <MobileAccordionMedia>{row.image}</MobileAccordionMedia>
                <p className="mt-4 mb-0 text-[16px] leading-6 text-site-bg-light/85">{row.body}</p>
              </>
            ),
            id: row.id,
            tag: `${row.label} / ${String(rows.length).padStart(2, '0')}`,
            title: row.lead.replace(/:$/, ''),
          }))}
        />
      </div>
      {pinned ? (
        <div aria-hidden className="hidden min-[900px]:block" style={{ height: length }} />
      ) : null}
    </div>
  );
}
