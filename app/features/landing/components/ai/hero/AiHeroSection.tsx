import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';

import { AI_HERO_COPY } from '../../../ai-hero-content';
import { GradientBorder } from './GradientBorder';
import { HeroGlow } from './HeroGlow';
import { HeroGuides } from './HeroGuides';
import { HeroRobot } from './HeroRobot';

export function AiHeroSection() {
  return (
    <section
      aria-labelledby="ai-hero-title"
      className="relative isolate flex flex-col overflow-hidden bg-neutral-2200 pt-(--hero-top) lg:min-h-225 lg:pb-21"
      id="ai-hero"
    >
      <HeroGlow />
      <HeroGuides />
      <div className="relative flex w-full flex-1 flex-col px-(--page-gutter)">
        <div className="mx-auto flex w-full max-w-content flex-1 flex-col lg:flex-row lg:items-start">
          <div className="relative z-10 pb-10 lg:pb-1">
            <h1
              className="text-h1 font-medium text-white max-md:text-[length:min(--spacing(6.5),calc((100vw-(--spacing(8)))/13.8))] max-md:leading-8.5 max-md:tracking-tight max-md:whitespace-nowrap"
              id="ai-hero-title"
            >
              <Entrance as="span" className="block" kind="rise">
                {AI_HERO_COPY.titleLead}
              </Entrance>
              <Entrance
                as="span"
                className="relative mt-2 block w-fit max-w-full"
                delayMs={200}
                kind="fade"
              >
                <GradientBorder />
                <span className="block px-5 pt-0.5 pb-1">{AI_HERO_COPY.titleAccent}</span>
              </Entrance>
            </h1>
            <div className="mt-6 flex max-w-140 flex-col gap-8">
              <Entrance
                as="p"
                className="font-display text-lead text-white-a70 max-md:text-body-lg"
                delayMs={900}
              >
                {AI_HERO_COPY.description}
              </Entrance>
              <Entrance className="flex flex-wrap items-stretch gap-2.5" delayMs={1050}>
                <CtaButton
                  compact
                  href={AI_HERO_COPY.primaryCta.href}
                  size="lg"
                  variant="site-white"
                >
                  {AI_HERO_COPY.primaryCta.label}
                </CtaButton>
                <CtaButton
                  compact
                  href={AI_HERO_COPY.secondaryCta.href}
                  size="lg"
                  variant="site-glass"
                >
                  {AI_HERO_COPY.secondaryCta.label}
                </CtaButton>
              </Entrance>
            </div>
          </div>
        </div>
      </div>
      <HeroRobot className="relative z-2 -mt-10 h-[min(70vw,--spacing(110))] min-h-75 w-full lg:absolute lg:w-auto lg:top-24 lg:bottom-21 lg:mt-0 lg:h-auto lg:min-h-0 lg:max-1286:inset-x-6 1286:inset-x-[calc(50%---spacing(155))]" />
    </section>
  );
}
