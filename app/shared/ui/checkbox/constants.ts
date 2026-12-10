import type { CheckboxCheck, CheckboxInteraction } from './types';

/**
 * The DS draws the box from private variables that each state overrides with different specificity.
 * Each state here sets its own variable and the box reads them in the DS precedence, so the result
 * does not depend on the order Tailwind emits the variants.
 * Background: hover (unchecked, valid) > disabled > checked > raised.
 * Edge: hover (unchecked, valid) > invalid (unchecked) > disabled > focus > checked > default.
 */
export const rootClass =
  'group/choice group/check inline-flex items-start gap-2 data-[disabled]:cursor-not-allowed has-[input[aria-invalid=true]]:motion-safe:animate-[ds-error-shake_var(--duration-shake,400ms)_var(--ease-standard)_1_both]';

export const rootEmbeddedClass =
  'flex size-icon-md items-center justify-center data-[disabled]:cursor-not-allowed';

export const textClass = 'flex min-w-0 flex-col items-start';

export const controlWrapClass =
  'relative flex size-4.5 shrink-0 cursor-pointer leading-none has-[:disabled]:cursor-not-allowed';

export const inputClass =
  'peer absolute start-0 top-0 m-0 size-full cursor-[inherit] opacity-0 disabled:cursor-not-allowed';

export const labelCursorClass = 'cursor-pointer';

export const labelDisabledCursorClass = 'cursor-not-allowed';

/** Box and its state variables (everything the DS box reads except the hover and pressed overlays). */
export const controlBaseClass = [
  'pointer-events-none grid size-4.5 flex-none place-items-center rounded-tag border border-(color:--_bd) bg-(color:--_bg) text-fg-on-primary',
  '[--_bg:var(--bg-h,var(--bg-d,var(--bg-c,var(--bg-raised))))]',
  '[--_bd:var(--bd-h,var(--bd-i,var(--bd-d,var(--bd-f,var(--bd-c,var(--border-default))))))]',
  '[--_ov:var(--ov-d,var(--ov-a,var(--ov-h,transparent)))]',
  '[background-image:linear-gradient(var(--_ov),var(--_ov))] [background-origin:border-box]',
  '[box-shadow:var(--sh-d,var(--sh-f,var(--shadow-sm)))]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard)]`,
  'peer-checked:[--bd-c:transparent] peer-checked:[--bg-c:var(--bg-primary)]',
  'data-[check=checked]:[--bd-c:transparent] data-[check=checked]:[--bg-c:var(--bg-primary)]',
  'data-[check=indeterminate]:[--bd-c:transparent] data-[check=indeterminate]:[--bg-c:var(--bg-primary)]',
  'peer-indeterminate:[--bd-c:transparent] peer-indeterminate:[--bg-c:var(--bg-primary)]',
  'peer-[[aria-invalid=true]:not(:checked):not(:indeterminate)]:[--bd-i:var(--border-danger)]',
  'peer-focus-visible:[--bd-f:var(--border-focus)] peer-focus-visible:[--sh-f:var(--shadow-focus)]',
  'peer-disabled:text-fg-muted peer-disabled:[--bg-d:var(--bg-muted)] peer-disabled:[--bd-d:transparent] peer-disabled:[--ov-d:transparent] peer-disabled:[--sh-d:none]',
].join(' ');

/** Hover and pressed overlays. An embedded control leaves them to the item that holds it. */
export const controlLiveClass = [
  'group-hover/check:[--ov-h:var(--state-hover)] group-active/check:[--ov-a:var(--state-pressed)]',
  'group-hover/check:peer-[:not(:checked):not(:indeterminate):not([aria-invalid=true])]:[--bg-h:var(--bg-neutral-subtle)]',
  'group-hover/check:peer-[:not(:checked):not(:indeterminate):not([aria-invalid=true])]:[--bd-h:var(--bg-primary)]',
].join(' ');

export const controlClass = `${controlBaseClass} ${controlLiveClass}`;

export const controlEmbeddedClass = controlBaseClass;

export const glyphClass = 'block size-icon-sm shrink-0 [stroke-width:3]';

/** Static previews: the same private variables the live states set. */
export const previewInteractionClass: Record<
  Exclude<CheckboxInteraction, 'default'>,
  Record<CheckboxCheck, string>
> = {
  hover: {
    off: '[--ov-h:var(--state-hover)] [--bg-h:var(--bg-neutral-subtle)] [--bd-h:var(--bg-primary)]',
    checked: '[--ov-h:var(--state-hover)]',
    indeterminate: '[--ov-h:var(--state-hover)]',
  },
  pressed: {
    off: '[--ov-a:var(--state-pressed)]',
    checked: '[--ov-a:var(--state-pressed)]',
    indeterminate: '[--ov-a:var(--state-pressed)]',
  },
};
