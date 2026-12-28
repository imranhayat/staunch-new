import { cn } from '@/shared/lib/utils';
import { SubpageSection } from '@/shared/site';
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
  /** No space above the section, when the section before it already ends with the page gap. */
  flushTop?: boolean;
  /** Merged over the section's own classes, e.g. to set its outer spacing from the page. */
  className?: string;
}

export function FaqSection({ category = 'home', className, flushTop = false }: FaqSectionProps) {
  const { items, sectionId: id } = getFaqCategory(category);

  return (
    <SubpageSection
      aria-labelledby={`${id}-title`}
      className={cn(
        'py-(--section-gap) lg:py-(--section-gap)',
        flushTop && 'pt-0 lg:pt-0',
        className,
      )}
      id={id}
    >
      <div className="mx-auto flex max-w-238 flex-col items-center gap-11">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-h2 font-medium" id={`${id}-title`}>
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
    </SubpageSection>
  );
}
