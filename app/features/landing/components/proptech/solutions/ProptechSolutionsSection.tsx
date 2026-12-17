import { Appear } from '@/shared/motion/reveal';

import { PROPTECH_SOLUTIONS, PROPTECH_SOLUTIONS_COPY } from '../../../proptech-content';
import { SolutionTile } from './SolutionTile';

const TITLE_ID = 'proptech-solutions-title';

export function ProptechSolutionsSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-black px-4 py-16 text-fg-inverse md:px-12 md:py-25"
      id="proptech-solutions"
    >
      <div className="mx-auto flex max-w-330 flex-col items-center gap-14 md:gap-18">
        <div className="flex max-w-170 flex-col items-center gap-4 text-center">
          <Appear
            as="p"
            className="rounded-full bg-white-a10 px-2.5 py-1.5 font-sans text-body-sm font-medium tracking-wider text-primary-soft uppercase"
            preset="fade"
            trigger="in-view"
          >
            {PROPTECH_SOLUTIONS_COPY.eyebrow}
          </Appear>
          <Appear
            as="h2"
            className="font-display text-display-sm font-medium md:text-display-lg"
            id={TITLE_ID}
            preset="lift"
            trigger="in-view"
          >
            {PROPTECH_SOLUTIONS_COPY.title}
          </Appear>
          <Appear
            as="p"
            className="font-sans text-body-lg text-white-a70 md:text-heading-md"
            delay={0.08}
            preset="lift"
            trigger="in-view"
          >
            {PROPTECH_SOLUTIONS_COPY.description}
          </Appear>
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
