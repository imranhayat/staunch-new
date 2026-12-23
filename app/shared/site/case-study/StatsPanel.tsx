import { ArrowUpRightIcon } from '@phosphor-icons/react/ArrowUpRight';
import { useState } from 'react';
import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';
import { HoverZoom } from '@/shared/motion/reveal/hover-zoom';
import { ScrollReveal } from '@/shared/motion/scroll/scroll-reveal';
import { RollLetters } from '@/shared/motion/text/roll-letters';

import { CaseContainer } from './CaseContainer';
import { CaseImg } from './CaseImg';
import type { CaseImage, CaseStat } from './types';

export type StatsPanelProps = {
  stats: readonly CaseStat[];
  image: CaseImage;
  /** Where "More about us" goes. */
  aboutHref: string;
  /** Tint of the `+` and unit marks, as a text colour class. */
  accentClassName: string;
  /** `list` is one white card of rows; `tiles` is a grey tray of white tiles. */
  variant?: 'list' | 'tiles';
  /** Fixed picture height in px; leave out to stretch the picture to the height of the stats. */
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
    <div className="flex items-baseline gap-1">
      <span
        className={cn(
          'text-42 leading-[1.21] font-normal tracking-[-0.03em] text-neutral-1600 dark:text-white',
          tiles &&
            'font-display text-42 leading-11 font-medium tracking-normal text-neutral-1950 dark:text-white',
        )}
      >
        {stat.value}
      </span>
      {stat.accent ? (
        <span
          className={cn(
            accentClassName,
            word
              ? tiles
                ? 'font-display text-heading-lg leading-11 font-medium'
                : 'ml-1.5 text-heading-md font-medium tracking-[-0.03em]'
              : tiles
                ? 'font-display text-42 leading-11 font-medium'
                : 'text-42 leading-[1.21] tracking-[-0.03em]',
          )}
        >
          {stat.accent}
        </span>
      ) : null}
      {stat.unit ? (
        <span className="ml-1 font-display text-body-lg leading-5 font-medium text-neutral-1950 dark:text-white">
          {stat.unit}
        </span>
      ) : null}
    </div>
  );
}

function AboutLink({ href, tiles }: { href: string; tiles: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      className={cn(
        'group/about flex items-center justify-between bg-neutral-1950 text-white dark:bg-white-a10 outline-none focus-visible:shadow-focus',
        tiles
          ? 'h-18 rounded-2xl px-6 text-heading-sm font-medium'
          : 'm-2.5 rounded-2xl px-5 py-4 text-body-lg',
      )}
      to={href}
      onBlur={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <RollLetters hovered={hovered} label="More about us" />
      <ArrowUpRightIcon
        aria-hidden
        className="size-icon-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/about:translate-x-1 group-hover/about:-translate-y-1"
      />
    </Link>
  );
}

/** Key numbers beside a wide product picture, both rising in with the scroll. */
export function StatsPanel({
  accentClassName,
  aboutHref,
  image,
  imageHeight,
  stats,
  variant = 'list',
}: StatsPanelProps) {
  const tiles = variant === 'tiles';

  return (
    <CaseContainer
      className={cn('bg-white dark:bg-neutral-2200', tiles ? 'mt-15' : 'pb-28')}
      width={tiles ? 1384 : 1360}
    >
      <ScrollReveal
        className={cn(
          'flex flex-wrap gap-4',
          tiles && 'gap-1.5 rounded-xl bg-neutral-150 p-1.5 dark:bg-neutral-1950',
        )}
      >
        <div
          className={cn(
            'flex min-w-0 flex-col',
            tiles
              ? 'min-w-70 grow-0 shrink basis-105 gap-1.5'
              : 'max-md:max-w-none md:max-w-85 grow shrink basis-65 rounded-3xl bg-white p-2.5 shadow-ring-soft dark:bg-neutral-1850 dark:shadow-none',
          )}
        >
          {stats.map((stat, index) => (
            <div
              className={cn(
                'flex flex-1 flex-col',
                tiles
                  ? 'gap-3 rounded-2xl bg-white p-8 dark:bg-neutral-1850'
                  : cn(
                      'px-6 py-6',
                      index < stats.length - 1 && 'border-b border-black-a07 dark:border-white-a10',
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
          <AboutLink href={aboutHref} tiles={tiles} />
        </div>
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
          )}
        >
          <CaseImg className="absolute inset-0 size-full object-cover" image={image} />
        </HoverZoom>
      </ScrollReveal>
    </CaseContainer>
  );
}
