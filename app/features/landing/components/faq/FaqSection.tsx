import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/ui/accordion';

import { type FaqCategoryId, getFaqCategory } from '../../faq-content';

interface FaqSectionProps {
  /** Which FAQ category to show; categories live in `faq-content.ts`. */
  category?: FaqCategoryId;
}

export function FaqSection({ category = 'home' }: FaqSectionProps) {
  const { copy, items, openFirst, sectionId: id } = getFaqCategory(category);

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="bg-site-bg-light px-6 py-16 text-site-text-dark lg:py-[100px]"
      id={id}
    >
      <div className="mx-auto flex max-w-[952px] flex-col items-center gap-[45px]">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2
            className="font-site-heading text-site-hero-sm font-medium md:text-site-display md:tracking-normal"
            id={`${id}-title`}
          >
            {copy.titleLead} <span className="text-site-brand">{copy.titleAccent}</span>
          </h2>
          <p className="max-w-[430px] font-site-heading text-site-heading-sm font-medium text-site-text-medium">
            {copy.description}
          </p>
        </div>
        <Accordion
          aria-label="Frequently asked questions"
          className="w-full"
          collapsible
          defaultValue={openFirst ? items[0]?.value : undefined}
          type="single"
          variant="site-faq"
        >
          {items.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
