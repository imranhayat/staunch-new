import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';

import { HEALTHTECH_HERO_COPY } from '../../../healthtech-content';
import { HeroPress } from './HeroPress';

const { description, flag, pill, primaryCta, secondaryCta } = HEALTHTECH_HERO_COPY;

const GLYPH_CLASS = 'mx-1 inline-block h-auto align-middle md:mx-3';

/** Title with the flag and capsule sitting between words, as one inline run so it wraps like text. */
function HeroTitle() {
  return (
    <h1
      className="text-h1 font-semibold text-neutral-2200 max-md:text-28 max-360:text-display-sm! max-sm:px-3 md:tracking-normal dark:text-white"
      id="healthtech-hero-title"
    >
      Building{' '}
      <img
        alt=""
        aria-hidden
        className={`${GLYPH_CLASS} w-12 md:w-26`}
        height={flag.height}
        src={flag.src}
        width={flag.width}
      />{' '}
      America’s <span className="whitespace-nowrap">Fastest-Growing</span>{' '}
      <img
        alt=""
        aria-hidden
        className={`${GLYPH_CLASS} w-9 md:w-22`}
        height={pill.height}
        src={pill.src}
        width={pill.width}
      />{' '}
      HealthTech Platforms
    </h1>
  );
}

export function HealthtechHeroSection() {
  return (
    <section
      aria-labelledby="healthtech-hero-title"
      className="bg-white px-3 pt-3 pb-6 dark:bg-neutral-2200 md:px-6 md:pt-6 md:pb-0"
      data-nav-tone="on-light"
      id="healthtech-hero"
    >
      <div className="relative isolate flex min-h-175 flex-col items-center justify-start overflow-hidden rounded-5xl bg-info-soft px-[calc(var(--page-gutter)-var(--spacing)*3)] md:px-[calc(var(--page-gutter)-var(--spacing)*6)] dark:bg-neutral-1850 pt-[calc(var(--hero-top)-var(--spacing)*3)] pb-16 text-center md:min-h-218 md:pt-[calc(var(--hero-top)-var(--spacing)*6)] md:pb-20">
        <img
          alt=""
          aria-hidden
          className="absolute inset-0 -z-10 size-full object-cover object-top dark:brightness-20"
          decoding="async"
          fetchPriority="high"
          height={1092}
          src="/images/healthtech/hero-bg.webp"
          width={2000}
        />
        <div className="flex max-w-248 flex-col items-center gap-6">
          <HeroTitle />
          <Entrance
            as="p"
            className="max-w-236 font-sans text-heading-sm font-medium text-neutral-850 max-md:px-4 max-md:text-body-base max-md:leading-5.5 dark:text-neutral-300"
            delayMs={500}
          >
            {description}
          </Entrance>
          <Entrance
            className="mt-3 flex flex-wrap items-stretch justify-center gap-3"
            delayMs={700}
          >
            <CtaButton compact href={primaryCta.href} size="lg" variant="site-primary">
              {primaryCta.label}
            </CtaButton>
            <CtaButton compact href={secondaryCta.href} size="lg" variant="site-soft">
              {secondaryCta.label}
            </CtaButton>
          </Entrance>
        </div>
        <HeroPress />
      </div>
    </section>
  );
}
