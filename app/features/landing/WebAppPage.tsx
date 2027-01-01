import { LogoWall } from './components/LogoWall';
import { PinnedProcessSection } from './components/process/PinnedProcessSection';
import { WebAppCasesSection } from './components/webapp/cases/WebAppCasesSection';
import { WebAppResults } from './components/webapp/cta/WebAppResults';
import { WebAppHeroSection } from './components/webapp/hero/WebAppHeroSection';

export function WebAppPage() {
  return (
    <>
      <WebAppHeroSection />
      <LogoWall className="pt-(--section-gap) pb-0" compact />
      <WebAppResults />
      <PinnedProcessSection id="web-app-process" subject="web app" />
      <WebAppCasesSection />
    </>
  );
}
