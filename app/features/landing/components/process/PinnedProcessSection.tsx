import { useMemo, useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { Appear } from '@/shared/motion/reveal';

import { processStages, type ProcessSubject, WEB_APP_PROCESS_COPY } from '../../webapp-content';
import { ProcessCard } from './ProcessCard';
import { usePinnedProcess } from './use-pinned-process';

interface PinnedProcessSectionProps {
  /** The section's id; the heading's id is `<id>-title`. */
  id: string;
  /** What the Maintain stage says it watches over: "the live web app", "the live software". */
  subject: ProcessSubject;
}

/**
 * "Our Approach": the page holds still while the six stage cards open as you scroll (the heading travels down beside
 * them), then moves on after the sixth. Without scripting, under reduced motion, or on a screen too short or tall to
 * pin, it is a plain list of open cards.
 */
export function PinnedProcessSection({ id, subject }: PinnedProcessSectionProps) {
  const track = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const refs = useMemo(() => ({ frame, head, list, section, track }), []);
  const pinned = usePinnedProcess(refs);
  const titleId = `${id}-title`;
  const stages = useMemo(() => processStages(subject), [subject]);

  return (
    <div ref={track}>
      <noscript>
        <style>
          {`#${id} .web-process-open{grid-template-rows:1fr!important}#${id} .web-process-text{opacity:1!important}`}
        </style>
      </noscript>
      <section
        aria-labelledby={titleId}
        className={cn(
          'bg-neutral-2250 px-(--page-gutter) py-(--section-gap) text-white',
          pinned &&
            'web-process-pinned sticky top-0 box-border scroll-mb-(--section-gap) overflow-hidden py-0',
        )}
        id={id}
        ref={section}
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
                ? 'will-change-transform max-900:pt-24 max-sm:gap-3 max-sm:pt-20 900:self-start 900:pt-(--section-gap)'
                : '900:sticky 900:top-(--section-gap)',
            )}
            ref={head}
          >
            <Appear
              as="h2"
              className="text-h2 font-medium"
              id={titleId}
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
                pinned && 'pt-(--section-gap) will-change-transform max-900:pt-0',
              )}
              ref={list}
            >
              {stages.map((stage, index) => (
                <ProcessCard index={index} key={stage.id} open={!pinned} stage={stage} />
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
