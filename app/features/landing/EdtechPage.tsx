import { EdtechCasesSection } from './components/edtech/cases/EdtechCasesSection';
import { EdtechHeroSection } from './components/edtech/hero/EdtechHeroSection';
import { EdtechServeSection } from './components/edtech/serve/EdtechServeSection';
import { EdtechSolutionsSection } from './components/edtech/solutions/EdtechSolutionsSection';
import { FaqSection } from './components/faq/FaqSection';
import { TestimonialsSection } from './components/testimonials/TestimonialsSection';

export function EdtechPage() {
  return (
    <>
      <EdtechHeroSection />
      <EdtechSolutionsSection />
      <EdtechCasesSection />
      <EdtechServeSection />
      <TestimonialsSection />
      <FaqSection className="pt-0" />
    </>
  );
}
