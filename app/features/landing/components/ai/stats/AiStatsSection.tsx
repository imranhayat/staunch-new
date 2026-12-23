import { scrollbarHiddenClass } from '@/shared/lib/scrollbar';
import { cn } from '@/shared/lib/utils';

import { AI_STATS, AI_STATS_COPY } from '../../../ai-stats-content';
import { AiStatCard } from './AiStatCard';

export function AiStatsSection() {
  return (
    <section
      aria-labelledby="ai-outcomes-title"
      className="bg-white px-6 pt-0 pb-24 dark:bg-neutral-2200 md:pb-34"
      id={AI_STATS_COPY.id}
    >
      <noscript>
        <style>{`#${AI_STATS_COPY.id} li{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <div className="mx-auto w-full max-w-324">
        <h2
          className="text-center font-display text-display font-medium text-neutral-1800 dark:text-white sm:text-5xl lg:text-display-xl"
          id="ai-outcomes-title"
        >
          {AI_STATS_COPY.lead} <br />
          <span className="text-primary">{AI_STATS_COPY.accent}</span>
        </h2>
        {/* Phones swipe through the cards left to right; from 640px they sit in a grid. */}
        <ul
          className={cn(
            '-mx-6 mt-12 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pt-2 pb-8 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pt-0 sm:pb-0 md:mt-21 xl:grid-cols-4',
            scrollbarHiddenClass,
          )}
        >
          {AI_STATS.map((stat, index) => (
            <AiStatCard index={index} key={stat.title} stat={stat} total={AI_STATS.length} />
          ))}
        </ul>
      </div>
    </section>
  );
}
