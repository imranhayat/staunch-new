import { Appear } from '@/shared/motion/reveal';
import { RecedeStack } from '@/shared/motion/scroll';

import { AI_CASES, AI_CASES_COPY } from '../../../ai-cases-content';
import { CaseStudyCard } from '../../industry/CaseStudyCard';
import { caseStickyTop } from '../../industry/IndustryShell';

const TITLE_ID = 'ai-case-studies-title';

export function AiCasesSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="relative isolate overflow-x-clip bg-black pt-16 pb-16 text-fg-inverse md:pt-20 md:pb-20"
      id="ai-case-studies"
    >
      <div className="mx-auto flex max-w-224 flex-col items-center gap-4 px-4 text-center">
        <Appear
          as="h2"
          className="font-display text-display-md font-medium tracking-tighter md:text-display-lg md:leading-16"
          id={TITLE_ID}
          preset="lift"
          trigger="in-view"
        >
          {AI_CASES_COPY.title}
        </Appear>
        <Appear
          as="p"
          className="max-w-185 text-heading-sm text-neutral-300 md:text-lead"
          delay={0.1}
          preset="lift"
          trigger="in-view"
        >
          {AI_CASES_COPY.description}
        </Appear>
      </div>
      <RecedeStack
        className="relative z-10 mx-auto mt-10 flex w-full max-w-338 flex-col gap-10 px-4 md:mt-20"
        items={AI_CASES.map((study) => ({
          content: <CaseStudyCard study={study} />,
          id: study.id,
        }))}
        stickyTop={caseStickyTop}
        veilClassName="rounded-5xl"
      />
    </section>
  );
}
