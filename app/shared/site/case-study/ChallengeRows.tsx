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
  className?: string;
};

/** The Challenge: pinned numbered list, rows fill word by word and the picture beside them follows. */
export function ChallengeRows({
  className,
  frame = 'landscape',
  intro,
  rows,
  title = 'The Challenge',
}: ChallengeRowsProps) {
  return (
    <section className={cn('bg-site-bg-dark pt-[130px] pb-[30px] text-site-bg-light', className)}>
      <CaseContainer>
        <ScrollRows
          frameAlign={frame === 'portrait' ? 'start' : 'center'}
          gridClassName={frame === 'portrait' ? 'pt-[29px]' : undefined}
          frameClassName={
            frame === 'landscape' ? 'w-[calc(100%+48px)] -ml-12' : 'aspect-[541/767] w-full'
          }
          heading={
            <CaseSectionHeading
              className={frame === 'portrait' ? 'mb-9' : 'mb-20'}
              intro={intro}
              title={title}
            />
          }
          listClassName={frame === 'portrait' ? 'gap-[57px] min-[900px]:pt-[70px]' : undefined}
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
