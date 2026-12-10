import { HEALTHTECH_CARDS, HEALTHTECH_CASES, HEALTHTECH_COPY } from '../../industry-content';
import { CaseStudyCard } from './CaseStudyCard';
import { IndustryShell } from './IndustryShell';
import { NetworkCard } from './NetworkCard';
import { PhotoCard } from './PhotoCard';
import { SafeguardsCard } from './SafeguardsCard';

export function HealthtechSection() {
  return (
    <IndustryShell
      art={
        <img
          alt=""
          className="absolute top-3 left-1/2 w-[360px] max-w-none -translate-x-1/2 opacity-85 md:top-3.5 md:w-[736px]"
          height={1024}
          loading="lazy"
          src="/images/landing/health-lungs.webp"
          width={1024}
        />
      }
      artClassName="h-[180px] md:h-[381px]"
      cards={
        <div className="mx-auto grid max-w-[1161px] grid-cols-1 gap-4 lg:grid-cols-[670fr_475fr]">
          <div className="grid grid-cols-1 content-start gap-4">
            <SafeguardsCard />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <PhotoCard
                imageClassName="top-[-168px] left-[6px] h-[574px] w-[323px]"
                src="/images/landing/health-tablet.webp"
                title={HEALTHTECH_CARDS.tablet}
              />
              <PhotoCard
                imageClassName="top-[-42px] left-0 h-[422px] w-[317px] object-fill"
                src="/images/landing/health-stethoscope.webp"
                title={HEALTHTECH_CARDS.stethoscope}
                titleClassName="left-[25px] max-w-[263px]"
              />
            </div>
          </div>
          <NetworkCard />
        </div>
      }
      cases={HEALTHTECH_CASES.map((study) => (
        <CaseStudyCard key={study.id} study={study} />
      ))}
      casesClassName="md:mt-[212px]"
      description={HEALTHTECH_COPY.description}
      glowClassName="[--site-glow-ry:600px] [--site-glow-rx:780px] [--site-glow-y:170px] [--site-glow:var(--color-site-glow-health)]"
      id="healthtech"
      title={HEALTHTECH_COPY.title}
    />
  );
}
