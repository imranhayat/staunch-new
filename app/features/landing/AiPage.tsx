import { OutcomeStatsSection } from '@/shared/site/outcome-stats';

import { AI_STATS, AI_STATS_COPY } from './ai-stats-content';
import { AiCapabilitiesSection } from './components/ai/capabilities/AiCapabilitiesSection';
import { AiCasesSection } from './components/ai/cases/AiCasesSection';
import { AiHeroSection } from './components/ai/hero/AiHeroSection';
import { AiIndustrySection } from './components/ai/industry/AiIndustrySection';
import { AiOpportunitiesSection } from './components/ai/opportunities/AiOpportunitiesSection';
import { FaqSection } from './components/faq/FaqSection';
import { LogoWall } from './components/LogoWall';
import { TestimonialsSection } from './components/testimonials/TestimonialsSection';

export function AiPage() {
  return (
    <>
      <AiHeroSection />
      <LogoWall className="py-(--section-gap)" compact phoneRow />
      <OutcomeStatsSection
        className="lg:pb-[calc(var(--section-gap)+(--spacing(12)))]"
        copy={AI_STATS_COPY}
        stats={AI_STATS}
      />
      <AiOpportunitiesSection />
      <AiCasesSection />
      <AiCapabilitiesSection />
      <AiIndustrySection />
      <TestimonialsSection />
      <FaqSection category="ai" flushTop />
    </>
  );
}
