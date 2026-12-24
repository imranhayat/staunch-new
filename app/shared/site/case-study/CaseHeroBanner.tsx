import { cn } from '@/shared/lib/utils';
import { Entrance } from '@/shared/motion/reveal/entrance';

import { CaseImg } from './CaseImg';
import { CaseTag } from './CaseTag';
import { GlassSummary, type GlassSummaryProps } from './GlassSummary';
import type { CaseChip, CaseImage } from './types';

export type CaseHeroBannerProps = {
  image: CaseImage;
  /** The client logo at the top left on wide screens. */
  brandLogo?: CaseImage;
  /** A decorative picture stretched over the whole frame, between the main picture and the wash. */
  overlayImage?: CaseImage;
  /** A frosted layer between the picture and the wash (e.g. a backdrop blur masked to one edge). */
  blurClassName?: string;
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
  /** Position of the copy block on wide screens; centred vertically by default. */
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
        'relative flex min-h-155 w-full flex-col overflow-hidden bg-primary-soft dark:bg-neutral-1850 900:block 900:aspect-[2520/1460] 900:min-h-170',
        className,
      )}
    >
      <CaseImg className="absolute inset-0 size-full object-cover" image={image} priority />
      {overlayImage ? (
        <CaseImg
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full object-fill"
          image={overlayImage}
          priority
        />
      ) : null}
      {brandLogo ? (
        <CaseImg
          className="absolute top-29.5 left-[clamp(--spacing(5),4.6vw,--spacing(17))] z-2 hidden h-10 w-auto 900:block"
          image={brandLogo}
          priority
        />
      ) : null}
      {blurClassName ? (
        <div aria-hidden className={cn('pointer-events-none absolute inset-0', blurClassName)} />
      ) : null}
      {overlayClassName ? (
        <div aria-hidden className={cn('pointer-events-none absolute inset-0', overlayClassName)} />
      ) : null}
      <div
        className={cn(
          'relative z-2 mx-5 mt-33 mb-8 flex max-w-140 flex-col items-start 900:absolute 900:inset-x-auto 900:top-1/2 900:m-0 900:left-[clamp(--spacing(5),4.6vw,--spacing(17))] 900:-translate-y-1/2',
          textClassName,
        )}
      >
        <Entrance className="flex flex-wrap gap-3" delayMs={100}>
          {chips.map((chip) => (
            <CaseTag active={chip.active} key={chip.label}>
              {chip.label}
            </CaseTag>
          ))}
        </Entrance>
        <Entrance delayMs={200}>
          <h1
            className={cn(
              'mt-9 mb-0 text-[clamp(--spacing(11),4vw,--spacing(15))] leading-[1.1] font-normal tracking-[-0.03em]',
              titleClassName,
            )}
          >
            {title}
          </h1>
        </Entrance>
        <Entrance delayMs={300}>
          <p
            className={cn(
              'mt-2.5 mb-0 text-[clamp(--spacing(5),1.55vw,--spacing(6))] leading-[1.3] tracking-[-0.015em]',
              subtitleClassName,
            )}
          >
            {subtitle}
          </p>
        </Entrance>
        <Entrance delayMs={400}>
          <p
            className={cn(
              'mt-7 mb-0 max-w-118 text-[clamp(--spacing(4),1.4vw,--spacing(5))] leading-[1.4] tracking-[-0.015em]',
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
