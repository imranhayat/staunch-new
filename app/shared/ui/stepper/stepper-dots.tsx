import type { ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';

import {
  dotsBarClass,
  dotsCountClass,
  dotsDotClass,
  dotsDotsClass,
  dotsDotStateClass,
  dotsNameClass,
  dotsNowClass,
} from './constants';
import type { StepperItemProps, StepperProps } from './types';
import { getDotsCurrentIndex, getDotsLabel } from './utils';

type StepperDotsProps = Pick<StepperProps, 'className' | 'getStepCountLabel'> & {
  items: ReactElement<StepperItemProps>[];
  rootProps: Omit<StepperProps, 'children' | 'className' | 'getStepCountLabel'>;
};

export function StepperDots({ className, getStepCountLabel, items, rootProps }: StepperDotsProps) {
  const total = items.length;
  const currentIndex = getDotsCurrentIndex(items.map((item) => item.props.state ?? 'default'));
  const current = items[currentIndex]?.props;
  const countLabel = getStepCountLabel
    ? getStepCountLabel(currentIndex + 1, total)
    : `Step ${currentIndex + 1} of ${total}`;
  const ariaLabel = getDotsLabel(current?.label, currentIndex + 1, total);

  return (
    <div
      aria-label={ariaLabel}
      className={cn(dotsBarClass, className)}
      data-slot="stepper"
      data-variant="dots"
      role="group"
      {...rootProps}
    >
      <span aria-hidden className={dotsDotsClass} data-slot="stepper-dots">
        {items.map((item, index) => {
          const state = item.props.state ?? 'default';

          return (
            <i
              className={cn(dotsDotClass, dotsDotStateClass[state])}
              data-prev={index > 0 ? (items[index - 1].props.state ?? 'default') : undefined}
              data-slot="stepper-dot"
              data-state={state}
              key={item.key ?? index}
            />
          );
        })}
      </span>
      {current?.label != null && current.label !== '' ? (
        <span className={dotsNowClass} data-slot="stepper-now">
          <b className={dotsNameClass}>{current.label}</b>
          {current.description != null && current.description !== '' ? (
            <span>{current.description}</span>
          ) : null}
        </span>
      ) : null}
      <span className={dotsCountClass} data-slot="stepper-count">
        {countLabel}
      </span>
    </div>
  );
}
