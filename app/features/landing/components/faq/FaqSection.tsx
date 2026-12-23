import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/ui/accordion';

import { FAQ_COPY, type FaqCategoryId, getFaqCategory } from '../../faq-content';

interface FaqSectionProps {
  /** Which FAQ category to show; categories live in `faq-content.ts`. */
  category?: FaqCategoryId;
}

export function FaqSection({ category = 'home' }: FaqSectionProps) {
  const { items, sectionId: id } = getFaqCategory(category);

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="bg-white px-6 py-16 text-neutral-2200 dark:bg-neutral-2200 dark:text-white lg:py-25"
      id={id}
    >
      <div className="mx-auto flex max-w-238 flex-col items-center gap-11">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2
            className="font-display text-display-sm font-medium md:text-display-lg md:tracking-normal"
            id={`${id}-title`}
          >
            {FAQ_COPY.titleLead}
            <span className="text-primary"> {FAQ_COPY.titleAccent}</span>
          </h2>
          <p className="max-w-108 font-display text-heading-md font-medium text-neutral-850 dark:text-neutral-300">
            {FAQ_COPY.description}
          </p>
        </div>
        <Accordion
          aria-label="Frequently asked questions"
          className="w-full"
          collapsible
          defaultValue={items[0]?.value}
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
