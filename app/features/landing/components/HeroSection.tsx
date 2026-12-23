import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';
import { LettersIn } from '@/shared/motion/text';

import { HERO_COPY, HERO_MEDIA } from '../constants';
import { HeroLoopCard } from './hero-loop/HeroLoopCard';
import { HeroBackground } from './HeroBackground';

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-screen items-center overflow-hidden px-6 py-32 1296:px-0 lg:py-0"
      id="top"
    >
      <HeroBackground media={HERO_MEDIA} />
      <div className="mx-auto w-full max-w-wide">
        <div className="relative max-w-157 lg:min-h-103">
          <h1
            className="font-display text-display-sm font-medium text-fg-inverse md:text-display-lg lg:text-display-2xl"
            id="hero-title"
          >
            <LettersIn text={HERO_COPY.title} />
          </h1>
          <div className="mt-3 flex max-w-150 flex-col gap-6">
            <Entrance as="p" className="text-lead text-fg-inverse" delayMs={900}>
              {HERO_COPY.description}
            </Entrance>
            <Entrance className="flex flex-wrap items-stretch gap-4" delayMs={1050}>
              <CtaButton compact href={HERO_COPY.primaryCta.href} size="lg" variant="site-primary">
                {HERO_COPY.primaryCta.label}
              </CtaButton>
              <CtaButton
                className="[--_h:var(--spacing-control-xl)]"
                compact
                href={HERO_COPY.secondaryCta.href}
                size="md"
                variant="site-glass"
              >
                {HERO_COPY.secondaryCta.label}
              </CtaButton>
            </Entrance>
          </div>
          <Entrance delayMs={1250} kind="fade">
            <HeroLoopCard className="mt-12 lg:absolute lg:top-54 lg:left-155 lg:mt-0" />
          </Entrance>
        </div>
      </div>
    </section>
  );
}
