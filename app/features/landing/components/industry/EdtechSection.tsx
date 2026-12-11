import { EDTECH_CASES, EDTECH_COPY } from '../../industry-content';
import { EdtechInstitutionCard } from './EdtechInstitutionCard';
import { EdtechLmsCard } from './EdtechLmsCard';
import { IndustryShell } from './IndustryShell';
import { Reveal } from './Reveal';

export function EdtechSection() {
  return (
    <IndustryShell
      art={
        <img
          alt=""
          className="absolute top-[16px] left-1/2 w-[240px] max-w-none -translate-x-1/2 md:left-[calc(50%-221px)] md:w-[444px] md:translate-x-0"
          height={1254}
          loading="lazy"
          src="/images/landing/edu-folder.webp"
          width={1254}
        />
      }
      artClassName="h-[180px] md:h-[300px]"
      cards={
        <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-4 min-[1200px]:w-[1161px] min-[1200px]:grid-cols-[428fr_717fr]">
          <Reveal>
            <EdtechInstitutionCard />
          </Reveal>
          <Reveal delay={0.12}>
            <EdtechLmsCard />
          </Reveal>
        </div>
      }
      cases={EDTECH_CASES}
      casesClassName="md:mt-[201px]"
      description={EDTECH_COPY.description}
      glowClassName="[--site-glow-ry:760px] [--site-glow-rx:1100px] [--site-glow-y:0px] [--site-glow:var(--color-site-glow-edu)]"
      id="edtech"
      title={EDTECH_COPY.title}
    />
  );
}
