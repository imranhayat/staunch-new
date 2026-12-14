import { CaretLeftIcon } from '@phosphor-icons/react/CaretLeft';
import { CaretRightIcon } from '@phosphor-icons/react/CaretRight';
import { useInView } from 'motion/react';
import { type KeyboardEvent, useEffect, useRef, useState } from 'react';

import { Appear } from '@/shared/motion/reveal';

import { AI_INDUSTRIES, AI_INDUSTRY_COPY, AI_INDUSTRY_WINDOW } from '../../../ai-industry-content';
import { IndustryBackdrop } from './IndustryBackdrop';
import { IndustryPanel, IndustryTab } from './IndustryTab';

const TITLE_ID = 'ai-industries-title';
const COUNT = AI_INDUSTRIES.length;
const LAST_WINDOW_START = COUNT - AI_INDUSTRY_WINDOW;
const arrowClass =
  'absolute top-[233px] z-20 hidden size-9 cursor-pointer place-items-center rounded-full bg-site-glass-10 text-fg-inverse outline-none transition-colors duration-200 hover:bg-site-glass-20 focus-visible:shadow-site-focus-ring motion-reduce:transition-none md:grid';

const tabId = (id: string) => `ai-industry-tab-${id}`;
const panelId = (id: string) => `ai-industry-panel-${id}`;
const wrap = (next: number) => (next + COUNT) % COUNT;

/** The strip shows four industries: the first four, or the last four once one of the later ones is active. */
const windowStart = (active: number) => (active < AI_INDUSTRY_WINDOW ? 0 : LAST_WINDOW_START);

export function AiIndustrySection() {
  const [index, setIndex] = useState(0);
  const [armed, setArmed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const focusAfterRender = useRef(false);
  const nearViewport = useInView(sectionRef, { amount: 0, margin: '600px 0px', once: true });
  const start = windowStart(index);

  useEffect(() => {
    if (!focusAfterRender.current) return;
    focusAfterRender.current = false;
    tabRefs.current[index]?.focus();
  }, [index]);

  const select = (next: number) => {
    setArmed(true);
    setIndex(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, current: number) => {
    const moves: Record<string, number | undefined> = {
      ArrowDown: wrap(current + 1),
      ArrowLeft: wrap(current - 1),
      ArrowRight: wrap(current + 1),
      ArrowUp: wrap(current - 1),
      End: COUNT - 1,
      Home: 0,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    focusAfterRender.current = true;
    select(next);
  };

  return (
    <section
      aria-labelledby={TITLE_ID}
      className="relative isolate flex min-h-[760px] flex-col overflow-hidden bg-site-bg-dark text-fg-inverse md:h-[861px]"
      id="ai-industries"
      ref={sectionRef}
    >
      <IndustryBackdrop activeId={AI_INDUSTRIES[index]?.id ?? ''} armed={armed || nearViewport} />
      <div className="px-6 pt-10 md:px-[55px] md:pt-[55px]">
        <Appear
          as="h2"
          className="font-site-heading text-site-display-sm font-medium md:text-site-display"
          id={TITLE_ID}
          preset="lift"
          trigger="in-view"
        >
          {AI_INDUSTRY_COPY.title}
        </Appear>
      </div>
      <div className="relative mt-auto flex flex-col md:h-[650px]">
        <div aria-hidden className="absolute inset-0 z-10 hidden grid-cols-4 md:grid">
          {AI_INDUSTRIES.slice(start, start + AI_INDUSTRY_WINDOW).map((industry, slot) => (
            <div
              className="cursor-pointer border-l border-site-ai-industry-divider first:border-l-0"
              key={industry.id}
              onClick={() => select(start + slot)}
              role="presentation"
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') select(start + slot);
              }}
            />
          ))}
        </div>
        <button
          aria-label={AI_INDUSTRY_COPY.arrowLabels.previous}
          className={`${arrowClass} left-3`}
          onClick={() => select(wrap(index - 1))}
          type="button"
        >
          <CaretLeftIcon aria-hidden size={16} />
        </button>
        <button
          aria-label={AI_INDUSTRY_COPY.arrowLabels.next}
          className={`${arrowClass} right-3`}
          onClick={() => select(wrap(index + 1))}
          type="button"
        >
          <CaretRightIcon aria-hidden size={16} />
        </button>
        <div className="relative grid grid-cols-1 md:h-full md:grid-cols-4 md:content-end md:pb-8">
          <div aria-label={AI_INDUSTRY_COPY.listLabel} className="contents" role="tablist">
            {AI_INDUSTRIES.map((industry, position) => (
              <IndustryTab
                active={position === index}
                industry={industry}
                key={industry.id}
                onKeyDown={(event) => handleKeyDown(event, position)}
                onSelect={() => select(position)}
                panelId={panelId(industry.id)}
                position={position}
                slot={
                  position >= start && position < start + AI_INDUSTRY_WINDOW
                    ? position - start
                    : null
                }
                tabButtonRef={(node) => {
                  tabRefs.current[position] = node;
                }}
                tabId={tabId(industry.id)}
              />
            ))}
          </div>
          {AI_INDUSTRIES.map((industry, position) => (
            <IndustryPanel
              active={position === index}
              description={industry.description}
              key={industry.id}
              panelId={panelId(industry.id)}
              position={position}
              slot={
                position >= start && position < start + AI_INDUSTRY_WINDOW ? position - start : null
              }
              tabId={tabId(industry.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
