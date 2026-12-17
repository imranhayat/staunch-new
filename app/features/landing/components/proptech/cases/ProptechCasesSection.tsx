import { Appear } from '@/shared/motion/reveal';
import { RecedeStack } from '@/shared/motion/scroll';

import { PROPTECH_CASES_COPY, PROPTECH_PAGE_CASES } from '../../../proptech-content';
import { CaseStudyCard } from '../../industry/CaseStudyCard';
import { caseStickyTop } from '../../industry/IndustryShell';

const TITLE_ID = 'proptech-case-studies-title';

export function ProptechCasesSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="relative isolate overflow-x-clip bg-white px-4 pt-12 pb-16 md:pt-20 md:pb-20"
      data-nav-tone="on-light"
      id="proptech-case-studies"
    >
      <div className="mx-auto mb-10 flex max-w-200 flex-col items-center gap-4 text-center md:mb-16">
        <Appear
          as="p"
          className="font-sans text-body-base font-medium text-primary"
          preset="fade"
          trigger="in-view"
        >
          {PROPTECH_CASES_COPY.eyebrow}
        </Appear>
        <Appear
          as="h2"
          className="font-display text-display-sm font-medium text-neutral-2200 md:text-display-lg md:tracking-tighter"
          delay={0.08}
          id={TITLE_ID}
          preset="lift"
          trigger="in-view"
        >
          {PROPTECH_CASES_COPY.title}
        </Appear>
      </div>
      <RecedeStack
        className="relative z-10 mx-auto flex w-full max-w-338 flex-col gap-10"
        items={PROPTECH_PAGE_CASES.map((study) => ({
          content: <CaseStudyCard study={study} />,
          id: study.id,
        }))}
        stickyTop={caseStickyTop}
        veilClassName="rounded-5xl"
      />
    </section>
  );
}
