import { useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { Appear } from '@/shared/motion/reveal';

import type { Solution, SolutionGlow } from '../../../proptech-content';

const GLOW_CLASS: Record<SolutionGlow, string> = {
  cyan: 'bg-info-450/60',
  gold: 'bg-warning/30',
  green: 'bg-success/30',
  lilac: 'bg-primary-150/70',
  orange: 'bg-warning-700/35',
  violet: 'bg-primary/20',
};

const SPAN_CLASS: Record<Solution['span'], string> = {
  full: 'md:col-span-3',
  third: '',
  twoThirds: 'md:col-span-2',
};

/** The CRM and property-management tiles are the two that sit raised off the page. */
const RAISED_TILES = new Set([1, 7]);

interface SolutionTileProps {
  index: number;
  solution: Solution;
}

/**
 * One solution: a soft tile with two blurred glows, an icon and the title. Every tile
 * slides its icon and title to the top and reveals the copy when hovered, focused or tapped (always open on touch
 * screens from 768px; a phone shows the title alone until the tile is tapped).
 * An invisible copy of the open layout sizes the tile, so the copy never clips at any width.
 */
export function SolutionTile({ index, solution }: SolutionTileProps) {
  const [top, bottom] = solution.glows;
  const wide = solution.span !== 'third';
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((current) => !current);

  return (
    <Appear
      as="li"
      className={cn('flex', SPAN_CLASS[solution.span])}
      delay={(index % 3) * 0.08}
      preset="lift"
      trigger="in-view"
    >
      {/* A tap or Enter / Space opens the copy on a phone; the tile stays a plain group so its heading keeps its role. */}
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
      <div
        className={cn(
          'group/tile relative isolate min-h-72 max-md:min-h-40 w-full max-md:cursor-pointer overflow-hidden rounded-4xl border border-black-a07 text-center dark:border-white-a10 transition-[box-shadow,background-color] duration-300 ease-out outline-none focus-visible:shadow-focus motion-reduce:transition-none',
          index < 3 ? 'bg-white dark:bg-neutral-1850' : 'bg-neutral-150 dark:bg-neutral-1950',
          RAISED_TILES.has(index) && 'shadow-card',
        )}
        data-open={open || undefined}
        // Keyboard users reach the revealed copy by focusing the tile, as hover does for a pointer.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        onClick={toggle}
        onKeyDown={(event) => {
          if (event.key !== 'Enter' && event.key !== ' ') return;
          event.preventDefault();
          toggle();
        }}
      >
        <span
          aria-hidden
          className={cn(
            'absolute -top-6 right-1/4 -z-10 size-25 rounded-full blur-3xl',
            wide && 'size-52 h-25 right-auto left-[6%]',
            GLOW_CLASS[top],
          )}
        />
        <span
          aria-hidden
          className={cn(
            'absolute bottom-0 -left-4 -z-10 size-25 rounded-full blur-3xl',
            wide && 'right-0 left-auto h-25 w-52',
            GLOW_CLASS[bottom],
          )}
        />
        <div
          aria-hidden
          className="pointer-events-none invisible px-6 pt-4.5 pb-10 text-center select-none max-md:pb-5 md:pb-6"
        >
          <div className="h-19" />
          <div className="mt-3 text-h4 font-medium">{solution.title}</div>
          <div className={cn('pt-3 font-sans text-body-lg', !open && 'max-md:hidden')}>
            {solution.description}
          </div>
        </div>
        <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 text-center transition-[top,translate] duration-300 ease-out motion-reduce:transition-none tile-open:top-4.5 tile-open:translate-y-0">
          <img
            alt=""
            aria-hidden
            className="mx-auto block"
            height={solution.icon.height}
            loading="lazy"
            src={solution.icon.src}
            width={solution.icon.width}
          />
          <h3 className="mt-3 text-h4 font-medium text-neutral-2200 dark:text-white">
            {solution.title}
          </h3>
          <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none tile-open:grid-rows-[1fr] tile-open:opacity-100">
            <p className="min-h-0 overflow-hidden pt-3 font-sans text-body-lg font-medium text-neutral-1000 dark:text-neutral-300">
              {solution.description}
            </p>
          </div>
        </div>
      </div>
    </Appear>
  );
}
