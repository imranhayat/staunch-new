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
      className="bg-white px-6 py-16 text-neutral-2200 lg:py-25"
      id={id}
    >
      <div className="mx-auto flex max-w-238 flex-col items-center gap-11">
        <div className="flex flex-col items-center gap-4 text-center">
          {copy.eyebrow ? (
            <p className="font-label text-body-sm font-medium text-primary">{copy.eyebrow}</p>
          ) : null}
          <h2
            className="font-display text-display-sm font-medium md:text-display-lg md:tracking-normal"
            id={`${id}-title`}
          >
            {copy.titleLead}
            {copy.titleAccent ? <span className="text-primary"> {copy.titleAccent}</span> : null}
          </h2>
          {copy.description ? (
            <p className="max-w-108 font-display text-heading-md font-medium text-neutral-850">
              {copy.description}
            </p>
          ) : null}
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
        {copy.footnote ? (
          <p className="text-body-base text-neutral-850">
            {copy.footnote.label}{' '}
            <a
              className="text-primary underline-offset-4 hover:underline"
              href={`mailto:${copy.footnote.email}`}
            >
              {copy.footnote.email}
            </a>
          </p>
        ) : null}
      </div>
    </section>
  );
}
