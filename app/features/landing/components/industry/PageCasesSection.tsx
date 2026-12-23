import { Appear } from '@/shared/motion/reveal';
import { RecedeStack } from '@/shared/motion/scroll';

import type { CaseStudy } from '../../industry-types';
import { CaseStudyCard } from './CaseStudyCard';
import { caseStickyTop } from './IndustryShell';

interface PageCasesSectionProps {
  cases: readonly CaseStudy[];
  /** Small violet line above the heading. */
  eyebrow?: string;
  /** Prefix of the section id and its heading id: `<id>-title`. */
  id: string;
  title: string;
}

/** The case study cards of an industry page: a heading over a stack that recedes as the next card arrives. */
export function PageCasesSection({ cases, eyebrow, id, title }: PageCasesSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      aria-labelledby={titleId}
      className="relative isolate overflow-x-clip bg-white px-4 pt-12 pb-16 dark:bg-neutral-2200 md:pt-20 md:pb-20"
      data-nav-tone="on-light"
      id={id}
    >
      <div className="mx-auto mb-10 flex max-w-200 flex-col items-center gap-4 text-center md:mb-16">
        {eyebrow ? (
          <Appear
            as="p"
            className="font-sans text-body-base font-medium text-primary"
            preset="fade"
            trigger="in-view"
          >
            {eyebrow}
          </Appear>
        ) : null}
        <Appear
          as="h2"
          className="font-display text-display-sm font-medium text-neutral-2200 dark:text-white md:text-display-lg md:tracking-tighter"
          delay={eyebrow ? 0.08 : 0}
          id={titleId}
          preset="lift"
          trigger="in-view"
        >
          {title}
        </Appear>
      </div>
      <RecedeStack
        className="relative z-10 mx-auto flex w-full max-w-338 flex-col gap-10"
        items={cases.map((study) => ({
          content: <CaseStudyCard study={study} />,
          id: study.id,
        }))}
        stickyTop={caseStickyTop}
        veilClassName="rounded-5xl"
      />
    </section>
  );
}
