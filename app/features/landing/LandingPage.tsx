import { CtaBanner } from './components/cta/CtaBanner';
import { FaqSection } from './components/faq/FaqSection';
import { FeaturedGrid } from './components/featured/FeaturedGrid';
import { HeroSection } from './components/HeroSection';
import { EdtechSection } from './components/industry/EdtechSection';
import { HealthtechSection } from './components/industry/HealthtechSection';
import { ProptechSection } from './components/industry/ProptechSection';
import { LogoWall } from './components/LogoWall';
import { WhyStaunchSection } from './components/stats/WhyStaunchSection';
import { TeamCarousel } from './components/team/TeamCarousel';
import { TestimonialsSection } from './components/testimonials/TestimonialsSection';

export function LandingPage() {
  return (
    <>
      <HeroSection />
      <LogoWall className="py-(--section-gap)" phoneRow />
      <WhyStaunchSection />
      <FeaturedGrid />
      <HealthtechSection />
      <ProptechSection />
      <EdtechSection />
      <TestimonialsSection />
      <CtaBanner className="pt-(--section-gap)" />
      <TeamCarousel />
      <FaqSection />
    </>
  );
}
