import { useMemo, useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { Appear } from '@/shared/motion/reveal';
import { useReducedMotion } from '@/shared/ui/motion';

import { WEB_APP_PROCESS, WEB_APP_PROCESS_COPY } from '../../../webapp-content';
import { ProcessCard } from '../../webapp/process/ProcessCard';
import { usePinnedStages } from './use-pinned-stages';

const TITLE_ID = 'mobile-process-title';

/**
 * "Our Approach": the page holds still while the six stage cards open one at a time, then moves on after the sixth.
 * Without scripting, under reduced motion, or on a screen too short or tall to pin, it is a plain list of open cards.
 */
export function MobileProcessSection() {
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const refs = useMemo(() => ({ frame, list, wrap }), []);
  const reduced = useReducedMotion();
  const stages = usePinnedStages(refs, WEB_APP_PROCESS.length);
  const { pinned } = stages;

  return (
    <div ref={wrap} style={pinned ? { height: stages.track } : undefined}>
      <noscript>
        <style>
          {
            '#mobile-process .web-process-open{grid-template-rows:1fr!important}#mobile-process .web-process-text{opacity:1!important}'
          }
        </style>
      </noscript>
      <section
        aria-labelledby={TITLE_ID}
        className={cn(
          'bg-neutral-2250 px-(--page-gutter) py-(--section-gap) text-white',
          pinned && 'sticky top-0 box-border overflow-hidden py-0',
        )}
        id="mobile-process"
        style={pinned ? { height: stages.frame } : undefined}
      >
        <div
          className={cn(
            'mx-auto grid w-full max-w-content items-start gap-10 900:grid-cols-[1fr_--spacing(160)] 900:gap-x-16',
            pinned && 'h-full max-900:flex max-900:flex-col max-900:gap-6 900:items-stretch',
          )}
        >
          <div
            className={cn(
              'flex flex-col gap-4',
              pinned
                ? 'pt-(--section-gap) max-900:pt-24 max-sm:gap-3 max-sm:pt-20'
                : '900:sticky 900:top-(--section-gap)',
            )}
          >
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
          <div
            className={cn(pinned && 'min-h-0 overflow-hidden max-900:flex-1 900:h-full')}
            ref={frame}
          >
            <ol
              className={cn(
                'flex flex-col gap-3',
                pinned &&
                  'pt-(--section-gap) transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] max-900:pt-0 motion-reduce:transition-none',
              )}
              ref={list}
              style={pinned ? { transform: `translateY(${-stages.lift}px)` } : undefined}
            >
              {WEB_APP_PROCESS.map((stage, index) => (
                <ProcessCard
                  index={index}
                  key={stage.id}
                  open={reduced || !pinned || index <= stages.open}
                  stage={stage}
                />
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
