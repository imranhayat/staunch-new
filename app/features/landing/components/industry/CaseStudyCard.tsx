import { useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';
import { GrowIn } from '@/shared/motion/reveal';

import { CASE_STUDY_CTA_LABEL } from '../../industry-content';
import type { CaseStudy } from '../../industry-types';
import { CaseRibbons } from './CaseRibbons';
import { TagPill } from './TagPill';

interface CaseStudyCardProps {
  study: CaseStudy;
}

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  const dark = study.tone === 'dark';
  const external = /^https?:\/\//.test(study.href);
  const ref = useRef<HTMLElement>(null);

  return (
    <article
      ref={ref}
      aria-labelledby={`case-${study.id}`}
      className={cn(
        'group relative isolate flex h-full min-h-170 flex-col justify-between overflow-hidden rounded-5xl px-6 pt-8 pb-8 md:min-h-206 md:px-10 md:pt-12 md:pb-14 lg:px-16 lg:pt-16 lg:pb-20 transition-shadow duration-300 focus-within:shadow-focus motion-reduce:transition-none',
        study.surfaceClassName ?? 'bg-neutral-2050',
      )}
    >
      {study.art === 'ribbons' ? <CaseRibbons /> : null}
      <img
        alt=""
        aria-hidden
        className={cn(
          'absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none',
          study.bgClassName,
        )}
        height={study.bgHeight}
        loading="lazy"
        src={study.bgSrc}
        width={study.bgWidth}
      />
      {study.blurClassName ? (
        <span aria-hidden className={cn('absolute inset-0 -z-10', study.blurClassName)} />
      ) : null}
      <GrowIn
        aria-hidden
        amount={0.55}
        className={cn(
          'absolute inset-0 -z-10 origin-bottom-left',
          !study.overlayGradient && 'bg-linear-to-r to-transparent to-[58%]',
          study.overlayClassName,
        )}
        duration={1.4}
        from={{ opacity: 0.2, scale: 0.75 }}
        once={false}
        style={study.overlayGradient ? { backgroundImage: study.overlayGradient } : undefined}
        to={{ opacity: 1, scale: 1.45 }}
        watch={ref}
      />
      <span
        aria-hidden
        className={cn(
          'absolute inset-0 -z-10 bg-linear-to-t via-[55%] to-transparent to-[85%] lg:hidden',
          dark ? 'from-white/95 via-white/85' : 'from-neutral-2050/95 via-neutral-2050/85',
        )}
      />
      <img
        alt={study.logo.alt}
        className={cn('max-w-[60%] object-contain object-left', study.logo.className)}
        height={study.logo.height}
        loading="lazy"
        src={study.logo.src}
        style={{ height: study.logo.height, width: study.logo.width }}
        width={study.logo.width}
      />
      <div
        className={cn(
          'flex max-w-126 flex-col',
          dark ? 'text-neutral-2200' : 'text-fg-inverse',
          study.contentClassName,
        )}
      >
        <div className="flex flex-wrap gap-2 md:w-max md:max-w-160">
          <TagPill className={cn(study.tagAccentClassName, 'text-fg-inverse')}>
            {study.industry}
          </TagPill>
          {study.tags.map((tag, position) => (
            <TagPill className={study.tagClassName} key={`${tag}-${position}`}>
              {tag}
            </TagPill>
          ))}
        </div>
        <h3
          className="mt-8 font-display text-display-md md:mt-10 font-medium tracking-tighter md:text-display-lg md:leading-16"
          id={`case-${study.id}`}
        >
          {study.title}
        </h3>
        <p
          className={cn(
            'mt-2 font-display text-heading-lg tracking-tight max-sm:text-heading-md max-sm:leading-7 md:leading-8',
            dark ? 'text-neutral-2200/70' : 'text-fg-inverse/70',
          )}
        >
          {study.subtitle}
        </p>
        <p className="mt-5 text-lead md:mt-6">{study.description}</p>
        <div className="mt-8 md:mt-10">
          <CtaButton
            aria-label={`${CASE_STUDY_CTA_LABEL}: ${study.title}`}
            className={cn(
              'text-body-lg [--_h:var(--size-control-lg)] [--_px:--spacing(6)]',
              dark && '[--_bd:color-mix(in_srgb,var(--color-neutral-2200)_15%,transparent)]',
            )}
            href={study.href}
            rel={external ? 'noopener noreferrer' : undefined}
            target={external ? '_blank' : undefined}
            size="md"
            variant="site-white"
          >
            {CASE_STUDY_CTA_LABEL}
          </CtaButton>
        </div>
      </div>
    </article>
  );
}
