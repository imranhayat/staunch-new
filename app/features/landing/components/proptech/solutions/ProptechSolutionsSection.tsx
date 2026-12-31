import { Appear } from '@/shared/motion/reveal';

import { PROPTECH_SOLUTIONS, PROPTECH_SOLUTIONS_COPY } from '../../../proptech-content';
import { SectionIntro } from '../../industry/SectionIntro';
import { SolutionTile } from './SolutionTile';

const TITLE_ID = 'proptech-solutions-title';

export function ProptechSolutionsSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-black px-(--page-gutter) pt-(--section-gap) text-white max-md:pb-12"
      id="proptech-solutions"
    >
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-14 md:gap-18">
        <div className="flex max-w-170 flex-col items-center gap-4 text-center">
          <Appear
            as="p"
            className="rounded-full bg-white-a10 px-2.5 py-1.5 font-sans text-body-sm font-medium tracking-wider text-primary-soft uppercase"
            preset="fade"
            trigger="in-view"
          >
            {PROPTECH_SOLUTIONS_COPY.eyebrow}
          </Appear>
          <SectionIntro
            description={PROPTECH_SOLUTIONS_COPY.description}
            descriptionClassName="font-sans text-body-lg text-white-a70 md:text-heading-md"
            title={PROPTECH_SOLUTIONS_COPY.title}
            titleClassName="text-h2 font-medium max-md:text-[length:min(--spacing(7),calc((100vw-(--spacing(8)))/13))] max-md:whitespace-nowrap"
            titleId={TITLE_ID}
          />
        </div>
        <ul className="grid w-full grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {PROPTECH_SOLUTIONS.map((solution, index) => (
            <SolutionTile index={index} key={solution.id} solution={solution} />
          ))}
        </ul>
      </div>
    </section>
  );
}
