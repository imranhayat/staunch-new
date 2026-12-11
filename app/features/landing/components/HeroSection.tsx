import { RollButton } from '@/shared/motion/button';

import { HERO_COPY, HERO_MEDIA } from '../constants';
import { HeroLoopCard } from './hero-loop/HeroLoopCard';
import { HeroBackground } from './HeroBackground';

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[914px] items-center overflow-hidden px-6 py-32 min-[1296px]:px-0 lg:py-0"
      id="top"
    >
      <HeroBackground media={HERO_MEDIA} />
      <div className="mx-auto w-full max-w-site">
        <div className="relative max-w-[627px] lg:min-h-[412px]">
          <h1
            className="font-site-heading text-site-hero-sm font-medium text-fg-inverse md:text-site-display lg:text-site-hero"
            id="hero-title"
          >
            {HERO_COPY.title}
          </h1>
          <div className="mt-3 flex max-w-[601px] flex-col gap-6">
            <p className="text-site-lead text-fg-inverse">{HERO_COPY.description}</p>
            <div className="flex flex-wrap items-stretch gap-4">
              <RollButton
                href={HERO_COPY.primaryCta.href}
                pill={false}
                size="lg"
                variant="site-primary"
              >
                {HERO_COPY.primaryCta.label}
              </RollButton>
              <RollButton
                className="h-auto min-h-site-control-lg"
                href={HERO_COPY.secondaryCta.href}
                pill={false}
                size="md"
                variant="site-glass"
              >
                {HERO_COPY.secondaryCta.label}
              </RollButton>
            </div>
          </div>
          <HeroLoopCard className="mt-12 lg:absolute lg:top-[215px] lg:left-[619px] lg:mt-0" />
        </div>
      </div>
    </section>
  );
}
