import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';
import { CaseTag } from '@/shared/site/case-study';

import { DARK_LOGO_FILTER } from '../../constants';
import { CASE_STUDY_CTA_LABEL } from '../../industry-content';
import type { CaseStudy } from '../../industry-types';
import { CaseRibbons } from './CaseRibbons';

interface CaseStudyCardProps {
  /** Heading tag for the title: `h2` on a page whose only heading above is the `h1`. */
  headingAs?: 'h2' | 'h3';
  /** The card is the first thing a visitor sees: load its picture right away. */
  priority?: boolean;
  study: CaseStudy;
}

export function CaseStudyCard({ headingAs: Heading = 'h3', priority, study }: CaseStudyCardProps) {
  const dark = study.tone === 'dark';
  const external = /^https?:\/\//.test(study.href);

  return (
    <article
      aria-labelledby={`case-${study.id}`}
      data-nav-tone={dark ? 'on-light' : undefined}
      className={cn(
        'group relative isolate flex h-full min-h-150 flex-col justify-between overflow-hidden rounded-5xl px-5 pt-6 pb-6 md:min-h-170 lg:min-h-206 md:px-10 md:pt-12 md:pb-14 lg:px-16 lg:pt-16 lg:pb-20 transition-shadow duration-300 focus-within:shadow-focus motion-reduce:transition-none',
        dark ? 'bg-white dark:bg-neutral-2200' : 'bg-neutral-2200',
        study.mobileBgClassName && 'max-md:min-h-170',
      )}
    >
      {study.art === 'ribbons' ? <CaseRibbons /> : null}
      <img
        alt=""
        aria-hidden
        className={cn(
          'absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none',
          study.bgClassName,
          study.mobileBgClassName,
        )}
        fetchPriority={priority ? 'high' : undefined}
        height={study.bgHeight}
        loading={priority ? 'eager' : 'lazy'}
        src={study.bgSrc}
        width={study.bgWidth}
      />
      {/* Frosted layer over the photo, strongest behind the text (left on wide screens, bottom on narrow ones), so the copy reads on every cover. */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 backdrop-blur-md mask-[linear-gradient(to_top,black_45%,transparent_85%)] lg:mask-[linear-gradient(to_right,black_30%,transparent_75%)]"
      />
      <span
        aria-hidden
        className={cn(
          'absolute inset-0 -z-10 origin-bottom-left scale-145 bg-linear-to-r to-transparent to-[58%]',
          dark ? 'from-white/40 dark:from-neutral-2200/75' : 'from-neutral-2200/75',
          study.mobileBgClassName && 'max-md:hidden',
        )}
      />
      <span
        aria-hidden
        className={cn(
          'absolute inset-0 -z-10 bg-linear-to-t via-[55%] to-transparent to-[85%] lg:hidden',
          dark
            ? 'from-white/95 via-white/85 dark:from-neutral-2200/95 dark:via-neutral-2200/85'
            : 'from-neutral-2200/95 via-neutral-2200/85',
        )}
      />
      {/* The whole card opens the case study; the button below is the named link for keyboards and screen readers. */}
      <Link
        aria-hidden
        className="absolute inset-0"
        to={study.href}
        rel={external ? 'noopener noreferrer' : undefined}
        tabIndex={-1}
        target={external ? '_blank' : undefined}
      >
        <span className="sr-only">{study.title}</span>
      </Link>
      <img
        alt={study.logo.alt}
        className={cn(
          'max-w-[60%] object-contain object-left',
          dark && DARK_LOGO_FILTER,
          study.logo.className,
        )}
        height={study.logo.height}
        loading="lazy"
        src={study.logo.src}
        style={{ height: study.logo.height, width: study.logo.width }}
        width={study.logo.width}
      />
      <div
        className={cn(
          'pointer-events-none relative flex max-w-126 flex-col [&_a]:pointer-events-auto',
          dark ? 'text-neutral-2200 dark:text-white' : 'text-white',
          study.contentClassName,
        )}
      >
        <div className="flex flex-wrap gap-2 md:w-max md:max-w-160">
          <CaseTag active>{study.industry}</CaseTag>
          {study.tags.map((tag, position) => (
            <CaseTag key={`${tag}-${position}`}>{tag}</CaseTag>
          ))}
        </div>
        <Heading
          className="mt-6 font-display text-heading-xl font-medium tracking-tighter md:mt-10 md:text-display-lg md:leading-16"
          id={`case-${study.id}`}
        >
          {study.title}
        </Heading>
        <p
          className={cn(
            'mt-2 font-display text-heading-lg tracking-tight max-sm:text-heading-md max-sm:leading-7 md:leading-8',
            dark ? 'text-neutral-2200/70 dark:text-white/70' : 'text-white/70',
          )}
        >
          {study.subtitle}
        </p>
        <p className="mt-4 text-body-lg md:mt-6 md:text-lead">{study.description}</p>
        <div className="mt-6 md:mt-10">
          <CtaButton
            aria-label={`${CASE_STUDY_CTA_LABEL}: ${study.title}`}
            className={cn(
              dark && '[--_bd:color-mix(in_srgb,var(--color-neutral-2200)_15%,transparent)]',
            )}
            href={study.href}
            rel={external ? 'noopener noreferrer' : undefined}
            target={external ? '_blank' : undefined}
            size="lg"
            variant="site-white"
          >
            {CASE_STUDY_CTA_LABEL}
          </CtaButton>
        </div>
      </div>
    </article>
  );
}
