import type {
  StepperDirection,
  StepperInteraction,
  StepperItemDirection,
  StepperState,
  StepperVariant,
} from './types';

export const badgeClass =
  'relative flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full text-body-sm [font-variant-numeric:tabular-nums]';

export const badgeStateClass: Record<StepperState, string> = {
  default: 'border border-solid border-default bg-transparent text-fg-secondary',
  current: 'border-transparent bg-bg-primary text-fg-on-primary',
  success: 'border-transparent bg-bg-success text-fg-on-primary',
  error: 'border-transparent bg-bg-danger text-fg-on-primary',
};

export const badgeInteractionClass: Record<StepperInteraction, string> = {
  default: badgeStateClass.default,
  hover:
    'border border-solid border-strong bg-[image:linear-gradient(var(--state-hover),var(--state-hover))] text-fg-secondary',
};

export const itemDirectionClass: Record<StepperItemDirection, string> = {
  horizontal: 'flex items-center gap-2',
  vertical: 'flex flex-col items-center gap-2',
};

export const itemLayoutClass: Record<`${StepperDirection}-${StepperItemDirection}`, string> = {
  'horizontal-horizontal': 'shrink-0',
  'horizontal-vertical': 'relative min-w-0 flex-1',
  'vertical-horizontal': 'shrink-0',
  'vertical-vertical': 'shrink-0',
};

export const itemLabelClass: Record<StepperItemDirection, string | undefined> = {
  horizontal: undefined,
  vertical: 'w-full items-center text-center',
};

export const overlayConnectorClass =
  'pointer-events-none absolute top-4 left-[calc(50%+--spacing(4))] right-[calc(-50%+--spacing(4))] flex h-0 items-center px-2';

export const rootDirectionClass: Record<StepperDirection, string> = {
  horizontal: 'flex w-full',
  vertical: 'flex flex-col',
};

export const rootAlignClass: Record<`${StepperDirection}-${StepperItemDirection}`, string> = {
  'horizontal-horizontal': 'items-center',
  'horizontal-vertical': 'items-start',
  'vertical-horizontal': 'items-start',
  'vertical-vertical': 'items-center',
};

export const connectorWrapClass: Record<`${StepperDirection}-${StepperItemDirection}`, string> = {
  'horizontal-horizontal': 'flex min-w-0 flex-1 items-center px-2',
  'horizontal-vertical': 'flex h-control-sm min-w-0 flex-1 items-center self-start px-2',
  'vertical-horizontal': 'flex h-control-md w-control-sm shrink-0 items-center justify-center',
  'vertical-vertical': 'flex h-control-md w-control-sm shrink-0 items-center justify-center',
};

/**
 * Design file import wizard (`.imx-steps`): a row with 24px gaps, 12/24 padding and a bottom hairline,
 * the connector lines hidden and the current marker in the accent colour.
 */
export const rootVariantClass: Record<StepperVariant, string | undefined> = {
  default: undefined,
  dots: undefined,
  wizard: [
    'gap-6 border-b border-subtle px-6 py-3',
    '[&_[data-slot=stepper-connector]]:hidden',
    '[&_[data-slot=stepper-badge][data-state=current]]:border-fg-accent [&_[data-slot=stepper-badge][data-state=current]]:bg-fg-accent [&_[data-slot=stepper-badge][data-state=current]]:text-bg-surface',
  ].join(' '),
};

/** `dots` variant: the compact request-card progress bar. */
export const dotsBarClass =
  'flex w-full items-center gap-4 rounded-md bg-bg-muted px-3.5 py-2.5 text-body-base';

export const dotsDotsClass = 'flex min-w-35 flex-none items-center';

export const dotsDotClass = [
  'relative size-2.5 shrink-0 rounded-full not-first:ms-4',
  "not-first:before:absolute not-first:before:top-1/2 not-first:before:right-full not-first:before:h-0.5 not-first:before:w-4 not-first:before:-translate-y-1/2 not-first:before:bg-dot-neutral not-first:before:content-['']",
  'data-[prev=success]:before:bg-dot-success',
].join(' ');

export const dotsDotStateClass: Record<StepperState, string> = {
  default: 'bg-dot-neutral',
  current: 'bg-bg-primary ring-4 ring-bg-primary-subtle',
  success: 'bg-dot-success',
  error: 'bg-bg-danger ring-4 ring-bg-danger-subtle',
};

export const dotsNowClass = 'flex min-w-0 flex-1 items-baseline gap-2 text-fg-secondary';

export const dotsNameClass = 'text-body-sm font-semibold whitespace-nowrap text-fg-default';

export const dotsCountClass = 'ms-auto text-body-sm whitespace-nowrap text-fg-tertiary';
