import { HEALTHTECH_CASES_COPY } from '../../../healthtech-content';
import { HEALTHTECH_CASES } from '../../../industry-content';
import { CaseStudyStack } from '../../industry/CaseStudyStack';

const TITLE_ID = 'healthtech-case-studies-title';

export function HealthtechCasesSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="relative isolate overflow-x-clip bg-white px-4 pt-12 pb-16 dark:bg-neutral-2200 md:pt-25 md:pb-20"
      id="healthtech-case-studies"
    >
      <h2 className="sr-only" id={TITLE_ID}>
        {HEALTHTECH_CASES_COPY.title}
      </h2>
      <CaseStudyStack
        cases={HEALTHTECH_CASES}
        className="relative z-10 mx-auto flex w-full max-w-338 flex-col gap-10"
      />
    </section>
  );
}
