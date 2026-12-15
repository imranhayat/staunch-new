import { cn } from '@/shared/lib/utils';
import { Entrance } from '@/shared/motion/reveal/entrance';

import { CaseImg } from './CaseImg';
import { GlassSummary, type GlassSummaryProps } from './GlassSummary';
import type { CaseChip, CaseImage } from './types';

export type CaseHeroBannerProps = {
  image: CaseImage;
  /** Gradient over the picture (e.g. a left-to-right wash). */
  overlayClassName?: string;
  chips: readonly CaseChip[];
  title: string;
  titleClassName?: string;
  subtitle: string;
  subtitleClassName?: string;
  blurb: string;
  blurbClassName?: string;
  summary: Omit<GlassSummaryProps, 'className'> & { className?: string };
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
  blurbClassName,
  chips,
  className,
  image,
  overlayClassName,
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
      className={cn(
        'relative flex min-h-[620px] w-full flex-col overflow-hidden bg-site-brand-light min-[900px]:block min-[900px]:aspect-[2520/1460] min-[900px]:min-h-[560px]',
        className,
      )}
    >
      <CaseImg className="absolute inset-0 size-full object-cover" image={image} priority />
      {overlayClassName ? (
        <div aria-hidden className={cn('pointer-events-none absolute inset-0', overlayClassName)} />
      ) : null}
      <div
        className={cn(
          'relative z-[2] mx-5 mt-[132px] mb-8 flex max-w-[560px] flex-col items-start min-[900px]:absolute min-[900px]:inset-x-auto min-[900px]:top-1/2 min-[900px]:m-0 min-[900px]:left-[clamp(20px,4.6vw,66px)] min-[900px]:-translate-y-1/2',
          textClassName,
        )}
      >
        <Entrance className="flex flex-wrap gap-3" delayMs={100}>
          {chips.map((chip) => (
            <span
              className={cn(
                'rounded-[9px] px-3.5 py-[9px] font-site-mono text-[14px] font-medium tracking-[0.02em] whitespace-nowrap uppercase',
                chip.active
                  ? 'bg-site-cs-bliv-tag text-site-bg-light'
                  : 'bg-site-bg-light/35 text-site-cs-chip-text',
              )}
              key={chip.label}
            >
              {chip.label}
            </span>
          ))}
        </Entrance>
        <Entrance delayMs={200}>
          <h1
            className={cn(
              'mt-9 mb-0 text-[clamp(44px,4vw,58px)] leading-[1.1] font-normal tracking-[-0.03em]',
              titleClassName,
            )}
          >
            {title}
          </h1>
        </Entrance>
        <Entrance delayMs={300}>
          <p
            className={cn(
              'mt-2.5 mb-0 text-[clamp(18px,1.55vw,22px)] leading-[1.3] tracking-[-0.015em]',
              subtitleClassName,
            )}
          >
            {subtitle}
          </p>
        </Entrance>
        <Entrance delayMs={400}>
          <p
            className={cn(
              'mt-[26px] mb-0 max-w-[470px] text-[clamp(17px,1.4vw,20px)] leading-[1.4] tracking-[-0.015em]',
              blurbClassName,
            )}
          >
            {blurb}
          </p>
        </Entrance>
      </div>
      <GlassSummary {...summary} />
    </header>
  );
}
