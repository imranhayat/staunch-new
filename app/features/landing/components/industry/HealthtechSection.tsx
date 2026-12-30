import { HEALTHTECH_CARDS, HEALTHTECH_CASES, HEALTHTECH_COPY } from '../../industry-content';
import { IndustryShell } from './IndustryShell';
import { NetworkCard } from './NetworkCard';
import { PhotoCard } from './PhotoCard';
import { Reveal } from './Reveal';
import { SafeguardsCard } from './SafeguardsCard';

export function HealthtechSection() {
  return (
    <IndustryShell
      className="pb-0 max-md:pb-10"
      art={
        <img
          alt=""
          className="absolute top-3 left-1/2 w-90 max-w-none -translate-x-1/2 opacity-85 md:top-3.5 md:w-184"
          height={1024}
          loading="lazy"
          sizes="(min-width: 768px) 736px, 360px"
          src="/images/landing/health-lungs.webp"
          srcSet="/images/landing/health-lungs-640.webp 640w, /images/landing/health-lungs.webp 1024w"
          width={1024}
        />
      }
      artClassName="h-45 md:h-95"
      cards={
        <div className="grid grid-cols-1 gap-4 1200:grid-cols-[670fr_475fr]">
          <div className="grid grid-cols-1 content-start gap-4">
            <Reveal>
              <SafeguardsCard />
            </Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Reveal delay={0.1}>
                <PhotoCard
                  box={{ height: 585, left: 0, top: -173, width: 329 }}
                  src="/images/landing/health-tablet.webp"
                  title={HEALTHTECH_CARDS.tablet}
                />
              </Reveal>
              <Reveal delay={0.2}>
                <PhotoCard
                  box={{ height: 422, left: 0, top: -42, width: 317 }}
                  src="/images/landing/health-stethoscope.webp"
                  title={HEALTHTECH_CARDS.stethoscope}
                  titleClassName="left-6 max-w-66"
                />
              </Reveal>
            </div>
          </div>
          <Reveal delay={0.15}>
            <NetworkCard />
          </Reveal>
        </div>
      }
      cases={HEALTHTECH_CASES}
      casesClassName="md:mt-53"
      description={HEALTHTECH_COPY.description}
      glowClassName="max-lg:opacity-100! max-lg:transform-none! [--radial-glow-ry:--spacing(150)] [--radial-glow-rx:--spacing(195)] [--radial-glow-y:--spacing(43)] [--radial-glow-color:var(--color-success-450)]"
      id="healthtech"
      title={HEALTHTECH_COPY.title}
    />
  );
}
