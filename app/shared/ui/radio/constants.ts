import type { RadioCheck, RadioInteraction } from './types';

/**
 * Same private-variable approach as the checkbox (see checkbox/constants).
 * Edge: hover (unchecked, valid) > invalid (unchecked) > disabled > focus > checked > subtle.
 */
export const rootClass =
  'group/choice group/radio inline-flex cursor-pointer items-start gap-2 data-[disabled]:cursor-not-allowed has-[input[data-invalid]]:motion-safe:animate-[ds-error-shake_var(--duration-shake,400ms)_var(--ease-standard)_1_both]';

export const textClass = 'flex min-w-0 flex-col items-start';

export const controlWrapClass =
  'relative inline-flex size-icon-md shrink-0 cursor-pointer has-[:disabled]:cursor-not-allowed';

export const inputClass =
  'peer absolute start-0 top-0 m-0 size-icon-md cursor-[inherit] opacity-0 disabled:cursor-not-allowed';

export const labelCursorClass = 'cursor-pointer';

export const labelDisabledCursorClass = 'cursor-not-allowed';

export const groupClass =
  'flex min-w-0 flex-col items-start gap-3 data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-6';

/** Box and the state variables it reads (checked, disabled); no hover, pressed, focus or invalid. */
export const controlBaseClass = [
  "pointer-events-none grid size-icon-md flex-none place-items-center rounded-full border border-(color:--_bd) bg-(color:--_bg) text-fg-on-primary after:size-2 after:rounded-full after:bg-current after:opacity-0 after:content-['']",
  '[--_bg:var(--bg-d,var(--bg-c,var(--bg-raised)))]',
  '[--_bd:var(--bd-h,var(--bd-i,var(--bd-d,var(--bd-f,var(--bd-c,var(--border-subtle))))))]',
  '[--_ov:var(--ov-d,var(--ov-a,var(--ov-h,transparent)))]',
  '[background-image:linear-gradient(var(--_ov),var(--_ov))] [background-origin:border-box]',
  '[box-shadow:var(--sh-d,var(--sh-f,var(--shadow-sm)))]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard)]`,
  'peer-checked:[--bd-c:transparent] peer-checked:[--bg-c:var(--bg-primary)] peer-checked:after:opacity-100',
  'peer-disabled:text-fg-muted peer-disabled:[--bg-d:var(--bg-muted)] peer-disabled:[--bd-d:transparent] peer-disabled:[--ov-d:transparent] peer-disabled:[--sh-d:none]',
].join(' ');

export const previewCheckedClass =
  'data-[check=on]:[--bd-c:transparent] data-[check=on]:[--bg-c:var(--bg-primary)] data-[check=on]:after:opacity-100';

/** Hover, pressed and invalid: what an embedded control leaves to the item that holds it. */
export const controlLiveClass = [
  'peer-[[data-invalid]:not(:checked)]:[--bd-i:var(--border-danger)]',
  'group-hover/radio:[--ov-h:var(--state-hover)] group-active/radio:[--ov-a:var(--state-pressed)]',
  'group-hover/radio:peer-[:not(:checked):not([data-invalid])]:[--bd-h:var(--border-strong)]',
].join(' ');

/** Focus ring stays on an embedded control: it is the element that holds focus. */
export const controlFocusClass =
  'peer-focus-visible:[--bd-f:var(--border-focus)] peer-focus-visible:[--sh-f:var(--shadow-focus)]';

export const controlEmbeddedClass = `${controlBaseClass} ${previewCheckedClass} ${controlFocusClass}`;

export const previewInteractionClass: Record<
  Exclude<RadioInteraction, 'default'>,
  Record<RadioCheck, string>
> = {
  hover: {
    off: '[--ov-h:var(--state-hover)] [--bd-h:var(--border-strong)]',
    on: '[--ov-h:var(--state-hover)]',
  },
  pressed: {
    off: '[--ov-a:var(--state-pressed)]',
    on: '[--ov-a:var(--state-pressed)]',
  },
  focus: {
    off: '[--bd-f:var(--border-focus)] [--sh-f:var(--shadow-focus)]',
    on: '[--bd-f:var(--border-focus)] [--sh-f:var(--shadow-focus)]',
  },
};

export const controlClass = `${controlBaseClass} ${previewCheckedClass} ${controlLiveClass} ${controlFocusClass}`;
