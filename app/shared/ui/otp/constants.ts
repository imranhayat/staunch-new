import { fieldBoxBaseClass, inputBoxChainClass } from '../input/constants';
import type { OtpSize } from './types';

export const DEFAULT_OTP_SLOTS = 6;

export const fieldClass = 'flex w-full min-w-0 flex-col gap-2';

/** The DS shows the boxes in two groups with a minus between; one group when there is a single box. */
export const groupClass = 'flex w-full min-w-0 items-center justify-center gap-3';

export const slotGroupClass = 'flex min-w-0 flex-1 justify-center gap-1';

export const dashClass = 'grid shrink-0 place-items-center text-fg-muted';

export const dashIconClass = 'size-icon-md';

export const helperWrapClass = 'flex justify-center';

export const slotClass = [
  fieldBoxBaseClass,
  inputBoxChainClass,
  'relative box-border flex min-w-0 cursor-text items-center justify-center overflow-hidden',
  'focus-within:z-[1]',
  'has-[:disabled]:pointer-events-none has-[:disabled]:cursor-not-allowed has-[:disabled]:bg-bg-muted has-[:disabled]:text-fg-muted has-[:disabled]:[--bd-disabled:transparent] has-[:disabled]:[--sh-off:none]',
  'hover:bg-bg-primary-hover',
  'data-[invalid]:[--bd-invalid:var(--dot-danger)]',
  'data-[invalid]:motion-safe:animate-[ds-error-shake_var(--duration-shake,400ms)_var(--ease-standard)_1_both]',
].join(' ');

export const slotSizeClass: Record<OtpSize, string> = {
  sm: 'aspect-square max-w-8 grow shrink basis-8 rounded-sm',
  md: 'aspect-square max-w-9 grow shrink basis-9 rounded-sm',
  lg: 'aspect-square max-w-10 grow shrink basis-10 rounded-md',
  xl: 'aspect-square max-w-12 grow shrink basis-12 rounded-md',
};

export const controlClass =
  'h-full w-full min-w-0 appearance-none border-0 bg-transparent p-0 text-center text-fg-default shadow-none outline-none disabled:cursor-not-allowed disabled:text-fg-muted';

export const controlSizeClass: Record<OtpSize, string> = {
  sm: 'text-body-base',
  md: 'text-body-base',
  lg: 'text-body-base',
  xl: 'text-body-lg',
};
