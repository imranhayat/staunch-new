import type { CSSProperties, ReactNode } from 'react';

import { ShowcaseCard } from './ShowcaseCard';
import { useStickyShowcase } from './useStickyShowcase';

const TAB_COUNT = 4;

/** Scrolls the heading and card as one pinned block, stepping through the tabs (not on phones). */
export function ShowcaseStage({ head }: { head: ReactNode }) {
  const { cardRef, index, pin, select, trackRef } = useStickyShowcase(TAB_COUNT);
  const pinned = pin !== null;
  const scale: CSSProperties | undefined =
    pinned && pin.zoom < 1
      ? {
          marginBottom: pin.height * (pin.zoom - 1),
          transform: `scale(${pin.zoom})`,
          transformOrigin: '50% 0',
        }
      : undefined;

  return (
    <div className="relative" ref={trackRef} style={pinned ? { height: pin.len } : undefined}>
      <div style={pinned ? { position: 'sticky', top: pin.top } : undefined}>
        <div className="relative flow-root">
          {head}
          <div className="mt-10 md:mt-16">
            <ShowcaseCard
              cardRef={cardRef}
              index={index}
              onSelect={select}
              pinned={pinned}
              style={scale}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
