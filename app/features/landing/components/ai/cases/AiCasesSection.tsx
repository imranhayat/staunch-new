import { AI_CASES, AI_CASES_COPY } from '../../../ai-cases-content';
import { CaseStudyStack } from '../../industry/CaseStudyStack';
import { SectionIntro } from '../../industry/SectionIntro';

const TITLE_ID = 'ai-case-studies-title';

export function AiCasesSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="relative isolate overflow-x-clip bg-black pt-16 pb-16 text-white md:pt-20 md:pb-20"
      id="ai-case-studies"
    >
      <div className="mx-auto flex max-w-224 flex-col items-center gap-4 px-4 text-center">
        <SectionIntro
          description={AI_CASES_COPY.description}
          descriptionClassName="max-w-185 text-heading-sm text-neutral-300 md:text-lead"
          descriptionDelay={0.1}
          title={AI_CASES_COPY.title}
          titleClassName="font-display text-display-md font-medium tracking-tighter md:text-display-lg md:leading-16"
          titleId={TITLE_ID}
        />
      </div>
      <CaseStudyStack
        cases={AI_CASES}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-338 flex-col gap-10 px-4 md:mt-20"
      />
    </section>
  );
}
