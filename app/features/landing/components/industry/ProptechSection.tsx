import { PROPTECH_CASES, PROPTECH_COPY } from '../../industry-content';
import { IndustryShell } from './IndustryShell';
import { ProptechKeysCard } from './ProptechKeysCard';
import { ProptechNetworkCard } from './ProptechNetworkCard';
import { ProptechShowingsCard } from './ProptechShowingsCard';
import { Reveal } from './Reveal';

const [firstLine, secondLine] = PROPTECH_COPY.description;

export function ProptechSection() {
  return (
    <IndustryShell
      className="pb-0 max-md:pb-10"
      art={
        <img
          alt=""
          className="absolute top-0 left-1/2 w-75 max-w-none -translate-x-1/2 md:top-2.5 md:left-[calc(50%---spacing(89))] md:w-175 md:translate-x-0"
          height={1254}
          loading="lazy"
          src="/images/landing/prop-house.webp"
          width={1254}
        />
      }
      artClassName="h-40 md:h-109"
      cards={
        <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[475fr_670fr]">
          <Reveal>
            <ProptechNetworkCard />
          </Reveal>
          <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-4">
            <Reveal delay={0.1}>
              <ProptechKeysCard />
            </Reveal>
            <Reveal delay={0.2}>
              <ProptechShowingsCard />
            </Reveal>
          </div>
        </div>
      }
      cases={PROPTECH_CASES}
      casesClassName="md:mt-55"
      description={
        <>
          {firstLine} <br className="hidden md:inline" />
          {secondLine}
        </>
      }
      glowClassName="[--radial-glow-ry:--spacing(155)] [--radial-glow-rx:--spacing(175)] [--radial-glow-y:--spacing(0)] [--radial-glow-color:var(--color-info-1100)]"
      id="proptech"
      title={PROPTECH_COPY.title}
    />
  );
}
