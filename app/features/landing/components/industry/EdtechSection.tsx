import { EDTECH_CASES, EDTECH_COPY } from '../../industry-content';
import { EdtechInstitutionCard } from './EdtechInstitutionCard';
import { EdtechLmsCard } from './EdtechLmsCard';
import { IndustryShell } from './IndustryShell';
import { Reveal } from './Reveal';

const [firstLine, secondLine] = EDTECH_COPY.description;

export function EdtechSection() {
  return (
    <IndustryShell
      art={
        <img
          alt=""
          className="absolute top-4 left-1/2 w-60 max-w-none -translate-x-1/2 md:left-[calc(50%---spacing(55))] md:w-111 md:translate-x-0"
          height={1254}
          loading="lazy"
          src="/images/landing/edu-folder.webp"
          width={1254}
        />
      }
      artClassName="h-45 md:h-75"
      cards={
        <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-4 1200:w-290 1200:grid-cols-[428fr_717fr]">
          <Reveal>
            <EdtechInstitutionCard />
          </Reveal>
          <Reveal delay={0.12}>
            <EdtechLmsCard />
          </Reveal>
        </div>
      }
      cases={EDTECH_CASES}
      casesClassName="md:mt-50"
      description={
        <>
          {firstLine} <br className="hidden md:inline" />
          {secondLine}
        </>
      }
      glowClassName="[--radial-glow-ry:--spacing(190)] [--radial-glow-rx:--spacing(275)] [--radial-glow-y:--spacing(0)] [--radial-glow-color:var(--color-warning-800)]"
      id="edtech"
      title={EDTECH_COPY.title}
    />
  );
}
