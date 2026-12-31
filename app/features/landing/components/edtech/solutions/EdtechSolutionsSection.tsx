import { EDTECH_SOLUTIONS, EDTECH_SOLUTIONS_COPY } from '../../../edtech-content';
import { SectionIntro } from '../../industry/SectionIntro';
import { EdtechSolutionCard } from './EdtechSolutionCard';

const TITLE_ID = 'edtech-solutions-title';
const { ai, crm, lms, mentorship, mobile, studentInfo, testPrep, virtualLearning } =
  EDTECH_SOLUTIONS;

/** Three bands of cards: a tall card beside two stacked ones, the same mirrored, then two wide cards. */
export function EdtechSolutionsSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-black px-(--page-gutter) py-(--section-gap) text-white"
      id="edtech-solutions"
    >
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-14 md:gap-16">
        <div className="flex w-full flex-col items-center gap-2 text-center">
          <SectionIntro
            description={EDTECH_SOLUTIONS_COPY.description}
            descriptionClassName="max-w-162 font-sans text-body-lg font-medium text-neutral-300"
            title={EDTECH_SOLUTIONS_COPY.title}
            titleClassName="max-w-204 text-h2 font-medium max-md:text-[length:min(--spacing(7),calc((100vw-(--spacing(8)))/13))] max-md:whitespace-nowrap"
            titleId={TITLE_ID}
          />
        </div>
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 xl:flex xl:flex-col">
          <div className="contents xl:grid xl:grid-cols-[475fr_670fr] xl:items-stretch xl:gap-4">
            <EdtechSolutionCard solution={mentorship} />
            <div className="contents xl:flex xl:flex-col xl:gap-4">
              <EdtechSolutionCard className="xl:h-95" delay={0.08} solution={ai} />
              <EdtechSolutionCard className="xl:h-87" delay={0.16} solution={testPrep} />
            </div>
          </div>
          <div className="contents xl:grid xl:grid-cols-[670fr_475fr] xl:items-stretch xl:gap-4">
            <div className="contents xl:flex xl:flex-col xl:gap-4">
              <EdtechSolutionCard className="xl:h-95" solution={crm} />
              <EdtechSolutionCard className="xl:h-87" delay={0.08} solution={mobile} />
            </div>
            <EdtechSolutionCard delay={0.16} solution={lms} />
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
