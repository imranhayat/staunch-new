import { COMPANY_HERO } from '../../company-content';

export function CompanyHero() {
  return (
    <section
      aria-labelledby="company-title"
      className="bg-white px-2 pt-2 dark:bg-neutral-2200"
      id="company-hero"
    >
      <div className="relative isolate flex h-120 items-center justify-center overflow-hidden rounded-2xl bg-black md:h-180">
        <img
          alt=""
          aria-hidden
          className="absolute inset-0 -z-10 size-full object-cover"
          decoding="async"
          fetchPriority="high"
          height={720}
          src={COMPANY_HERO.image}
          width={1400}
        />
        <h1
          className="px-6 text-center font-display text-[length:clamp(--spacing(14),7.5vw,--spacing(27))] leading-none font-medium tracking-[-0.035em] text-white"
          id="company-title"
        >
          {COMPANY_HERO.title}
        </h1>
      </div>
    </section>
  );
}
