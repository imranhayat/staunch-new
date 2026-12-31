import { useRef } from 'react';

import { Appear } from '@/shared/motion/reveal';

import { WEB_APP_PROCESS, WEB_APP_PROCESS_COPY } from '../../../webapp-content';
import { ProcessCard } from './ProcessCard';
import { useOpenOnScroll } from './use-open-on-scroll';

const TITLE_ID = 'web-app-process-title';

/** "Our Approach": the heading stays pinned on the left while six stage cards open one by one as they scroll up. */
export function WebAppProcessSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const open = useOpenOnScroll(listRef, WEB_APP_PROCESS.length);

  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-neutral-2250 px-(--page-gutter) py-(--section-gap) text-white"
      id="web-app-process"
    >
      <noscript>
        <style>
          {
            '#web-app-process .web-process-open{grid-template-rows:1fr!important}#web-app-process .web-process-text{opacity:1!important}'
          }
        </style>
      </noscript>
      <div className="mx-auto grid w-full max-w-content items-start gap-10 900:grid-cols-[1fr_--spacing(160)] 900:gap-x-16">
        <div className="flex flex-col gap-4 900:sticky 900:top-(--section-gap)">
          <Appear
            as="h2"
            className="text-h2 font-medium"
            id={TITLE_ID}
            preset="lift"
            trigger="in-view"
          >
            {WEB_APP_PROCESS_COPY.title}
          </Appear>
          <Appear
            as="p"
            className="max-w-105 font-sans text-body-lg text-white-a75 md:text-lead"
            delay={0.08}
            preset="lift"
            trigger="in-view"
          >
            {WEB_APP_PROCESS_COPY.description}
          </Appear>
        </div>
        <ol className="flex flex-col gap-3" ref={listRef}>
          {WEB_APP_PROCESS.map((stage, index) => (
            <ProcessCard index={index} key={stage.id} open={open[index] ?? false} stage={stage} />
          ))}
        </ol>
      </div>
    </section>
  );
}
