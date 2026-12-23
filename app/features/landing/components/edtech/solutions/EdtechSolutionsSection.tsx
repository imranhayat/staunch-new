import { Appear } from '@/shared/motion/reveal';

import { EDTECH_SOLUTIONS, EDTECH_SOLUTIONS_COPY } from '../../../edtech-content';
import { EdtechSolutionCard } from './EdtechSolutionCard';

const TITLE_ID = 'edtech-solutions-title';
const { ai, crm, lms, mentorship, mobile, studentInfo, testPrep, virtualLearning } =
  EDTECH_SOLUTIONS;

/** Three bands of cards: a tall card beside two stacked ones, the same mirrored, then two wide cards. */
export function EdtechSolutionsSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-black px-4 py-16 text-fg-inverse md:px-6 md:py-20"
      id="edtech-solutions"
    >
      <div className="mx-auto flex max-w-290 flex-col items-center gap-14 md:gap-16">
        <div className="flex w-full flex-col items-center gap-2 text-center">
          <Appear
            as="h2"
            className="max-w-204 font-display text-display-sm font-medium md:text-display-lg"
            id={TITLE_ID}
            preset="lift"
            trigger="in-view"
          >
            {EDTECH_SOLUTIONS_COPY.title}
          </Appear>
          <Appear
            as="p"
            className="max-w-162 font-sans text-body-lg font-medium text-neutral-300"
            delay={0.08}
            preset="lift"
            trigger="in-view"
          >
            {EDTECH_SOLUTIONS_COPY.description}
          </Appear>
        </div>
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 xl:flex xl:flex-col">
          <div className="contents xl:grid xl:grid-cols-[475fr_670fr] xl:items-start xl:gap-4">
            <EdtechSolutionCard className="xl:aspect-475/749" solution={mentorship} />
            <div className="contents xl:flex xl:flex-col xl:gap-4">
              <EdtechSolutionCard className="xl:h-95" delay={0.08} solution={ai} />
              <EdtechSolutionCard className="xl:h-87" delay={0.16} solution={testPrep} />
            </div>
          </div>
          <div className="contents xl:grid xl:grid-cols-[670fr_475fr] xl:items-start xl:gap-4">
            <div className="contents xl:flex xl:flex-col xl:gap-4">
              <EdtechSolutionCard className="xl:h-95" solution={crm} />
              <EdtechSolutionCard className="xl:h-87" delay={0.08} solution={mobile} />
            </div>
            <EdtechSolutionCard className="xl:aspect-475/749" delay={0.16} solution={lms} />
          </div>
          <div className="contents xl:grid xl:grid-cols-2 xl:gap-4">
            <EdtechSolutionCard className="xl:h-70" solution={studentInfo} />
            <EdtechSolutionCard className="xl:h-70" delay={0.08} solution={virtualLearning} />
          </div>
        </div>
      </div>
    </section>
  );
}
