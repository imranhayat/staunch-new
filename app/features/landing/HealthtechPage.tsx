import { FaqSection } from './components/faq/FaqSection';
import { HealthtechCapabilitiesSection } from './components/healthtech/capabilities/HealthtechCapabilitiesSection';
import { HealthtechCasesSection } from './components/healthtech/cases/HealthtechCasesSection';
import { ComplianceSection } from './components/healthtech/compliance/ComplianceSection';
import { HealthtechHeroSection } from './components/healthtech/hero/HealthtechHeroSection';
import { HealthtechShowcaseSection } from './components/healthtech/showcase/HealthtechShowcaseSection';
import { LogoWall } from './components/LogoWall';
import { TestimonialsSection } from './components/testimonials/TestimonialsSection';

export function HealthtechPage() {
  return (
    <>
      <HealthtechHeroSection />
      <HealthtechCapabilitiesSection />
      <LogoWall className="pt-(--section-gap) pb-0" compact phoneRow />
      <HealthtechCasesSection />
      <HealthtechShowcaseSection />
      <ComplianceSection />
      <TestimonialsSection />
      <FaqSection category="healthtech" flushTop />
    </>
  );
}
