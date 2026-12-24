import { scrollbarHiddenClass } from '@/shared/lib/scrollbar';
import { cn } from '@/shared/lib/utils';
import { Marquee } from '@/shared/motion/loop';
import { useReducedMotion } from '@/shared/ui/motion';

import { AI_STATS, AI_STATS_COPY, type AiStat } from '../../../ai-stats-content';
import { AiStatCard } from './AiStatCard';

interface AiStatsSectionProps {
  /** Heading words and the section id. */
  copy?: { accent: string; id: string; lead: string };
  /** `grid` fits four cards; `row` keeps every card at full size in a swipeable row (five or more cards). */
  layout?: 'grid' | 'row';
  stats?: readonly AiStat[];
}

const GRID_LIST =
  'relative -mx-6 mt-12 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6 pt-2 pb-8 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pt-0 sm:pb-0 md:mt-21 xl:grid-cols-4';
const MARQUEE_SECONDS = 32;
const ROW_LIST =
  'relative -mx-6 mt-12 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6 pt-2 pb-8 sm:gap-6 md:mt-21';

export function AiStatsSection({
  copy = AI_STATS_COPY,
  layout = 'grid',
  stats = AI_STATS,
}: AiStatsSectionProps) {
  // Under reduced motion the phone keeps the swipeable row, since a still marquee would hide most of the cards.
  const marquee = !useReducedMotion();

  return (
    <section
      aria-labelledby={`${copy.id}-title`}
      className="bg-white px-6 pt-0 pb-24 dark:bg-neutral-2200 md:pb-34"
      id={copy.id}
    >
      <noscript>
        <style>{`#${copy.id} li{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <div className="mx-auto w-full max-w-324">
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
            className="-mx-6 mt-12 w-auto max-w-none sm:hidden"
            durationSeconds={MARQUEE_SECONDS}
            fade={false}
            gapPx={16}
            pauseOnHover
            pausable={false}
          >
            {stats.map((stat, index) => (
              <AiStatCard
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
            marquee && 'max-sm:sr-only',
          )}
        >
          {stats.map((stat, index) => (
            <AiStatCard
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
