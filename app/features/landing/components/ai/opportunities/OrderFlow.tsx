import { type ReactNode, useRef } from 'react';

import { cn } from '@/shared/lib/utils';

import { ORDER_FLOW_STEPS } from '../../../ai-opportunities-content';
import { ArrowHead, CheckCircleGlyph, StorefrontGlyph, UserGearGlyph } from './order-flow-icons';
import { useOrderFlowStep } from './use-order-flow-step';

interface FlowStepProps {
  children: ReactNode;
  label: string;
  lit: boolean;
  tone?: 'primary' | 'success';
}

function FlowStep({ children, label, lit, tone = 'primary' }: FlowStepProps) {
  const success = tone === 'success';

  return (
    <div className="flex shrink-0 flex-col items-center gap-3 900:flex-row 900:gap-4">
      <div
        className={cn(
          'relative flex size-14 items-center justify-center overflow-clip rounded-xl border-2 transition-colors duration-500 ease-in-out motion-reduce:transition-none 900:size-18',
          lit
            ? cn(
                'bg-white-a14 text-white',
                success ? 'border-success-350/70 text-success-350' : 'border-primary-light/70',
              )
            : 'border-white-a10 bg-white-a05 text-white-a50',
        )}
      >
        {children}
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 ease-in-out inset-shadow-glow motion-reduce:transition-none',
            success ? '[--glow:var(--color-success-350)]' : '[--glow:var(--color-primary-light)]',
            lit && 'opacity-100',
          )}
        />
      </div>
      <span
        className={cn(
          'w-20 text-center font-display text-body-base font-medium transition-colors duration-500 ease-in-out motion-reduce:transition-none 900:w-auto 900:text-left 900:text-body-lg 900:whitespace-nowrap',
          lit ? (success ? 'text-success-350' : 'text-white') : 'text-white-a50',
        )}
      >
        {label}
      </span>
    </div>
  );
}

function FlowArrow({ filled, resetting }: { filled: boolean; resetting: boolean }) {
  return (
    <div className="relative mt-5.5 flex min-w-0 flex-1 items-center self-start 900:mt-0 900:self-auto">
      <div className="h-0.5 flex-1 rounded-full bg-white-a20" />
      <ArrowHead
        className={cn(
          'size-3 shrink-0 transition-colors ease-in-out motion-reduce:transition-none',
          resetting ? 'duration-500' : 'duration-900',
          filled ? 'text-primary-light' : 'text-white-a20',
        )}
      />
      <span
        aria-hidden
        className={cn(
          'absolute top-1/2 right-3 left-0 h-0.5 origin-left -translate-y-1/2 rounded-full bg-primary-light transition-transform ease-in-out motion-reduce:transition-none',
          resetting ? 'duration-500' : 'duration-900',
          filled ? 'scale-x-100' : 'scale-x-0',
        )}
      />
    </div>
  );
}

/** Claim received, BackOps processes, Claim processed: the lines fill and the tiles light up in turn, then it loops. */
export function OrderFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const step = useOrderFlowStep(ref);
  const [received, processes, processed] = ORDER_FLOW_STEPS;
  const resetting = step === 1;

  return (
    <div className="flex w-full items-center gap-2 900:gap-5" ref={ref}>
      <FlowStep label={received} lit>
        <StorefrontGlyph />
      </FlowStep>
      <FlowArrow filled={step >= 2} resetting={resetting} />
      <FlowStep label={processes} lit={step >= 3}>
        <UserGearGlyph />
      </FlowStep>
      <FlowArrow filled={step >= 4} resetting={resetting} />
      <FlowStep label={processed} lit={step >= 5} tone="success">
        <CheckCircleGlyph />
      </FlowStep>
    </div>
  );
}
