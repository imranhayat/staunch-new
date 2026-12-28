import { cn } from '@/shared/lib/utils';
import { ScrollRows } from '@/shared/motion/scroll/scroll-rows';

import { CaseContainer } from './CaseContainer';
import { CaseImg } from './CaseImg';
import { CaseSectionHeading } from './CaseSectionHeading';
import type { CaseImage } from './types';

export type ChallengeRow = {
  body: string;
  image: CaseImage;
  lead: string;
  /** Classes for this row's list item, e.g. a minimum height. */
  className?: string;
};

export type ChallengeRowsProps = {
  title?: string;
  intro: string;
  rows: readonly ChallengeRow[];
  /** `landscape` frames the pictures 1.2:1 and bleeds left; `portrait` is a tall 541:767 frame. */
  frame?: 'landscape' | 'portrait';
  /** Overrides the space under the heading (default: 36px portrait, 80px landscape). */
  headingClassName?: string;
  /** CSS colour of each row's opening words. */
  leadColor?: string;
  className?: string;
};

/** The Challenge: pinned numbered list, rows fill word by word and the picture beside them follows. */
export function ChallengeRows({
  className,
  frame = 'landscape',
  headingClassName,
  intro,
  leadColor,
  rows,
  title = 'The Challenge',
}: ChallengeRowsProps) {
  return (
    <section
      className={cn(
        'bg-black pt-(--section-gap) pb-0 text-white [&_[data-accordion-row]:last-child]:border-b-0',
        className,
      )}
    >
      <CaseContainer>
        <ScrollRows
          frameAlign={frame === 'portrait' ? 'start' : 'center'}
          gridClassName={cn('900:mx-0', frame === 'portrait' && 'pt-7')}
          frameClassName={
            frame === 'landscape'
              ? 'w-[calc(100%+--spacing(12))] -ml-12'
              : 'aspect-[541/767] w-full'
          }
          heading={
            <CaseSectionHeading
              className={headingClassName ?? (frame === 'portrait' ? 'mb-9' : 'mb-20')}
              intro={intro}
              title={title}
            />
          }
          leadColor={leadColor}
          listClassName={frame === 'portrait' ? 'gap-14 900:pt-18' : undefined}
          rows={rows.map((row, index) => ({
            body: row.body,
            className: row.className,
            id: row.lead,
            image: (
              <CaseImg
                className="absolute inset-0 size-full object-cover"
                image={row.image}
                priority={index === 0}
              />
            ),
            label: String(index + 1).padStart(2, '0'),
            lead: row.lead,
          }))}
        />
      </CaseContainer>
    </section>
  );
}
