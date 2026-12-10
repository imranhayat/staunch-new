import { cn } from '@/shared/lib/utils';

import {
  badgeClass,
  badgeInteractionClass,
  badgeStateClass,
  connectorWrapClass,
  itemDirectionClass,
  itemLayoutClass,
  rootAlignClass,
  rootDirectionClass,
  rootVariantClass,
} from './constants';
import type {
  StepperDirection,
  StepperInteraction,
  StepperItemDirection,
  StepperState,
  StepperVariant,
} from './types';

export function getBadgeClassName(
  state: StepperState,
  interaction: StepperInteraction,
  className?: string,
) {
  const stateClass =
    state === 'default' ? badgeInteractionClass[interaction] : badgeStateClass[state];

  return cn(badgeClass, stateClass, className);
}

export function getItemClassName(
  stepperDirection: StepperDirection,
  itemDirection: StepperItemDirection,
  className?: string,
  distributed = false,
) {
  return cn(
    itemDirectionClass[itemDirection],
    distributed ? itemLayoutClass[`${stepperDirection}-${itemDirection}`] : 'shrink-0',
    className,
  );
}

export function getRootClassName(
  direction: StepperDirection,
  itemDirection: StepperItemDirection,
  className?: string,
  variant: StepperVariant = 'default',
) {
  return cn(
    rootDirectionClass[direction],
    rootAlignClass[`${direction}-${itemDirection}`],
    rootVariantClass[variant],
    className,
  );
}

export function getConnectorWrapClassName(
  direction: StepperDirection,
  itemDirection: StepperItemDirection,
) {
  return connectorWrapClass[`${direction}-${itemDirection}`];
}

export function usesOverlayConnectors(
  stepperDirection: StepperDirection,
  itemDirection: StepperItemDirection,
) {
  return stepperDirection === 'horizontal' && itemDirection === 'vertical';
}

export function hasStepperText(value: unknown) {
  return value != null && value !== '';
}

/** The step the dots bar names: the first current or error step, else the first not yet done, else the last. */
export function getDotsCurrentIndex(states: StepperState[]) {
  const active = states.findIndex((state) => state === 'current' || state === 'error');

  if (active !== -1) return active;

  const pending = states.findIndex((state) => state !== 'success');

  return pending !== -1 ? pending : Math.max(states.length - 1, 0);
}

export function getDotsLabel(label: unknown, current: number, total: number) {
  const base = `Step ${current} of ${total}`;

  return typeof label === 'string' && label !== '' ? `${base}: ${label}` : base;
}
