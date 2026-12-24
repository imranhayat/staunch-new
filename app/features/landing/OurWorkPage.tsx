import { SubpageHeader } from '@/shared/site';

import { ALL_CASE_STUDY_CARDS } from './case-studies';
import { CaseStudyCard } from './components/industry/CaseStudyCard';
import { OUR_WORK_COPY } from './our-work-content';

export function OurWorkPage() {
  return (
    <>
      <SubpageHeader title={OUR_WORK_COPY.title}>
        <p className="max-w-185 text-heading-sm text-neutral-300 md:text-lead">
          {OUR_WORK_COPY.description}
        </p>
      </SubpageHeader>
      <section
        aria-label="Case studies"
        className="relative isolate overflow-x-clip bg-black pb-16 text-white md:pb-20"
      >
        <ul className="relative z-10 mx-auto flex w-full max-w-338 list-none flex-col gap-10 px-4">
          {ALL_CASE_STUDY_CARDS.map((study, position) => (
            <li key={study.id}>
              <CaseStudyCard headingAs="h2" priority={position === 0} study={study} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
