import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/ui/accordion';

import { FAQ_COPY, FAQ_ITEMS } from '../../closing-content';

export function FaqSection() {
  return (
    <section
      aria-labelledby="faq-title"
      className="bg-site-bg-light px-6 py-16 text-site-text-dark lg:py-[100px]"
      id="faq"
    >
      <div className="mx-auto flex max-w-[952px] flex-col items-center gap-[45px]">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2
            className="font-site-heading text-site-hero-sm font-medium md:text-site-display md:tracking-normal"
            id="faq-title"
          >
            {FAQ_COPY.titleLead} <span className="text-site-brand">{FAQ_COPY.titleAccent}</span>
          </h2>
          <p className="max-w-[430px] font-site-heading text-site-heading-sm font-medium text-site-text-medium">
            {FAQ_COPY.description}
          </p>
        </div>
        <Accordion
          aria-label="Frequently asked questions"
          className="w-full"
          collapsible
          defaultValue={FAQ_ITEMS[0]?.value}
          type="single"
          variant="site-faq"
        >
          {FAQ_ITEMS.map((item) => (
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
