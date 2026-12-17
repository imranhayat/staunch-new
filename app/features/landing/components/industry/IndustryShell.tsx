import { type ReactNode, useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';
import { GrowIn } from '@/shared/motion/reveal';
import { RecedeStack } from '@/shared/motion/scroll';

import { INDUSTRY_CTAS } from '../../industry-content';
import type { CaseStudy } from '../../industry-types';
import { CaseStudyCard } from './CaseStudyCard';

interface IndustryShellProps {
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

/** Each case pins a little lower than the one before, centred in the viewport. */
export const caseStickyTop = (index: number) =>
  `calc(max(24px, (100vh - 825px) / 2) + ${index * 20}px)`;

/** Phones use the small button; from 768px up it grows to the large one. */
const ctaSizeClass = 'md:text-body-lg md:[--_h:var(--size-control-lg)] md:[--_px:--spacing(6)]';

export function IndustryShell({
  art,
  artClassName,
  cards,
  cases,
  casesClassName,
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
      className="relative isolate overflow-x-clip bg-neutral-2050 pb-16 text-fg-inverse md:pb-25"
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
      <div className="px-4 pt-16 text-center md:pt-25">
        <h2
          className="font-display text-display-md font-medium tracking-tighter md:text-display-lg md:leading-16"
          id={`${id}-title`}
        >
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
            className={cn(ctaSizeClass, 'border-transparent [--_bg:var(--color-white-a20)]')}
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
      <div className="relative z-10 mx-auto w-full max-w-298 px-4">{cards}</div>
      <RecedeStack
        className={cn(
          'relative z-10 mx-auto mt-4 flex w-full max-w-338 flex-col gap-4 px-4 md:mt-16 md:gap-10',
          casesClassName ?? 'md:mt-53',
        )}
        items={cases.map((study) => ({ content: <CaseStudyCard study={study} />, id: study.id }))}
        stickyTop={caseStickyTop}
        veilClassName="rounded-5xl"
      />
    </section>
  );
}
