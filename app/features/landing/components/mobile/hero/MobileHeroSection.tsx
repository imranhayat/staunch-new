import { useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';
import { Link } from '@/shared/ui/link';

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

const { description, primaryCta, secondaryCta, title } = MOBILE_HERO_COPY;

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
      className="bg-white px-(--page-gutter) pt-(--hero-top) text-neutral-2200 dark:bg-neutral-2200 dark:text-white"
      data-nav-tone="on-light"
      id="mobile-hero"
    >
      <div className="mx-auto flex max-w-240 flex-col items-center gap-4 text-center">
        <h1 className="text-h1 font-medium" id="mobile-hero-title">
          <Entrance as="span" className="block">
            {title}
          </Entrance>
        </h1>
        <Entrance
          as="p"
          className="max-w-180 font-sans text-body-lg text-neutral-850 dark:text-neutral-400"
          delayMs={200}
        >
          {description}
        </Entrance>
        <Entrance
          className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-4"
          delayMs={400}
        >
          <CtaButton compact href={primaryCta.href} size="lg" variant="site-primary">
            {primaryCta.label}
          </CtaButton>
          <Link href={secondaryCta.href} tone="inherit">
            {secondaryCta.label}
          </Link>
        </Entrance>
      </div>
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
    </section>
  );
}
