import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';
import { LettersIn } from '@/shared/motion/text';

import { AI_HERO_COPY } from '../../../ai-hero-content';
import { GradientBorder } from './GradientBorder';
import { HeroGlow } from './HeroGlow';
import { HeroGuides } from './HeroGuides';
import { HeroRobot } from './HeroRobot';

const BUTTON_TEXT = 'text-[length:var(--text-body-sm)]';

export function AiHeroSection() {
  return (
    <section
      aria-labelledby="ai-hero-title"
      className="relative isolate flex flex-col overflow-hidden bg-neutral-2200 pt-24 lg:min-h-225 lg:pb-21"
      id="ai-hero"
    >
      <HeroGlow />
      <HeroGuides />
      <div className="relative mx-auto flex w-full max-w-310 flex-1 flex-col lg:flex-row lg:items-center lg:px-6 1286:px-0">
        <div className="relative z-10 px-6 pt-12 pb-10 lg:pt-0 lg:pb-1 lg:pl-8">
          <h1
            className="font-display text-display font-medium text-fg-inverse sm:text-display-sm"
            id="ai-hero-title"
          >
            <LettersIn text={AI_HERO_COPY.titleLead} />
            <Entrance
              as="span"
              className="relative mt-2 block w-fit max-w-full"
              delayMs={200}
              kind="fade"
            >
              <GradientBorder />
              <span className="block px-5 pt-0.5 pb-1">
                <LettersIn text={AI_HERO_COPY.titleAccent} />
              </span>
            </Entrance>
          </h1>
          <div className="mt-5 flex max-w-105 flex-col gap-6">
            <Entrance as="p" className="font-display text-body-base text-white-a70" delayMs={900}>
              {AI_HERO_COPY.description}
            </Entrance>
            <Entrance className="flex flex-wrap items-stretch gap-2.5" delayMs={1050}>
              <CtaButton
                className={BUTTON_TEXT}
                href={AI_HERO_COPY.primaryCta.href}
                size="md"
                variant="site-white"
              >
                {AI_HERO_COPY.primaryCta.label}
              </CtaButton>
              <CtaButton
                className={BUTTON_TEXT}
                href={AI_HERO_COPY.secondaryCta.href}
                size="md"
                variant="site-glass"
              >
                {AI_HERO_COPY.secondaryCta.label}
              </CtaButton>
            </Entrance>
          </div>
        </div>
      </div>
      <HeroRobot className="relative z-[2] -mt-10 h-[min(70vw,--spacing(110))] min-h-75 w-full lg:absolute lg:w-auto lg:top-24 lg:bottom-21 lg:mt-0 lg:h-auto lg:min-h-0 lg:max-1286:inset-x-6 1286:inset-x-[calc(50%---spacing(155))]" />
    </section>
  );
}
