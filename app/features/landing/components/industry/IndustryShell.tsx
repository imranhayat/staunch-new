import { type ReactNode, useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';
import { GrowIn } from '@/shared/motion/reveal';

import { INDUSTRY_CTAS } from '../../industry-content';
import type { CaseStudy } from '../../industry-types';
import { CaseStudyStack } from './CaseStudyStack';

interface IndustryShellProps {
  /** Merged over the section's own classes, e.g. `pb-0` when the next section is on the same background. */
  className?: string;
  art: ReactNode;
  artClassName: string;
  cards: ReactNode;
  cases: readonly CaseStudy[];
  casesClassName?: string;
  description: ReactNode;
  descriptionClassName?: string;
  glowClassName: string;
  id: string;
  title: string;
}

/** Phones use the small button; from 768px up it grows to the large one. */
const ctaSizeClass = 'md:text-body-lg md:[--_h:var(--size-control-lg)] md:[--_px:--spacing(6)]';

export function IndustryShell({
  art,
  artClassName,
  cards,
  cases,
  casesClassName,
  className,
  description,
  descriptionClassName,
  glowClassName,
  id,
  title,
}: IndustryShellProps) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      aria-labelledby={`${id}-title`}
      className={cn(
        'relative isolate overflow-x-clip bg-neutral-2200 pb-(--section-gap) text-white',
        className,
      )}
      id={id}
      ref={sectionRef}
    >
      <GrowIn
        aria-hidden
        className={cn(
          'absolute inset-x-0 top-0 -z-10 h-175 origin-top bg-radial-glow',
          glowClassName,
        )}
        watch={sectionRef}
      />
      <div className="px-(--page-gutter) pt-(--section-gap) text-center">
        <h2 className="text-h2 font-medium text-balance" id={`${id}-title`}>
          {title}
        </h2>
        <p
          className={cn(
            'mx-auto mt-6 max-w-285 text-body-lg sm:text-heading-sm md:text-lead',
            descriptionClassName,
          )}
        >
          {description}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 md:mt-10 md:gap-4">
          <CtaButton
            className={ctaSizeClass}
            href={INDUSTRY_CTAS.book.href}
            size="sm"
            variant="site-white"
          >
            {INDUSTRY_CTAS.book.label}
          </CtaButton>
          <CtaButton
            className={ctaSizeClass}
            href={INDUSTRY_CTAS.learn.href}
            size="sm"
            variant="site-glass"
          >
            {INDUSTRY_CTAS.learn.label}
          </CtaButton>
        </div>
      </div>
      <div aria-hidden className={cn('relative mx-auto w-full max-w-360', artClassName)}>
        {art}
      </div>
      <div className="relative z-10 mx-auto w-full max-w-[calc(var(--container-content)+var(--page-gutter)*2)] px-(--page-gutter)">
        {cards}
      </div>
      <h2 className="relative z-10 px-(--page-gutter) pt-16 text-center text-h2 font-medium text-balance md:hidden">
        Our Work
      </h2>
      <CaseStudyStack
        cases={cases}
        className={cn(
          'relative z-10 mx-auto mt-8 flex w-full max-w-[calc(var(--container-content)+var(--page-gutter)*2)] flex-col gap-4 px-(--page-gutter) md:mt-16 md:gap-10',
          casesClassName ?? 'md:mt-53',
        )}
      />
    </section>
  );
}
