import { scrollbarHiddenClass } from '@/shared/lib/scrollbar';
import { cn } from '@/shared/lib/utils';
import { Marquee } from '@/shared/motion/loop';
import { useReducedMotion } from '@/shared/ui/motion';

import { OutcomeStatCard } from './OutcomeStatCard';
import type { OutcomeStat } from './types';

interface OutcomeStatsSectionProps {
  /** Heading words and the section id. */
  copy: { accent: string; id: string; lead: string };
  /** `grid` fits four cards side by side from 1280px; `row` fits five from 1684px. Below that both scroll their cards on their own as a marquee. */
  layout?: 'grid' | 'row';
  stats: readonly OutcomeStat[];
}

const GRID_LIST =
  'relative -mx-6 mt-12 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6 pt-2 pb-8 sm:gap-6 md:mt-21 xl:mx-0 xl:grid xl:snap-none xl:grid-cols-4 xl:overflow-visible xl:px-0 xl:pt-0 xl:pb-0';
const MARQUEE_SECONDS = 32;
const ROW_LIST =
  'relative -mx-6 mt-12 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6 pt-2 pb-8 sm:gap-6 md:mt-21 1684:mx-0 1684:snap-none 1684:overflow-visible 1684:px-0 1684:pt-0 1684:pb-0';
// Where the cards stop fitting side by side, the marquee takes over and the list stays for screen readers.
const MARQUEE_ONLY = { grid: 'xl:hidden', row: '1684:hidden' } as const;
const LIST_HIDDEN = { grid: 'max-xl:sr-only', row: 'max-1684:sr-only' } as const;

export function OutcomeStatsSection({ copy, layout = 'grid', stats }: OutcomeStatsSectionProps) {
  // Under reduced motion the phone keeps the swipeable row, since a still marquee would hide most of the cards.
  const marquee = !useReducedMotion();

  return (
    <section
      aria-labelledby={`${copy.id}-title`}
      className="overflow-x-clip bg-white px-6 pt-0 pb-24 dark:bg-neutral-2200 md:pb-34"
      id={copy.id}
    >
      <noscript>
        <style>{`#${copy.id} li{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <div className={cn('mx-auto w-full max-w-324', layout === 'row' && '1684:max-w-409')}>
        <h2
          className="text-center font-display text-display font-medium text-neutral-1800 dark:text-white sm:text-5xl lg:text-display-xl"
          id={`${copy.id}-title`}
        >
          {copy.lead} <br />
          <span className="text-primary">{copy.accent}</span>
        </h2>
        {/* Phones scroll the cards on their own, as in the home page's "Why Staunch" section; the list below holds the readable copy. */}
        {marquee ? (
          <Marquee
            className={cn(
              '-mb-8 mt-4 ml-[calc(50%-50vw)] w-screen max-w-none',
              MARQUEE_ONLY[layout],
            )}
            durationSeconds={MARQUEE_SECONDS}
            fade={false}
            gapPx={16}
            pauseOnHover
            pausable={false}
            viewportClassName="py-8"
          >
            {stats.map((stat, index) => (
              <OutcomeStatCard
                decorative
                index={index}
                key={stat.title}
                row
                stat={stat}
                total={stats.length}
              />
            ))}
          </Marquee>
        ) : null}
        <ul
          className={cn(
            layout === 'row' ? ROW_LIST : GRID_LIST,
            scrollbarHiddenClass,
            marquee && LIST_HIDDEN[layout],
          )}
        >
          {stats.map((stat, index) => (
            <OutcomeStatCard
              index={index}
              key={stat.title}
              row={layout === 'row'}
              stat={stat}
              total={stats.length}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
