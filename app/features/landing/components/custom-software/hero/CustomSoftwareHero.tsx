import { DatabaseIcon } from '@phosphor-icons/react/Database';
import { UsersThreeIcon } from '@phosphor-icons/react/UsersThree';

import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';

import { CTA_COPY } from '../../../closing-content';
import {
  CUSTOM_SOFTWARE_HERO_COPY,
  CUSTOM_SOFTWARE_HERO_STATS,
} from '../../../custom-software-content';
import { FunctionOrbits } from './FunctionOrbits';

const { description, primaryCta, secondaryCta, titleLines } = CUSTOM_SOFTWARE_HERO_COPY;
const { platforms, raised } = CUSTOM_SOFTWARE_HERO_STATS;

/** The hero: a light panel with the copy, business functions turning around the Staunch mark, and two figures. */
export function CustomSoftwareHero() {
  return (
    <section
      aria-labelledby="custom-software-hero-title"
      className="bg-white p-3 pb-0 md:p-6 md:pb-0 dark:bg-neutral-2200"
      data-nav-tone="on-light"
      id="custom-software-hero"
    >
      <div className="csd-panel">
        <div aria-hidden className="csd-grid" />
        <div className="mx-auto flex max-w-288 flex-col items-center gap-4 px-(--page-gutter) text-center">
          <h1 className="text-h1 font-medium" id="custom-software-hero-title">
            <Entrance as="span" className="block">
              {titleLines[0]} <br className="max-900:hidden" />
              {titleLines[1]}
            </Entrance>
          </h1>
          <Entrance
            as="p"
            className="max-w-180 font-sans text-body-lg text-neutral-750 dark:text-white-a75"
            delayMs={200}
          >
            {description}
          </Entrance>
          <Entrance className="mt-4 flex flex-wrap justify-center gap-3" delayMs={400}>
            <CtaButton compact href={primaryCta.href} size="lg" variant="site-primary">
              {primaryCta.label}
            </CtaButton>
            <CtaButton compact href={secondaryCta.href} size="lg" variant="site-soft">
              {secondaryCta.label}
            </CtaButton>
          </Entrance>
        </div>
        <div className="csd-stage">
          <FunctionOrbits />
          <div className="csd-cards">
            <div className="csd-card csd-card-left">
              <ul aria-label="Clients" className="csd-avatars">
                {CTA_COPY.avatars.map((avatar, index) => (
                  <li key={avatar.src}>
                    <img
                      alt={avatar.alt}
                      decoding="async"
                      height={40}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      src={avatar.src}
                      width={40}
                    />
                  </li>
                ))}
              </ul>
              <p className="font-medium">{platforms.title}</p>
              <p className="text-body-sm text-neutral-700 dark:text-neutral-300">
                {platforms.caption}
              </p>
            </div>
            <div className="csd-card csd-card-right">
              <p className="flex items-baseline gap-1 font-stat">
                <span className="text-42 font-normal tracking-tighter text-neutral-1600 dark:text-white">
                  {raised.value}
                </span>
                <span className="text-42 tracking-tighter text-primary">{raised.accent}</span>
              </p>
              <p className="mt-1 text-body-base text-neutral-600 dark:text-neutral-300">
                {raised.caption}
              </p>
            </div>
          </div>
          <div aria-hidden className="csd-mini csd-mini-left">
            <UsersThreeIcon size={28} />
          </div>
          <div aria-hidden className="csd-mini csd-mini-right">
            <DatabaseIcon size={28} />
          </div>
        </div>
      </div>
    </section>
  );
}
