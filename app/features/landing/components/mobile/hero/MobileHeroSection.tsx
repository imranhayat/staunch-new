import { Fragment, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';

import {
  MOBILE_ACCENTS,
  MOBILE_HERO_COPY,
  MOBILE_TABS,
  type MobileAccent,
  type MobilePlatform,
  mobileScreenSrc,
  type MobileTabKey,
} from '../../../mobile-content';
import { CapabilityTabs } from './CapabilityTabs';
import { DeviceFrame } from './DeviceFrame';
import { LiveControls } from './LiveControls';

const { description, primaryCta, secondaryCta, titleLines } = MOBILE_HERO_COPY;

/** The hero: the copy, then five capability tabs beside a phone that shows each one, with controls for platform, accent and dark mode. */
export function MobileHeroSection() {
  const [tabKey, setTabKey] = useState<MobileTabKey>('push');
  const [platform, setPlatform] = useState<MobilePlatform>('ios');
  const [accent, setAccent] = useState<MobileAccent>('blue');
  const [dark, setDark] = useState(false);

  const tab = MOBILE_TABS.find((item) => item.key === tabKey) ?? MOBILE_TABS[0];
  const scope = MOBILE_ACCENTS.find((item) => item.key === accent)?.scopeClassName;

  return (
    <section
      aria-labelledby="mobile-hero-title"
      className="relative isolate bg-white text-neutral-2200 dark:bg-neutral-2200 dark:text-white"
      data-nav-tone="on-dark"
      id="mobile-hero"
    >
      <div className="mobile-hero-glow px-(--page-gutter) pt-(--hero-top)">
        <div className="mx-auto flex max-w-240 flex-col items-center gap-4 text-center text-white">
          <h1 className="text-h1 font-medium" id="mobile-hero-title">
            {titleLines.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && ' '}
                <Entrance as="span" className="block" delayMs={index * 100}>
                  {line}
                </Entrance>
              </Fragment>
            ))}
          </h1>
          <Entrance as="p" className="max-w-180 font-sans text-body-lg" delayMs={200}>
            {description}
          </Entrance>
          <Entrance
            className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-4"
            delayMs={400}
          >
            <CtaButton compact href={primaryCta.href} size="lg" variant="site-primary">
              {primaryCta.label}
            </CtaButton>
            <CtaButton compact href={secondaryCta.href} size="lg" variant="site-white">
              {secondaryCta.label}
            </CtaButton>
          </Entrance>
        </div>
      </div>
      <div className="px-(--page-gutter)">
        <div
          className={cn(
            'mx-auto mt-(--section-gap) grid max-w-content grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2 lg:grid-cols-[--spacing(75)_minmax(0,1fr)_--spacing(70)]',
            scope,
          )}
        >
          <CapabilityTabs onSelect={setTabKey} selected={tabKey} />
          <div
            aria-labelledby={`mobile-tab-${tab.key}`}
            className="mobile-panel md:order-first md:col-span-full lg:order-none lg:col-span-1"
            id="mobile-screen"
            role="tabpanel"
          >
            <DeviceFrame
              alt={tab.alt}
              dark={dark}
              homeBar={tab.key !== 'api'}
              low={tab.low}
              platform={platform}
              src={mobileScreenSrc(tab.key, platform, accent, dark ? 'dark' : 'light')}
            />
          </div>
          <LiveControls
            accent={accent}
            dark={dark}
            onAccent={setAccent}
            onDark={setDark}
            onPlatform={setPlatform}
            platform={platform}
          />
        </div>
      </div>
    </section>
  );
}
