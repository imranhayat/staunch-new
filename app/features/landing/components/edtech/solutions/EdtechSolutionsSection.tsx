import { Appear } from '@/shared/motion/reveal';

import { EDTECH_SOLUTIONS, EDTECH_SOLUTIONS_COPY } from '../../../edtech-content';
import { EdtechSolutionCard } from './EdtechSolutionCard';

const TITLE_ID = 'edtech-solutions-title';
const { ai, crm, lms, mentorship, mobile, testPrep } = EDTECH_SOLUTIONS;

/** Two bands of cards: a tall card beside two stacked ones, then the same mirrored. */
export function EdtechSolutionsSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-black px-4 py-16 text-fg-inverse md:px-6 md:py-25"
      id="edtech-solutions"
    >
      <div className="mx-auto flex max-w-290 flex-col items-center gap-14 md:gap-18">
        <div className="flex max-w-170 flex-col items-center gap-4 text-center">
          <Appear
            as="h2"
            className="font-display text-display-sm font-medium md:text-display-lg"
            id={TITLE_ID}
            preset="lift"
            trigger="in-view"
          >
            {EDTECH_SOLUTIONS_COPY.title}
          </Appear>
          <Appear
            as="p"
            className="font-sans text-body-lg font-medium text-neutral-300"
            delay={0.08}
            preset="lift"
            trigger="in-view"
          >
            {EDTECH_SOLUTIONS_COPY.description}
          </Appear>
        </div>
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 xl:flex xl:flex-col">
          <div className="contents xl:grid xl:grid-cols-[475fr_670fr] xl:gap-4">
            <EdtechSolutionCard className="xl:aspect-475/749" solution={mentorship} />
            <div className="contents xl:flex xl:flex-col xl:gap-4">
              <EdtechSolutionCard className="xl:flex-380" delay={0.08} solution={ai} />
              <EdtechSolutionCard className="xl:flex-348" delay={0.16} solution={testPrep} />
            </div>
          </div>
          <div className="contents xl:grid xl:grid-cols-[670fr_475fr] xl:gap-4">
            <div className="contents xl:flex xl:flex-col xl:gap-4">
              <EdtechSolutionCard className="xl:flex-380" solution={crm} />
              <EdtechSolutionCard className="xl:flex-348" delay={0.08} solution={mobile} />
            </div>
            <EdtechSolutionCard className="xl:aspect-475/749" delay={0.16} solution={lms} />
          </div>
        </div>
      </div>
    </section>
  );
}
