import { useRef } from 'react';

import { COMPANY_HERO } from '../../company-content';
import { FLAG_CANVAS } from './sand-hero/flag-renderer';
import { useSandHero } from './sand-hero/use-sand-hero';

export function CompanyHero() {
  const rootRef = useRef<HTMLElement>(null);
  const sandRef = useRef<HTMLCanvasElement>(null);
  const flagRef = useRef<HTMLCanvasElement>(null);
  useSandHero({ flag: flagRef, root: rootRef, sand: sandRef }, COMPANY_HERO.flagLogo);

  return (
    <section
      aria-labelledby="company-title"
      className="relative h-220 overflow-x-clip bg-white dark:bg-neutral-2200"
      id="company-hero"
      ref={rootRef}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-full bg-linear-to-b from-primary-600 via-primary-150 to-white dark:to-neutral-2200"
      />
      <canvas
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 h-360 w-full origin-[50%_calc(--spacing(167.5))] -translate-y-42 scale-y-75 mask-[linear-gradient(to_bottom,black_calc(--spacing(230)),transparent_calc(--spacing(292.5)))]"
        ref={sandRef}
      />
      <canvas
        aria-label="Staunch flag waving"
        className="pointer-events-none absolute top-[calc(var(--hero-top)+--spacing(60.5))] left-[calc(50%-(--spacing(32.5)))] h-80 w-110 -translate-y-42 max-md:translate-x-10 max-md:-translate-y-24.5"
        height={FLAG_CANVAS.height}
        ref={flagRef}
        role="img"
        width={FLAG_CANVAS.width}
      />
      <h1
        className="absolute inset-x-0 top-(--hero-top) m-0 px-(--page-gutter) text-center text-h1 font-medium tracking-[-0.035em] text-white text-shadow-soft"
        id="company-title"
      >
        {COMPANY_HERO.title}
      </h1>
    </section>
  );
}
