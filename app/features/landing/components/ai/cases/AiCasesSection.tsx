import { AI_CASES, AI_CASES_COPY } from '../../../ai-cases-content';
import { CaseStudyStack } from '../../industry/CaseStudyStack';
import { SectionIntro } from '../../industry/SectionIntro';

const TITLE_ID = 'ai-case-studies-title';

export function AiCasesSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="relative isolate overflow-x-clip bg-black px-(--page-gutter) py-(--section-gap) text-white"
      id="ai-case-studies"
    >
      <div className="mx-auto flex max-w-224 flex-col items-center gap-4 text-center">
        <SectionIntro
          description={AI_CASES_COPY.description}
          descriptionClassName="max-w-185 text-heading-sm text-neutral-300 md:text-lead"
          descriptionDelay={0.1}
          title={AI_CASES_COPY.title}
          titleClassName="text-h2 font-medium"
          titleId={TITLE_ID}
        />
      </div>
      <CaseStudyStack
        cases={AI_CASES}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-content flex-col gap-10 md:mt-20"
      />
    </section>
  );
}
