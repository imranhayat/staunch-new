import type { CSSProperties } from 'react';

import { CaseContainer } from './CaseContainer';
import type { TechStackItem, TechStackSectionProps } from './TechStackSection';

const CARD_COUNT = 12;
const CARD_OFFSET = 6;

function fanStyle(index: number, items: readonly TechStackItem[]) {
  const item = items[(((CARD_OFFSET - index) % items.length) + items.length) % items.length];
  return { delay: { animationDelay: `${-2 * index}s` }, item } as const;
}

/** A fan of tech cards that rolls round a loop; the centre card lights up in its brand colour. */
export function TechStackFan({ items, label = 'Tech stack' }: TechStackSectionProps) {
  const rootStyle = Object.fromEntries(
    items.slice(0, 4).map((item, position) => [`--fan-glow-${position}`, item.glow]),
  ) as CSSProperties;

  return (
    <CaseContainer className="bg-white pt-(--section-gap) pb-0 dark:bg-neutral-2200">
      <div className="fan" style={rootStyle}>
        <h2 className="relative m-0 pt-14 text-center font-label text-body-sm font-normal tracking-[0.1em] text-success-150 uppercase">
          {label}
        </h2>
        <ul className="fan__names">
          {items.map((item) => (
            <li key={item.name}>{`${item.name}, ${item.category}`}</li>
          ))}
        </ul>
        <div aria-hidden className="fan__stage">
          {Array.from({ length: CARD_COUNT }, (_, index) => {
            const { delay, item } = fanStyle(index, items);
            return (
              <div
                className="fan__card"
                data-tone={item.light ? 'light' : undefined}
                key={index}
                style={{ ...delay, '--brand': item.glow } as CSSProperties}
              >
                <span className="fan__lit" style={delay} />
                <span className="fan__face" style={delay}>
                  <span className="fan__logo">{item.icon}</span>
                  <span className="text-heading-lg font-semibold whitespace-nowrap">
                    {item.name}
                  </span>
                  <span className="font-label text-body-sm font-medium tracking-[0.08em] uppercase">
                    {item.category}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </CaseContainer>
  );
}
