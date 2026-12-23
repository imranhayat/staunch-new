import { CtaButton } from '@/shared/motion/button';
import { Appear } from '@/shared/motion/reveal';

import { HEALTHTECH_SHOWCASE_COPY } from '../../../healthtech-content';
import { ShowcaseCard } from './ShowcaseCard';

const TITLE_ID = 'healthtech-showcase-title';
const { closing, closingCta, title } = HEALTHTECH_SHOWCASE_COPY;

export function HealthtechShowcaseSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-linear-to-b from-white via-neutral-150 via-45% to-black dark:from-neutral-2200 dark:via-neutral-1850 px-4 pt-16 pb-4 md:px-10 md:pt-20 md:pb-20"
      id="healthtech-showcase"
    >
      <Appear
        as="h2"
        className="mx-auto max-w-229 text-center font-display text-display-sm font-medium text-neutral-2200 dark:text-white md:text-display-lg"
        id={TITLE_ID}
        preset="lift"
        trigger="in-view"
      >
        {title}
      </Appear>
      <div className="mt-10 md:mt-16">
        <ShowcaseCard />
      </div>
      <div className="mx-auto mt-10 flex max-w-320 flex-col items-center justify-center gap-4 text-center md:mt-13 md:flex-row md:gap-6">
        <p className="font-display text-heading-md font-semibold text-white md:text-heading-lg">
          {closing}
        </p>
        <CtaButton href={closingCta.href} size="md" variant="site-primary">
          {closingCta.label}
        </CtaButton>
      </div>
    </section>
  );
}
