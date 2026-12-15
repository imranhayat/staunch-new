import { ArrowUpRightIcon } from '@phosphor-icons/react/ArrowUpRight';
import { useState } from 'react';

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
          'text-[42px] leading-[1.21] font-normal tracking-[-0.03em] text-site-cs-ink',
          tiles &&
            'font-site-heading text-[40px] leading-[44px] font-medium tracking-normal text-site-cs-hb-ink',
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
                ? 'font-site-heading text-[26px] leading-[44px] font-medium'
                : 'ml-1.5 text-[20px] font-medium tracking-[-0.03em]'
              : tiles
                ? 'font-site-heading text-[40px] leading-[44px] font-medium'
                : 'text-[42px] leading-[1.21] tracking-[-0.03em]',
          )}
        >
          {stat.accent}
        </span>
      ) : null}
      {stat.unit ? (
        <span className="ml-1 font-site-heading text-[16px] leading-[19px] font-medium text-site-cs-hb-ink">
          {stat.unit}
        </span>
      ) : null}
    </div>
  );
}

function AboutLink({ href, tiles }: { href: string; tiles: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      className={cn(
        'group/about flex items-center justify-between bg-site-cs-hb-ink text-site-bg-light',
        tiles
          ? 'h-[70px] rounded-2xl px-6 text-[18px] font-medium'
          : 'm-2.5 rounded-2xl px-5 py-4 text-[16px]',
      )}
      href={href}
      onBlur={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <RollLetters hovered={hovered} label="More about us" />
      <ArrowUpRightIcon
        aria-hidden
        className="size-[18px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/about:translate-x-1 group-hover/about:-translate-y-1"
      />
    </a>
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
      className={cn('bg-site-bg-light', tiles ? 'mt-[60px]' : 'pb-[110px]')}
      width={tiles ? 1384 : 1360}
    >
      <ScrollReveal
        className={cn(
          'flex flex-wrap gap-4',
          tiles && 'gap-1.5 rounded-[20px] bg-site-cs-hb-panel p-1.5',
        )}
      >
        <div
          className={cn(
            'flex min-w-0 flex-col',
            tiles
              ? 'min-w-[280px] flex-[0_1_420px] gap-1.5'
              : 'max-w-[340px] flex-[1_1_260px] rounded-[28px] bg-site-bg-light p-2.5 shadow-[0_0_0_1px_var(--color-site-cs-hairline)]',
          )}
        >
          {stats.map((stat, index) => (
            <div
              className={cn(
                'flex flex-1 flex-col',
                tiles
                  ? 'gap-3 rounded-2xl bg-site-bg-light p-8'
                  : cn(
                      'px-6 py-[22px]',
                      index < stats.length - 1 && 'border-b border-site-cs-hairline',
                    ),
              )}
              key={stat.caption}
            >
              <StatValue accentClassName={accentClassName} stat={stat} tiles={tiles} />
              <div
                className={cn(
                  'text-[14px] leading-[1.21] text-site-cs-muted',
                  !tiles && 'mt-1',
                  tiles && 'text-[16px] leading-[23px] font-medium text-site-cs-stat-caption',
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
            'relative min-h-[360px] min-w-0 self-stretch',
            tiles ? 'flex-[1_1_520px] rounded-2xl' : 'flex-[3_1_480px] rounded-[28px]',
          )}
        >
          <CaseImg className="absolute inset-0 size-full object-cover" image={image} />
        </HoverZoom>
      </ScrollReveal>
    </CaseContainer>
  );
}
