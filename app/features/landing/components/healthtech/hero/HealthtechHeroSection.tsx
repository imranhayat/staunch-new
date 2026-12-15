import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';

import { HEALTHTECH_HERO_COPY } from '../../../healthtech-content';

const { description, flag, pill, primaryCta, secondaryCta } = HEALTHTECH_HERO_COPY;

const GLYPH_CLASS = 'mx-1 inline-block h-auto align-middle md:mx-3';
const BUTTON_CLASS =
  'text-body-base [--_h:var(--size-control-lg)] [--_px:--spacing(6)] [--_fg:var(--color-neutral-2200)]';

/** Title with the flag and capsule sitting between words, as one inline run so it wraps like text. */
function HeroTitle() {
  return (
    <h1
      className="font-display text-display font-semibold text-neutral-2200 sm:text-display-sm md:text-display-xl md:leading-[1.3] md:tracking-normal"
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
      className="bg-white px-3 pt-3 md:px-6 md:pt-6"
      data-nav-tone="on-light"
      id="healthtech-hero"
    >
      <div className="relative isolate flex min-h-175 flex-col items-center justify-center overflow-hidden rounded-5xl bg-info-soft px-6 pt-36 pb-16 text-center md:min-h-190 md:pt-30 md:pb-20">
        <img
          alt=""
          aria-hidden
          className="absolute inset-0 -z-10 size-full object-cover object-top"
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
            className="max-w-236 font-sans text-heading-sm font-medium text-neutral-850"
            delayMs={500}
          >
            {description}
          </Entrance>
          <Entrance
            className="mt-3 flex flex-wrap items-stretch justify-center gap-3"
            delayMs={700}
          >
            <CtaButton
              className={BUTTON_CLASS}
              href={primaryCta.href}
              size="md"
              variant="site-white"
            >
              {primaryCta.label}
            </CtaButton>
            <CtaButton
              className={`${BUTTON_CLASS} [--_bd:transparent] [--_bg:var(--color-white-a20)]`}
              href={secondaryCta.href}
              size="md"
              variant="site-glass"
            >
              {secondaryCta.label}
            </CtaButton>
          </Entrance>
        </div>
      </div>
    </section>
  );
}
