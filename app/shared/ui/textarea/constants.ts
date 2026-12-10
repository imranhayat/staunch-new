import { scrollbarClass } from '@/shared/lib/scrollbar';

import { fieldBoxBaseClass, textareaBoxChainClass } from '../input/constants';
import type { TextareaSize } from './types';

export { fieldClass } from '../input/constants';

/** The DS box (border, radius, state variables) is read from `fieldBoxBaseClass`; see input/constants. */
const invalidClass = [
  'data-[invalid]:[--bd-invalid:var(--dot-danger)]',
  'data-[invalid]:[--sh-invalid:0_0_0_3px_color-mix(in_srgb,var(--dot-danger)_20%,transparent)]',
  'data-[invalid]:motion-safe:animate-[ds-error-shake_var(--duration-shake,400ms)_var(--ease-standard)_1_both]',
].join(' ');

export const containerClass = [
  fieldBoxBaseClass,
  textareaBoxChainClass,
  'relative flex w-full min-w-0 cursor-text items-start overflow-hidden',
  invalidClass,
  'has-[textarea[readonly]]:[--bd-readonly:var(--border-subtle)] has-[textarea[readonly]]:[--sh-off:none]',
  'has-[:disabled]:pointer-events-none has-[:disabled]:cursor-not-allowed has-[:disabled]:bg-bg-muted has-[:disabled]:text-fg-muted has-[:disabled]:[--bd-disabled:transparent] has-[:disabled]:[--sh-off:none]',
].join(' ');

export const radiusClass: Record<TextareaSize, string> = {
  sm: 'rounded-md',
  md: 'rounded-md',
  lg: 'rounded-md',
};

export const containerSizeClass: Record<TextareaSize, string> = {
  sm: 'h-32',
  md: 'h-36',
  lg: 'h-40',
};

export const textareaMinHeightPx: Record<TextareaSize, number> = {
  sm: 128,
  md: 144,
  lg: 160,
};

export const containerMinHeightClass: Record<TextareaSize, string> = {
  sm: 'min-h-32',
  md: 'min-h-36',
  lg: 'min-h-40',
};

export const controlClass = [
  'h-full min-h-0 w-full min-w-0 flex-1 resize-none appearance-none border-0 bg-transparent text-fg-default shadow-none outline-none placeholder:text-fg-secondary placeholder:opacity-100 disabled:cursor-not-allowed disabled:text-fg-muted disabled:placeholder:text-fg-muted',
  scrollbarClass,
].join(' ');

export const controlSizeClass: Record<TextareaSize, string> = {
  sm: 'px-3 py-2 text-body-base',
  md: 'px-3 py-2 text-body-base',
  lg: 'px-4 py-2 text-body-lg',
};

export const resizableHostClass = 'relative w-fit max-w-full min-w-0 align-top';

// Browser resize grip shares the scrollbar corner, so this keeps the native grip.
export const resizableControlClass = [
  fieldBoxBaseClass,
  textareaBoxChainClass,
  'block w-[100cqi] max-w-[100cqi] min-w-[min(160px,100cqi)] cursor-text resize appearance-none overflow-auto outline-none placeholder:text-fg-secondary placeholder:opacity-100',
  'focus:relative',
  invalidClass,
  'read-only:[--bd-readonly:var(--border-subtle)] read-only:[--sh-off:none]',
  'disabled:pointer-events-none disabled:cursor-not-allowed disabled:resize-none disabled:bg-bg-muted disabled:text-fg-muted disabled:placeholder:text-fg-muted disabled:[--bd-disabled:transparent] disabled:[--sh-off:none]',
].join(' ');
