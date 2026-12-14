import { AI_STATS, AI_STATS_COPY } from '../../../ai-stats-content';
import { AiStatCard } from './AiStatCard';

export function AiStatsSection() {
  return (
    <section
      aria-labelledby="ai-outcomes-title"
      className="bg-site-bg-light px-6 pt-16 pb-24 md:pt-[72px] md:pb-[136px]"
      id={AI_STATS_COPY.id}
    >
      <noscript>
        <style>{`#${AI_STATS_COPY.id} li{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <div className="mx-auto w-full max-w-[1296px]">
        <h2
          className="text-center font-site-heading text-site-ai-stat-heading-sm font-medium text-site-ai-stat-ink sm:text-site-ai-stat-heading-md lg:text-site-ai-stat-heading"
          id="ai-outcomes-title"
        >
          {AI_STATS_COPY.lead}
          <br />
          <span className="text-site-brand">{AI_STATS_COPY.accent}</span>
        </h2>
        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-[82px] xl:grid-cols-4">
          {AI_STATS.map((stat, index) => (
            <AiStatCard index={index} key={stat.title} stat={stat} total={AI_STATS.length} />
          ))}
        </ul>
      </div>
    </section>
  );
}
