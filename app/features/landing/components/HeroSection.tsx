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
      className="relative isolate flex min-h-screen items-start overflow-hidden px-(--page-gutter) pt-(--hero-top) pb-(--section-gap)"
      id="top"
    >
      <HeroBackground media={HERO_MEDIA} />
      <div className="mx-auto w-full max-w-content">
        <div className="relative max-w-157 lg:min-h-103">
          <h1 className="text-h1 font-medium text-white max-md:text-38" id="hero-title">
            <LettersIn text={HERO_COPY.title} />
          </h1>
          <div className="mt-3 flex max-w-150 flex-col gap-6">
            <Entrance as="p" className="text-lead text-white max-md:text-body-lg" delayMs={900}>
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
