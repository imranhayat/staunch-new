import { type CSSProperties, type KeyboardEvent, type RefObject, useRef } from 'react';

import { cn } from '@/shared/lib/utils';

import { HEALTHTECH_SHOWCASE_COPY, HEALTHTECH_SHOWCASE_TABS } from '../../../healthtech-content';
import { ShowcaseArrow } from './ShowcaseArrow';
import { ShowcasePanel } from './ShowcasePanel';
import { ShowcaseTabButton } from './ShowcaseTabButton';

const COUNT = HEALTHTECH_SHOWCASE_TABS.length;
// Stem x-offset under each tab: tab centres sit 1.5 and 0.5 pitches either side of the card centre.
const STEM_OFFSET = [
  '-translate-x-[calc(50%+--spacing(21))] md:-translate-x-[calc(50%+--spacing(36))]',
  '-translate-x-[calc(50%+--spacing(7))] md:-translate-x-[calc(50%+--spacing(12))]',
  'translate-x-[calc(--spacing(7)-50%)] md:translate-x-[calc(--spacing(12)-50%)]',
  'translate-x-[calc(--spacing(21)-50%)] md:translate-x-[calc(--spacing(36)-50%)]',
] as const;
const tabId = (id: string) => `healthtech-tab-${id}`;
const panelId = (id: string) => `healthtech-panel-${id}`;

interface ShowcaseCardProps {
  cardRef: RefObject<HTMLDivElement | null>;
  index: number;
  onSelect: (index: number) => void;
  /** True while the card is pinned to the viewport (desktop only): tighter spacing so it fits. */
  pinned: boolean;
  style?: CSSProperties;
}

export function ShowcaseCard({ cardRef, index, onSelect, pinned, style }: ShowcaseCardProps) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (next: number) => {
    onSelect(next);
    buttons.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, current: number) => {
    const targets: Record<string, number | undefined> = {
      ArrowLeft: (current + COUNT - 1) % COUNT,
      ArrowRight: (current + 1) % COUNT,
      End: COUNT - 1,
      Home: 0,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    move(next);
  };

  return (
    <div
      className={cn(
        'relative isolate mx-auto flex max-w-content flex-col items-center overflow-hidden rounded-[calc(--spacing(10))] px-3 md:rounded-[calc(--spacing(14))] md:px-0',
        'pt-16 pb-6',
        pinned ? 'md:py-8' : 'md:pt-30 md:pb-30',
      )}
      data-pinned={pinned ? '' : undefined}
      ref={cardRef}
      style={style}
    >
      <img
        alt=""
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[130%] w-full object-cover object-[58%_0%]"
        decoding="async"
        height={1073}
        loading="lazy"
        src="/images/healthtech/business-bg.webp"
        width={1800}
      />
      <div className="flex items-center justify-center gap-0.5">
        <ShowcaseArrow direction="previous" onClick={() => move((index + COUNT - 1) % COUNT)} />
        <ul
          aria-label={HEALTHTECH_SHOWCASE_COPY.listLabel}
          className="flex gap-2 md:gap-4"
          role="tablist"
        >
          {HEALTHTECH_SHOWCASE_TABS.map((tab, position) => (
            <ShowcaseTabButton
              active={position === index}
              buttonRef={(node) => {
                buttons.current[position] = node;
              }}
              key={tab.id}
              onKeyDown={(event) => onKeyDown(event, position)}
              onSelect={() => onSelect(position)}
              panelId={panelId(tab.id)}
              tab={tab}
              tabId={tabId(tab.id)}
            />
          ))}
        </ul>
        <ShowcaseArrow direction="next" onClick={() => move((index + 1) % COUNT)} />
      </div>
      <div
        className={cn(
          'relative mt-6 grid w-full max-w-250 rounded-[calc(--spacing(8))] bg-white p-6 text-neutral-2200 dark:bg-neutral-1850 dark:text-white md:rounded-[calc(--spacing(12))] md:p-12',
        )}
      >
        <svg
          aria-hidden
          className={cn(
            'absolute -top-6 left-1/2 h-6 w-6.75 fill-white transition-transform dark:fill-neutral-1850 duration-400 ease-out motion-reduce:transition-none',
            STEM_OFFSET[index],
          )}
          fill="none"
          height={24}
          viewBox="0 0 27 24"
          width={27}
        >
          <path d="M0 0H27C27 0 19.8908 3.5 19.8908 12C19.8908 20.5 27 24 27 24H0C0 24 7.10924 20.5 7.10924 12C7.10924 3.5 0 0 0 0Z" />
        </svg>
        {HEALTHTECH_SHOWCASE_TABS.map((tab, position) => (
          <ShowcasePanel
            active={position === index}
            key={tab.id}
            labelledBy={tabId(tab.id)}
            panelId={panelId(tab.id)}
            position={position - index}
            tab={tab}
          />
        ))}
      </div>
    </div>
  );
}
