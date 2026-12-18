import { Appear } from '@/shared/motion/reveal';

import {
  COMPLIANCE_CARDS,
  type ComplianceCardContent,
  type ComplianceCardId,
} from '../../../healthtech-compliance-content';
import { ComplianceCard } from './ComplianceCard';
import { ComplianceCardArt } from './ComplianceCardArt';

interface CardStyle {
  className: string;
  photo?: boolean;
  surfaceClassName: string;
  tone: 'dark' | 'light';
}

/** Card order on a wide screen: the tall phone card on the left, two columns of two on the right. */
const STYLES: Record<ComplianceCardId, CardStyle> = {
  audit: {
    className: 'lg:col-start-2 lg:row-start-2',
    surfaceClassName: 'bg-primary-100',
    tone: 'light',
  },
  baa: {
    className: 'lg:col-start-3 lg:row-start-1',
    surfaceClassName: 'bg-warning-soft',
    tone: 'light',
  },
  phi: {
    className: 'lg:col-start-1 lg:row-span-2 lg:row-start-1',
    surfaceClassName: 'bg-neutral-1550',
    tone: 'dark',
  },
  rbac: {
    className: 'lg:col-start-2 lg:row-start-1',
    surfaceClassName: 'bg-primary-150',
    tone: 'light',
  },
  routing: {
    className: 'lg:col-start-3 lg:row-start-2',
    photo: true,
    surfaceClassName: 'bg-success-soft',
    tone: 'dark',
  },
};

function Card({ card, index }: { card: ComplianceCardContent; index: number }) {
  const style = STYLES[card.id];

  return (
    <Appear
      as="div"
      className={`min-h-113 ${style.className}`}
      delay={index * 0.08}
      preset="lift"
      trigger="in-view"
    >
      <ComplianceCard
        art={<ComplianceCardArt id={card.id} />}
        className="h-full"
        description={card.description}
        photo={style.photo}
        surfaceClassName={style.surfaceClassName}
        title={card.title}
        tone={style.tone}
      />
    </Appear>
  );
}

export function ComplianceCards() {
  return (
    <div className="mx-auto grid max-w-330 grid-cols-1 gap-4 px-4 md:grid-cols-2 lg:grid-cols-[413fr_438fr_438fr] lg:grid-rows-2 lg:px-0">
      {COMPLIANCE_CARDS.map((card, index) => (
        <Card card={card} index={index} key={card.id} />
      ))}
    </div>
  );
}
