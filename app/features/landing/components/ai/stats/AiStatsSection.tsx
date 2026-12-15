import { AI_STATS, AI_STATS_COPY } from '../../../ai-stats-content';
import { AiStatCard } from './AiStatCard';

export function AiStatsSection() {
  return (
    <section
      aria-labelledby="ai-outcomes-title"
      className="bg-white px-6 pt-16 pb-24 md:pt-18 md:pb-34"
      id={AI_STATS_COPY.id}
    >
      <noscript>
        <style>{`#${AI_STATS_COPY.id} li{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <div className="mx-auto w-full max-w-324">
        <h2
          className="text-center font-display text-display font-medium text-neutral-1800 sm:text-5xl lg:text-display-xl"
          id="ai-outcomes-title"
        >
          {AI_STATS_COPY.lead}
          <br />
          <span className="text-primary">{AI_STATS_COPY.accent}</span>
        </h2>
        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-21 xl:grid-cols-4">
          {AI_STATS.map((stat, index) => (
            <AiStatCard index={index} key={stat.title} stat={stat} total={AI_STATS.length} />
          ))}
        </ul>
      </div>
    </section>
  );
}
