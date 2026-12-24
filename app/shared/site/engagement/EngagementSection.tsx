import { useInView } from 'motion/react';
import { useRef } from 'react';

import { EngagementColumnDiagram, EngagementDiagram } from './EngagementDiagram';

export interface EngagementCopy {
  accent: string;
  lead: string;
  models: readonly { text: string; title: string }[];
}

export function EngagementSection({ copy }: { copy: EngagementCopy }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);

  return (
    <section
      aria-labelledby="engagement-title"
      className="bg-neutral-100 px-6 py-20 dark:bg-neutral-2200 900:min-h-210 900:py-26"
      data-breathing={inView}
      data-nav-tone="on-light"
      id="engagement"
      ref={ref}
    >
      <div className="mx-auto max-w-295">
        <h2
          className="mb-10 text-center font-display text-display font-medium text-neutral-2200 sm:text-display-sm md:text-display-lg 900:mb-14 900:leading-16 900:tracking-[-0.035em] dark:text-white"
          id="engagement-title"
        >
          {copy.lead} <span className="text-primary">{copy.accent}</span>
        </h2>
        <EngagementDiagram className="block h-auto w-full max-900:hidden" />
        <ul className="grid gap-12 900:mt-10 900:grid-cols-3 900:gap-0">
          {copy.models.map((model, index) => (
            <li className="grid content-start text-center 900:px-9" key={model.title}>
              <EngagementColumnDiagram
                className="mx-auto mb-6 block h-auto w-full max-w-sm 900:hidden"
                index={index}
              />
              <h3 className="mb-2 font-display text-heading-md leading-6.5 font-medium text-neutral-2200 dark:text-white">
                {model.title}
              </h3>
              <p className="text-body-lg leading-6.5 text-neutral-700 dark:text-neutral-400">
                {model.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
