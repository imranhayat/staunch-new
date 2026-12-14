import { useInView } from 'motion/react';
import { type CSSProperties, type KeyboardEvent, useEffect, useRef, useState } from 'react';

import { Appear } from '@/shared/motion/reveal';

import { AI_INDUSTRIES, AI_INDUSTRY_COPY } from '../../../ai-industry-content';
import { IndustryBackdrop } from './IndustryBackdrop';
import { IndustryItem } from './IndustryItem';

const TITLE_ID = 'ai-industries-title';
const COUNT = AI_INDUSTRIES.length;
/** Width of a folded industry on desktop; the active one takes the rest of the row. */
const FOLDED_WIDTH = 86;
const ACTIVE_WIDTH = `calc(100% - ${FOLDED_WIDTH * (COUNT - 1)}px)`;

const buttonId = (id: string) => `ai-industry-${id}`;
const panelId = (id: string) => `ai-industry-panel-${id}`;
const wrap = (next: number) => (next + COUNT) % COUNT;

const columnsFor = (active: number) =>
  AI_INDUSTRIES.map((_, position) =>
    position === active ? ACTIVE_WIDTH : `${FOLDED_WIDTH}px`,
  ).join(' ');

export function AiIndustrySection() {
  const [index, setIndex] = useState(0);
  const [armed, setArmed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const focusAfterRender = useRef(false);
  const nearViewport = useInView(sectionRef, { amount: 0, margin: '600px 0px', once: true });

  useEffect(() => {
    if (!focusAfterRender.current) return;
    focusAfterRender.current = false;
    buttonRefs.current[index]?.focus();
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
      <div
        aria-label={AI_INDUSTRY_COPY.listLabel}
        className="relative mt-auto flex flex-col md:grid md:h-[650px] md:[grid-template-columns:var(--industry-columns)] md:transition-[grid-template-columns] md:duration-500 md:ease-out motion-reduce:md:transition-none"
        role="group"
        style={{ '--industry-columns': columnsFor(index) } as CSSProperties}
      >
        {AI_INDUSTRIES.map((industry, position) => (
          <IndustryItem
            active={position === index}
            buttonId={buttonId(industry.id)}
            buttonRef={(node) => {
              buttonRefs.current[position] = node;
            }}
            industry={industry}
            key={industry.id}
            onKeyDown={(event) => handleKeyDown(event, position)}
            onSelect={() => select(position)}
            panelId={panelId(industry.id)}
          />
        ))}
      </div>
    </section>
  );
}
