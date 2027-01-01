import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';
import { HoverZoom } from '@/shared/motion/reveal/hover-zoom';
import { ScrollReveal } from '@/shared/motion/scroll/scroll-reveal';

import { CaseContainer } from './CaseContainer';
import { CaseImg } from './CaseImg';
import { StatRoll } from './StatRoll';
import type { CaseImage, CaseStat } from './types';

export type StatsPanelProps = {
  stats: readonly CaseStat[];
  /** The picture beside the stats. Leave it out when `aside` fills that space instead. */
  image?: CaseImage;
  /** A card in the picture's place (the call-to-action card on the web app page). It grows to the height of the stats. */
  aside?: ReactNode;
  /** Tighter stat rows from 900px, for a shorter card beside `aside`. */
  dense?: boolean;
  /** The button label; the default is "More about us". */
  actionLabel?: string;
  /** Where the button goes. */
  aboutHref: string;
  /** Tint of the `+` and unit marks, as a text colour class. */
  accentClassName: string;
  /** `list` is one white card of rows; `tiles` is a grey tray of white tiles. */
  variant?: 'list' | 'tiles';
  /** Fixed picture height in px; leave out to stretch the picture to the height of the stats. */
  /** Show the whole picture in its rounded frame, not a crop of it. */
  fullFrame?: boolean;
  imageHeight?: number;
};

function StatValue({
  accentClassName,
  stat,
  tiles,
}: {
  accentClassName: string;
  stat: CaseStat;
  tiles: boolean;
}) {
  const word = stat.accentKind === 'word';

  return (
    <div className="flex items-baseline gap-1 font-stat">
      <span
        className={cn(
          'text-42 leading-[1.21] font-normal tracking-[-0.03em] text-neutral-1600 dark:text-white',
          tiles &&
            'text-42 leading-11 font-medium tracking-normal text-neutral-1950 dark:text-white',
        )}
      >
        <StatRoll value={stat.value} />
      </span>
      {stat.accent ? (
        <span
          className={cn(
            accentClassName,
            word
              ? tiles
                ? 'text-heading-lg leading-11 font-medium'
                : 'ml-1.5 text-heading-md font-medium tracking-[-0.03em]'
              : tiles
                ? 'text-42 leading-11 font-medium'
                : 'text-42 leading-[1.21] tracking-[-0.03em]',
          )}
        >
          {stat.accent}
        </span>
      ) : null}
      {stat.unit ? (
        <span className="ml-1 text-body-lg leading-5 font-medium text-neutral-1950 dark:text-white">
          {stat.unit}
        </span>
      ) : null}
    </div>
  );
}

/** First stat of the last row on tablet (6-column grid): two columns each, but 4 and 5 stats take three. */
function lastRowStart(count: number) {
  if (count === 4) return 2;
  return count > 3 ? 3 : 0;
}

/** Key numbers beside a wide product picture, both rising in with the scroll. */
export function StatsPanel({
  accentClassName,
  actionLabel = 'More about us',
  aboutHref,
  aside,
  dense = false,
  fullFrame,
  image,
  imageHeight,
  stats,
  variant = 'list',
}: StatsPanelProps) {
  const tiles = variant === 'tiles';
  const wide = stats.length === 4 || stats.length === 5;
  const lastRow = lastRowStart(stats.length);

  return (
    <CaseContainer className="bg-white pt-(--section-gap) pb-0 dark:bg-neutral-2200">
      <ScrollReveal
        className={cn(
          'flex flex-wrap gap-4',
          tiles && 'gap-1.5 rounded-xl bg-neutral-150 p-1.5 dark:bg-neutral-1950',
        )}
      >
        <div
          className={cn(
            'flex min-w-0 flex-col sm:max-900:grid sm:max-900:max-w-none sm:max-900:basis-full sm:max-900:grid-cols-6',
            tiles
              ? 'min-w-70 grow-0 shrink basis-105 gap-1.5'
              : 'max-md:max-w-none 900:max-w-85 grow shrink basis-65 rounded-3xl bg-white p-2.5 shadow-ring-soft dark:bg-neutral-1850 dark:shadow-none',
          )}
        >
          {stats.map((stat, index) => (
            <div
              className={cn(
                'flex flex-1 flex-col',
                wide && (stats.length === 4 || index >= 3)
                  ? 'sm:max-900:col-span-3'
                  : 'sm:max-900:col-span-2',
                tiles
                  ? 'gap-3 rounded-2xl bg-white p-8 dark:bg-neutral-1850'
                  : cn(
                      'px-6 py-6 sm:max-900:px-4',
                      dense && '900:justify-center 900:py-2',
                      index < stats.length - 1 && 'border-b border-black-a07 dark:border-white-a10',
                      index >= lastRow && 'sm:max-900:border-b-0',
                    ),
              )}
              key={stat.caption}
            >
              <StatValue accentClassName={accentClassName} stat={stat} tiles={tiles} />
              <div
                className={cn(
                  'text-body-base leading-[1.21] text-neutral-600',
                  !tiles && 'mt-1',
                  tiles &&
                    'text-body-lg leading-6 font-medium text-neutral-1350 dark:text-neutral-300',
                )}
              >
                {stat.caption}
              </div>
            </div>
          ))}
          <CtaButton
            arrow
            className={cn('max-md:min-h-10 sm:max-900:col-span-full', !tiles && 'm-2.5')}
            compact
            href={aboutHref}
          >
            {actionLabel}
          </CtaButton>
        </div>
        {aside ? (
          <div className="relative min-w-0 grow-3 shrink basis-120 self-stretch">{aside}</div>
        ) : null}
        {image ? (
          <HoverZoom
            style={
              imageHeight
                ? { height: imageHeight }
                : tiles
                  ? undefined
                  : { aspectRatio: `${image.width} / ${image.height}` }
            }
            className={cn(
              'relative min-h-90 min-w-0 self-stretch',
              tiles ? 'grow shrink basis-130 rounded-2xl' : 'grow-3 shrink basis-120 rounded-3xl',
              fullFrame &&
                'min-h-0 self-center rounded-[3.1%/4.3%] hover:[&_img]:scale-100 focus-within:[&_img]:scale-100',
            )}
          >
            <CaseImg className="absolute inset-0 size-full object-cover" image={image} />
          </HoverZoom>
        ) : null}
      </ScrollReveal>
    </CaseContainer>
  );
}
