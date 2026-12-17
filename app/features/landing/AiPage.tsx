import { AiCapabilitiesSection } from './components/ai/capabilities/AiCapabilitiesSection';
import { AiCasesSection } from './components/ai/cases/AiCasesSection';
import { AiHeroSection } from './components/ai/hero/AiHeroSection';
import { AiIndustrySection } from './components/ai/industry/AiIndustrySection';
import { AiOpportunitiesSection } from './components/ai/opportunities/AiOpportunitiesSection';
import { AiStatsSection } from './components/ai/stats/AiStatsSection';
import { FaqSection } from './components/faq/FaqSection';
import { LogoWall } from './components/LogoWall';
import { TestimonialsSection } from './components/testimonials/TestimonialsSection';

export function AiPage() {
  return (
    <>
      <AiHeroSection />
      <LogoWall className="pt-12 pb-20 md:pt-14 md:pb-28" compact />
      <AiStatsSection />
      <AiOpportunitiesSection />
      <AiCasesSection />
      <AiCapabilitiesSection />
      <AiIndustrySection />
      <TestimonialsSection />
      <FaqSection category="ai" />
    </>
  );
}
