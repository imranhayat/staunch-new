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
      art={
        <img
          alt=""
          className="absolute top-0 left-1/2 w-[300px] max-w-none -translate-x-1/2 md:top-[10px] md:left-[calc(50%-356px)] md:w-[699px] md:translate-x-0"
          height={1254}
          loading="lazy"
          src="/images/landing/prop-house.webp"
          width={1254}
        />
      }
      artClassName="h-[200px] md:h-[437px]"
      cards={
        <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-4 min-[1200px]:w-[1161px] lg:grid-cols-[475fr_670fr]">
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
      casesClassName="md:mt-[221px]"
      description={
        <>
          {firstLine} <br className="hidden md:inline" />
          {secondLine}
        </>
      }
      glowClassName="[--site-glow-ry:620px] [--site-glow-rx:700px] [--site-glow-y:0px] [--site-glow:var(--color-site-glow-prop)]"
      id="proptech"
      title={PROPTECH_COPY.title}
    />
  );
}
