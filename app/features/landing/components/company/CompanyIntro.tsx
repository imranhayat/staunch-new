import { CtaButton } from '@/shared/motion/button';

import { COMPANY_INTRO } from '../../company-content';

const TONE = {
  accent: 'text-primary',
  muted: 'text-neutral-650 dark:text-neutral-600',
} as const;

export function CompanyIntro() {
  return (
    <section
      aria-labelledby="company-intro-title"
      className="bg-white px-(--page-gutter) pt-(--section-gap) dark:bg-neutral-2200"
      data-nav-tone="on-light"
    >
      <div className="relative mx-auto flex w-full max-w-content flex-col items-start">
        <p className="inline-block rounded-sm bg-neutral-150 px-3.5 py-2 text-body-sm font-medium text-neutral-900 dark:bg-white-a10 dark:text-neutral-300">
          {COMPANY_INTRO.label}
        </p>
        <h2
          className="mt-6 max-w-250 font-display text-[length:clamp(--spacing(7),3.1vw,--spacing(11))] leading-[1.2] font-medium tracking-[-0.02em] text-neutral-2200 dark:text-white"
          id="company-intro-title"
        >
          {COMPANY_INTRO.lines.map((part) => {
            const tone = 'accent' in part ? TONE.accent : 'muted' in part ? TONE.muted : undefined;

            return (
              <span className={tone} key={part.text}>
                {part.text}
              </span>
            );
          })}
        </h2>
        <div className="mt-9 flex flex-wrap gap-3">
          <CtaButton compact href={COMPANY_INTRO.primaryCta.href} size="lg" variant="site-primary">
            {COMPANY_INTRO.primaryCta.label}
          </CtaButton>
          <CtaButton compact href={COMPANY_INTRO.secondaryCta.href} size="lg" variant="site-soft">
            {COMPANY_INTRO.secondaryCta.label}
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
