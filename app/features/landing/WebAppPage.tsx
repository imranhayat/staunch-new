import { LogoWall } from './components/LogoWall';
import { WebAppCasesSection } from './components/webapp/cases/WebAppCasesSection';
import { WebAppResults } from './components/webapp/cta/WebAppResults';
import { WebAppHeroSection } from './components/webapp/hero/WebAppHeroSection';
import { WebAppProcessSection } from './components/webapp/process/WebAppProcessSection';

export function WebAppPage() {
  return (
    <>
      <WebAppHeroSection />
      <LogoWall className="pt-(--section-gap) pb-0" compact />
      <WebAppResults />
      <WebAppProcessSection />
      <WebAppCasesSection />
    </>
  );
}
