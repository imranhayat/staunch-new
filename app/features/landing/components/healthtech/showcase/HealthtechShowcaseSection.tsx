import { CtaButton } from '@/shared/motion/button';
import { Appear } from '@/shared/motion/reveal';

import { HEALTHTECH_SHOWCASE_COPY } from '../../../healthtech-content';
import { ShowcaseStage } from './ShowcaseStage';

const TITLE_ID = 'healthtech-showcase-title';
const { closing, closingCta, title } = HEALTHTECH_SHOWCASE_COPY;

export function HealthtechShowcaseSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-linear-to-b from-white via-neutral-150 via-45% to-black dark:from-neutral-2200 dark:via-neutral-1850 px-(--page-gutter) py-(--section-gap)"
      id="healthtech-showcase"
    >
      <ShowcaseStage
        head={
          <Appear
            as="h2"
            className="mx-auto max-w-229 text-center text-h2 font-medium text-neutral-2200 max-md:text-display-sm dark:text-white"
            id={TITLE_ID}
            preset="lift"
            trigger="in-view"
          >
            {title}
          </Appear>
        }
      />
      <div className="mx-auto mt-10 flex max-w-content flex-col items-center justify-center gap-4 text-center md:mt-13 md:flex-row md:gap-6">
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
