import { useRef } from 'react';

import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';

import { WEB_APP_HERO_COPY } from '../../../webapp-content';
import { useHeroDepth } from './use-hero-depth';

const { description, primaryCta, ridge, screens, secondaryCta, sky, title } = WEB_APP_HERO_COPY;

/** The hero: the copy over a moorland sky, with a window cycling through our web apps. The layers drift apart as the page scrolls. */
export function WebAppHeroSection() {
  const ref = useRef<HTMLElement>(null);
  useHeroDepth(ref);

  return (
    <section
      aria-labelledby="web-app-hero-title"
      className="web-hero relative isolate flex flex-col items-center overflow-hidden bg-black text-white"
      id="web-app-hero"
      ref={ref}
    >
      <img
        alt=""
        aria-hidden
        className="web-hero-sky"
        decoding="async"
        fetchPriority="high"
        height={sky.height}
        src={sky.src}
        width={sky.width}
      />
      <div className="web-hero-copy relative z-2 mx-auto flex w-full max-w-240 flex-col items-center gap-4 px-(--page-gutter) pt-(--hero-top) text-center">
        <h1 className="text-h1 font-medium" id="web-app-hero-title">
          {title.map((line, index) => (
            <Entrance as="span" className="block" delayMs={index * 100} key={line}>
              {index > 0 ? ' ' : null}
              {line}
            </Entrance>
          ))}
        </h1>
        <Entrance
          as="p"
          className="max-w-180 font-sans text-body-lg text-white-a85 md:text-heading-md md:leading-7"
          delayMs={200}
        >
          {description}
        </Entrance>
        <Entrance className="mt-10 flex flex-wrap items-stretch justify-center gap-3" delayMs={400}>
          <CtaButton compact href={primaryCta.href} size="lg" variant="site-primary">
            {primaryCta.label}
          </CtaButton>
          <CtaButton compact href={secondaryCta.href} size="lg" variant="site-glass">
            {secondaryCta.label}
          </CtaButton>
        </Entrance>
      </div>
      <div className="web-hero-stage">
        <div className="web-hero-window rounded-30 border-15 border-black-a14 max-md:rounded-2xl max-md:border-8">
          <div className="relative aspect-1482/1062 overflow-hidden rounded-lg bg-neutral-2250">
            {screens.map((screen, index) => (
              <img
                alt={screen.alt}
                className="web-hero-slide"
                decoding="async"
                height={1062}
                key={screen.src}
                loading={index === 0 ? 'eager' : 'lazy'}
                src={screen.src}
                style={{ animationDelay: `${index * 4 - 16}s` }}
                width={1482}
              />
            ))}
          </div>
        </div>
      </div>
      <div aria-hidden className="web-hero-ridge">
        <img alt="" decoding="async" height={ridge.height} src={ridge.src} width={ridge.width} />
      </div>
      <div aria-hidden className="web-hero-night" />
    </section>
  );
}
