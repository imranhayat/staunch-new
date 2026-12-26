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
      className="relative h-270 overflow-x-clip bg-white dark:bg-neutral-2200"
      id="company-hero"
      ref={rootRef}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-225 bg-linear-to-b from-primary-600 via-primary-150 to-white dark:to-neutral-2200"
      />
      <canvas
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 h-360 w-full dark:mask-[linear-gradient(to_bottom,black_55%,transparent_75%)]"
        ref={sandRef}
      />
      <canvas
        aria-label="Staunch flag waving"
        className="pointer-events-none absolute top-111.5 left-[calc(50%-(--spacing(32.5)))] h-80 w-110"
        height={FLAG_CANVAS.height}
        ref={flagRef}
        role="img"
        width={FLAG_CANVAS.width}
      />
      <h1
        className="absolute inset-x-0 top-51 m-0 px-6 text-center font-display text-[length:clamp(--spacing(14),7.5vw,--spacing(27))] leading-none font-medium tracking-[-0.035em] text-white text-shadow-soft"
        id="company-title"
      >
        {COMPANY_HERO.title}
      </h1>
    </section>
  );
}
