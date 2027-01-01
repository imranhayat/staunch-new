import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { Appear } from '@/shared/motion/reveal';

import type { CaseStudy } from '../../industry-types';
import { CaseStudyStack } from './CaseStudyStack';

interface PageCasesSectionProps {
  /** Buttons under the heading. */
  actions?: ReactNode;
  cases: readonly CaseStudy[];
  /** Merged over the section's own classes, e.g. to set its outer spacing from the page. */
  className?: string;
  /** Small violet line above the heading. */
  eyebrow?: string;
  /** Prefix of the section id and its heading id: `<id>-title`. */
  id: string;
  /** The service pages: more room under the heading, and phone covers that leave the text clear of the screens. */
  serviceLayout?: boolean;
  title: string;
}

/** The case study cards of an industry page: a heading over a stack that recedes as the next card arrives. */
export function PageCasesSection({
  actions,
  cases,
  className,
  eyebrow,
  id,
  serviceLayout,
  title,
}: PageCasesSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'relative isolate overflow-x-clip bg-white px-(--page-gutter) py-(--section-gap) dark:bg-neutral-2200',
        className,
      )}
      data-nav-tone="on-light"
      id={id}
    >
      <div
        className={cn(
          'mx-auto mb-10 flex max-w-200 flex-col items-center gap-4 text-center md:mb-16',
          serviceLayout && 'gap-8',
        )}
      >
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
          className="text-h2 font-medium text-neutral-2200 dark:text-white"
          delay={eyebrow ? 0.08 : 0}
          id={titleId}
          preset="lift"
          trigger="in-view"
        >
          {title}
        </Appear>
        {actions ? (
          <Appear
            className="flex flex-wrap justify-center gap-3"
            delay={0.16}
            preset="lift"
            trigger="in-view"
          >
            {actions}
          </Appear>
        ) : null}
      </div>
      <CaseStudyStack
        cases={cases}
        className="relative z-10 mx-auto flex w-full max-w-content flex-col gap-10"
        shortPhoneArt={serviceLayout}
      />
    </section>
  );
}
