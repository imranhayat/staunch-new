import type { CSSProperties, ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

import { ShowcaseCard } from './ShowcaseCard';
import { useStickyShowcase } from './useStickyShowcase';

const TAB_COUNT = 4;

/** Scrolls the heading and card as one pinned block, stepping through the tabs. */
export function ShowcaseStage({ head }: { head: ReactNode }) {
  const { blockRef, cardRef, index, pin, select, trackRef } = useStickyShowcase(TAB_COUNT);
  const pinned = pin !== null;
  const zoomed = pinned && pin.zoom < 1;
  const scale: CSSProperties | undefined = zoomed
    ? {
        marginBottom: pin.height * (pin.zoom - 1),
        transform: `scale(${pin.zoom})`,
        transformOrigin: '50% 0',
      }
    : undefined;
  const blockStyle = {
    ...(pin?.phone ? scale : undefined),
    ...(pin?.phone ? { '--hv': `${pin.hv}px` } : undefined),
  } as CSSProperties;

  return (
    <div className="relative" ref={trackRef} style={pinned ? { height: pin.len } : undefined}>
      <div style={pinned ? { position: 'sticky', top: pin.top } : undefined}>
        <div className="relative flow-root" ref={blockRef} style={blockStyle}>
          {head}
          <div className={cn(pinned && pin.phone ? 'mt-4' : 'mt-10', 'md:mt-16')}>
            <ShowcaseCard
              cardRef={cardRef}
              index={index}
              onSelect={select}
              pinned={pinned}
              style={pin?.phone ? undefined : scale}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
