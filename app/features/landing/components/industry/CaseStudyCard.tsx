import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';
import { CaseTag } from '@/shared/site/case-study';

import { DARK_LOGO_FILTER } from '../../constants';
import { CASE_STUDY_CTA_LABEL } from '../../industry-content';
import type { CaseStudy } from '../../industry-types';
import { CaseRibbons } from './CaseRibbons';
import { StoreBadges } from './StoreBadges';

interface CaseStudyCardProps {
  /** Heading tag for the title: `h2` on a page whose only heading above is the `h1`. */
  headingAs?: 'h2' | 'h3';
  /** The card is the first thing a visitor sees: load its picture right away. */
  priority?: boolean;
  /** On a phone the cover is a short band at the top and the text starts below it, so the text never covers the screens. */
  shortPhoneArt?: boolean;
  study: CaseStudy;
}

/** The tall cover is 900 x 1720: its top shows the work and its bottom fades into the brand colour behind the white text. */
const PHONE_COVER = { height: 1720, width: 900 } as const;

/** The brand's deep tone deepening down the cover, under the text. */
const PHONE_SCRIM =
  'absolute inset-0 -z-10 md:hidden bg-[linear-gradient(to_bottom,transparent_34%,color-mix(in_srgb,var(--case-tint)_60%,transparent)_46%,color-mix(in_srgb,var(--case-tint)_82%,transparent)_64%,color-mix(in_srgb,var(--case-tint)_92%,transparent))]';

/** A light logo needs a soft shade at the top of the cover to stay readable. */
const PHONE_LOGO_SHADE =
  'bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--case-tint)_72%,transparent),transparent_20%,transparent_34%,color-mix(in_srgb,var(--case-tint)_60%,transparent)_46%,color-mix(in_srgb,var(--case-tint)_82%,transparent)_64%,color-mix(in_srgb,var(--case-tint)_92%,transparent))]';

export function CaseStudyCard({
  headingAs: Heading = 'h3',
  priority,
  shortPhoneArt,
  study,
}: CaseStudyCardProps) {
  const dark = study.tone === 'dark';
  const external = /^https?:\/\//.test(study.href);

  return (
    <article
      aria-labelledby={`case-${study.id}`}
      data-nav-tone={dark ? 'on-light' : undefined}
      className={cn(
        'group relative isolate flex h-full min-h-150 flex-col justify-between overflow-hidden rounded-5xl px-5 pt-6 pb-6 md:min-h-170 lg:min-h-206 md:px-10 md:pt-12 md:pb-14 lg:px-16 lg:pt-16 lg:pb-20 transition-shadow duration-300 focus-within:shadow-focus motion-reduce:transition-none',
        dark ? 'bg-white dark:bg-neutral-2200' : 'bg-neutral-2200',
        'max-md:min-h-150 max-md:bg-(--case-tint)',
        study.tintClassName,
        study.className,
      )}
    >
      {study.art === 'ribbons' ? <CaseRibbons /> : null}
      <img
        alt=""
        aria-hidden
        className={cn(
          'absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none',
          study.bgClassName,
          'max-md:hidden',
        )}
        fetchPriority={priority ? 'high' : undefined}
        height={study.bgHeight}
        loading={priority ? 'eager' : 'lazy'}
        src={study.bgSrc}
        width={study.bgWidth}
      />
      <img
        alt=""
        aria-hidden
        className={cn(
          'absolute -z-20 object-cover object-top md:hidden',
          shortPhoneArt ? 'inset-x-0 top-0 h-170 w-full' : 'inset-0 size-full',
        )}
        height={PHONE_COVER.height}
        loading="lazy"
        src={`/images/landing/case-${study.id}-cover.webp`}
        width={PHONE_COVER.width}
      />
      <span
        aria-hidden
        className={cn(
          'absolute inset-0 -z-10 origin-bottom-left scale-145 bg-linear-to-r via-[30%] to-transparent to-[58%]',
          dark
            ? 'from-white/40 via-white/25 dark:from-neutral-2200/75 dark:via-neutral-2200/60'
            : 'from-neutral-2200/80 via-neutral-2200/60',
          'max-md:hidden',
        )}
      />
      <span
        aria-hidden
        className={cn(
          'absolute inset-0 -z-10 bg-linear-to-t via-[55%] to-transparent to-[85%] lg:hidden',
          'max-md:hidden',
          dark
            ? 'from-white/95 via-white/85 dark:from-neutral-2200/95 dark:via-neutral-2200/85'
            : 'from-neutral-2200/95 via-neutral-2200/85',
          study.fadeClassName,
        )}
      />
      <span aria-hidden className={cn(PHONE_SCRIM, !dark && PHONE_LOGO_SHADE)} />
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
          'max-w-[60%] object-contain object-left max-md:origin-top-left max-md:scale-70',
          dark && [DARK_LOGO_FILTER, 'dark:max-md:invert-0 dark:max-md:hue-rotate-0'],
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
          'max-md:text-white',
          shortPhoneArt && 'max-md:mt-76',
          study.stores && 'md:static',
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
          className={cn(
            'mt-6 font-medium tracking-tighter text-balance md:mt-10',
            Heading === 'h2' ? 'text-h2' : 'text-h4',
          )}
          id={`case-${study.id}`}
        >
          {study.title}
        </Heading>
        <p
          className={cn(
            'mt-2 font-display text-heading-lg tracking-tight max-md:text-heading-sm md:leading-8',
            dark ? 'text-neutral-2200/70 dark:text-white/70' : 'text-white/70',
            'max-md:text-white-a90',
          )}
        >
          {study.subtitle}
        </p>
        <p
          className={cn(
            'mt-4 text-body-lg max-md:text-body-base md:mt-6 md:text-lead',
            'max-md:text-white-a90',
          )}
        >
          {study.description}
        </p>
        {study.stores?.length ? <StoreBadges stores={study.stores} title={study.title} /> : null}
        <div className="mt-6 md:mt-10">
          <CtaButton
            aria-label={`${CASE_STUDY_CTA_LABEL}: ${study.title}`}
            compact
            className={cn(
              'max-md:[--_px:var(--space-16)]',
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
