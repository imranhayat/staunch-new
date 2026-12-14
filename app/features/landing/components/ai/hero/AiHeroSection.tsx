import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';
import { LettersIn } from '@/shared/motion/text';

import { AI_HERO_COPY } from '../../../ai-hero-content';
import { GradientBorder } from './GradientBorder';
import { HeroGlow } from './HeroGlow';
import { HeroGuides } from './HeroGuides';
import { HeroRobot } from './HeroRobot';

const BUTTON_TEXT = 'text-[length:var(--text-site-ai-btn)]';

export function AiHeroSection() {
  return (
    <section
      aria-labelledby="ai-hero-title"
      className="relative isolate flex flex-col overflow-hidden bg-site-ai-hero-bg min-h-screen pt-24 lg:min-h-[max(720px,100vh)] lg:pb-[84px]"
      id="ai-hero"
    >
      <HeroGlow />
      <HeroGuides />
      <div className="relative mx-auto flex w-full max-w-[1238px] flex-1 flex-col lg:flex-row lg:items-center min-[1024px]:px-6 min-[1286px]:px-0">
        <div className="relative z-10 px-6 pt-12 pb-10 lg:pt-0 lg:pb-1 lg:pl-[30.5px]">
          <h1
            className="font-site-heading text-site-ai-hero-sm font-medium text-fg-inverse sm:text-site-ai-hero"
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
              <span className="block px-[18px] pt-0.5 pb-1">
                <LettersIn text={AI_HERO_COPY.titleAccent} />
              </span>
            </Entrance>
          </h1>
          <div className="mt-[19px] flex max-w-[420px] flex-col gap-[25px]">
            <Entrance
              as="p"
              className="font-site-heading text-site-ai-sub text-site-ai-hero-muted"
              delayMs={900}
            >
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
      <HeroRobot className="relative z-[2] mt-7 h-[min(70vw,440px)] min-h-[300px] w-full lg:absolute lg:w-auto lg:top-24 lg:bottom-[84px] lg:mt-0 lg:h-auto lg:min-h-0 lg:max-[1285px]:inset-x-6 min-[1286px]:inset-x-[calc(50%-619px)]" />
    </section>
  );
}
