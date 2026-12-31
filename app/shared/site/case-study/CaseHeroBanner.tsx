import { cn } from '@/shared/lib/utils';
import { Entrance } from '@/shared/motion/reveal/entrance';

import { CaseImg } from './CaseImg';
import { CaseTag } from './CaseTag';
import { GlassSummary, type GlassSummaryProps } from './GlassSummary';
import type { CaseChip, CaseImage } from './types';

/**
 * The hero picture. Below 640px it sits under the copy, shown in full and fading in from the top. From 640 to 1023px it
 * is also shown in full (never cropped), anchored to the bottom of the hero; from 1024px it fills the frame.
 * `imageClassName` can change the position with `sm:object-*`.
 */
const IMAGE_CLASS = cn(
  'absolute inset-0 size-full object-cover object-[80%_100%] sm:object-left',
  'max-sm:static max-sm:order-2 max-sm:mt-6 max-sm:object-[80%_100%]! max-sm:h-auto max-sm:mask-[linear-gradient(transparent,black_20%)]',
  'sm:max-lg:top-auto sm:max-lg:bottom-0 sm:max-lg:h-auto sm:max-lg:mask-[linear-gradient(transparent,black_18%)]',
);

export type CaseHeroBannerProps = {
  image: CaseImage;
  /** The client logo at the top left on wide screens. */
  brandLogo?: CaseImage;
  /** A decorative picture stretched over the whole frame, between the main picture and the wash. */
  overlayImage?: CaseImage;
  /** A frosted layer between the picture and the wash (e.g. a backdrop blur masked to one edge). */
  blurClassName?: string;
  /** Extra classes for the main picture, e.g. another `sm:object-*` position. */
  imageClassName?: string;
  /** Classes for the row of tag chips and for each chip. */
  /** Gradient over the picture (e.g. a left-to-right wash). */
  overlayClassName?: string;
  chips: readonly CaseChip[];
  title: string;
  titleClassName?: string;
  subtitle: string;
  subtitleClassName?: string;
  blurb: string;
  blurbClassName?: string;
  /** The frosted pill under the copy; leave out for none. */
  summary?: Omit<GlassSummaryProps, 'className'> & { className?: string };
  /** Position of the copy block on wide screens; starts at the hero gap from the top by default. */
  textClassName?: string;
  className?: string;
};

/**
 * Full-bleed case study hero: picture, tag chips, name, one-liner and a frosted summary pill. The copy rises in one line
 * after another (100ms apart); the pill follows.
 */
export function CaseHeroBanner({
  blurb,
  brandLogo,
  blurbClassName,
  blurClassName,
  chips,
  className,
  image,
  imageClassName,
  overlayClassName,
  overlayImage,
  subtitle,
  subtitleClassName,
  summary,
  textClassName,
  title,
  titleClassName,
}: CaseHeroBannerProps) {
  return (
    <header
      data-nav-tone="on-light"
      data-nav-tone-stays-light
      className={cn(
        'relative flex min-h-155 w-full flex-col overflow-hidden bg-primary-soft dark:bg-neutral-1850 max-sm:min-h-0 900:block 900:aspect-[2520/1460] 900:min-h-170',
        className,
      )}
    >
      <CaseImg className={cn(IMAGE_CLASS, imageClassName)} image={image} priority />
      {overlayImage ? (
        <CaseImg
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full object-fill max-sm:hidden"
          image={overlayImage}
          priority
        />
      ) : null}
      {brandLogo ? (
        <CaseImg
          className="absolute top-(--hero-top) left-(--nav-text-inset) z-2 mt-8 hidden h-10 w-auto 900:block 1200:mt-16"
          image={brandLogo}
          priority
        />
      ) : null}
      {blurClassName ? (
        <div
          aria-hidden
          className={cn('pointer-events-none absolute inset-0 max-sm:hidden', blurClassName)}
        />
      ) : null}
      {overlayClassName ? (
        <div
          aria-hidden
          className={cn('pointer-events-none absolute inset-0 max-sm:hidden', overlayClassName)}
        />
      ) : null}
      <div
        className={cn(
          'relative z-2 mx-5 mt-(--hero-top) sm:max-900:mr-(--page-gutter) sm:max-900:ml-(--nav-text-inset) mb-8 flex max-w-140 flex-col items-start max-sm:order-1 max-sm:mb-0 sm:w-[calc(50%-var(--page-gutter)-(--spacing(8)))] sm:max-w-[calc(50%-var(--page-gutter)-(--spacing(8)))] sm:[&_div]:max-w-none sm:[&_p]:max-w-none 900:absolute 900:left-(--nav-text-inset) 900:m-0 900:mt-8 1200:mt-16',
          brandLogo ? '900:top-[calc(var(--hero-top)+--spacing(18))]' : '900:top-(--hero-top)',
          textClassName,
        )}
      >
        <Entrance className="flex flex-wrap gap-2" delayMs={100}>
          {chips.map((chip) => (
            <CaseTag active={chip.active} key={chip.label}>
              {chip.label}
            </CaseTag>
          ))}
        </Entrance>
        <Entrance delayMs={200}>
          <h1
            className={cn(
              'mt-4 mb-0 text-h1 lg:mt-6 font-normal tracking-[-0.03em] wrap-break-word',
              titleClassName,
            )}
          >
            {title}
          </h1>
        </Entrance>
        <Entrance delayMs={300}>
          <p
            className={cn(
              'mt-2 mb-0 text-[clamp(--spacing(5),1.55vw,--spacing(6))] leading-[1.3] tracking-[-0.015em]',
              subtitleClassName,
            )}
          >
            {subtitle}
          </p>
        </Entrance>
        <Entrance delayMs={400}>
          <p
            className={cn(
              'mt-3 mb-0 max-w-118 text-[clamp(--spacing(4),1.4vw,--spacing(5))] leading-[1.4] tracking-[-0.015em] sm:mt-4 lg:mt-5',
              blurbClassName,
            )}
          >
            {blurb}
          </p>
        </Entrance>
      </div>
      {summary ? <GlassSummary {...summary} /> : null}
    </header>
  );
}
