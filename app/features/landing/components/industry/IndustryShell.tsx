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

const ctaSizeClass = 'text-site-label [--_h:48px] [--_px:24px]';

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
      className="relative isolate overflow-x-clip bg-site-surface-dark pb-16 text-fg-inverse md:pb-[100px]"
      id={id}
      ref={sectionRef}
    >
      <GrowIn
        aria-hidden
        className={cn(
          'absolute inset-x-0 top-0 -z-10 h-[700px] origin-top bg-site-glow',
          glowClassName,
        )}
        watch={sectionRef}
      />
      <div className="px-4 pt-16 text-center md:pt-[100px]">
        <h2
          className="font-site-heading text-site-display-sm font-medium tracking-[-1px] md:text-site-display md:leading-16"
          id={`${id}-title`}
        >
          {title}
        </h2>
        <p
          className={cn(
            'mx-auto mt-6 max-w-[1140px] text-site-body-lg md:text-site-lead',
            descriptionClassName,
          )}
        >
          {description}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <CtaButton
            className={ctaSizeClass}
            href={INDUSTRY_CTAS.book.href}
            size="md"
            variant="site-white"
          >
            {INDUSTRY_CTAS.book.label}
          </CtaButton>
          <CtaButton
            className={cn(ctaSizeClass, 'border-transparent [--_bg:var(--color-site-glass-20)]')}
            href={INDUSTRY_CTAS.learn.href}
            size="md"
            variant="site-glass"
          >
            {INDUSTRY_CTAS.learn.label}
          </CtaButton>
        </div>
      </div>
      <div aria-hidden className={cn('relative mx-auto w-full max-w-[1440px]', artClassName)}>
        {art}
      </div>
      <div className="relative z-10 mx-auto w-full max-w-[1193px] px-4">{cards}</div>
      <RecedeStack
        className={cn(
          'relative z-10 mx-auto mt-16 flex w-full max-w-[1350px] flex-col gap-10 px-4',
          casesClassName ?? 'md:mt-[212px]',
        )}
        items={cases.map((study) => ({ content: <CaseStudyCard study={study} />, id: study.id }))}
        stickyTop={caseStickyTop}
        veilClassName="rounded-site-frame"
      />
    </section>
  );
}
