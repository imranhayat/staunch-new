import { SubpageHeader } from '@/shared/site';

import { ALL_CASE_STUDY_CARDS } from './case-studies';
import { CaseStudyCard } from './components/industry/CaseStudyCard';
import { OUR_WORK_COPY } from './our-work-content';

export function OurWorkPage() {
  return (
    <>
      <SubpageHeader title={OUR_WORK_COPY.title}>
        <p className="max-w-[738px] text-site-body-lg text-site-text-light md:text-site-lead">
          {OUR_WORK_COPY.description}
        </p>
      </SubpageHeader>
      <section
        aria-label="Case studies"
        className="relative isolate overflow-x-clip bg-site-bg-dark pb-16 text-fg-inverse md:pb-20"
      >
        <ul className="relative z-10 mx-auto flex w-full max-w-[1350px] list-none flex-col gap-10 px-4">
          {ALL_CASE_STUDY_CARDS.map((study) => (
            <li key={study.id}>
              <CaseStudyCard study={study} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
