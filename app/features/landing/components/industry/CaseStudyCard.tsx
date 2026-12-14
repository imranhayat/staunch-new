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
        'group relative isolate flex h-full min-h-[680px] flex-col justify-between overflow-hidden rounded-site-frame px-6 pt-8 pb-8 md:min-h-[825px] md:px-10 md:pt-12 md:pb-14 lg:px-16 lg:pt-[64px] lg:pb-20 transition-shadow duration-300 focus-within:shadow-site-focus-ring motion-reduce:transition-none',
        study.surfaceClassName ?? 'bg-site-surface-dark',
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
          dark
            ? 'from-site-bg-light/95 via-site-bg-light/85'
            : 'from-site-surface-dark/95 via-site-surface-dark/85',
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
          'flex max-w-[502px] flex-col',
          dark ? 'text-site-text-dark' : 'text-fg-inverse',
          study.contentClassName,
        )}
      >
        <div className="flex flex-wrap gap-2 md:w-max md:max-w-[640px]">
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
          className="mt-8 font-site-heading text-site-display-sm md:mt-10 font-medium tracking-[-1px] md:text-site-display md:leading-16"
          id={`case-${study.id}`}
        >
          {study.title}
        </h3>
        <p
          className={cn(
            'mt-2 font-site-heading text-site-heading-md tracking-[-0.25px] max-sm:text-xl max-sm:leading-7 md:leading-8',
            dark ? 'text-site-text-dark/70' : 'text-fg-inverse/70',
          )}
        >
          {study.subtitle}
        </p>
        <p className="mt-5 text-site-lead md:mt-6">{study.description}</p>
        <div className="mt-8 md:mt-10">
          <CtaButton
            aria-label={`${CASE_STUDY_CTA_LABEL}: ${study.title}`}
            className={cn(
              'text-site-label [--_h:48px] [--_px:24px]',
              dark && '[--_bd:color-mix(in_srgb,var(--color-site-text-dark)_15%,transparent)]',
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
