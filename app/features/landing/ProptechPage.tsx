import { FaqSection } from './components/faq/FaqSection';
import { ProptechCasesSection } from './components/proptech/cases/ProptechCasesSection';
import { ProptechHeroSection } from './components/proptech/hero/ProptechHeroSection';
import { ProptechServeSection } from './components/proptech/serve/ProptechServeSection';
import { ProptechSolutionsSection } from './components/proptech/solutions/ProptechSolutionsSection';
import { TestimonialsSection } from './components/testimonials/TestimonialsSection';

export function ProptechPage() {
  return (
    <>
      <ProptechHeroSection />
      <ProptechCasesSection />
      <ProptechSolutionsSection />
      <ProptechServeSection />
      <TestimonialsSection />
      <FaqSection category="proptech" className="pt-0" />
    </>
  );
}
