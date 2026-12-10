import type { SwitchCheck, SwitchInteraction } from './types';

/**
 * 40 by 24 track, 20px thumb (private DS geometry). Track variables follow the DS precedence:
 * background disabled > checked > muted; ring disabled > checked > (hover, unchecked) > subtle.
 */
export const rootClass =
  'group/choice group/switch inline-flex items-center gap-3 data-[disabled]:cursor-not-allowed';

export const textClass = 'flex min-w-0 flex-col items-start';

export const controlWrapClass =
  'relative inline-flex h-6 w-10 shrink-0 cursor-pointer has-[:disabled]:cursor-not-allowed';

export const inputClass =
  'peer absolute start-0 top-0 m-0 h-6 w-10 cursor-[inherit] appearance-none opacity-0 disabled:cursor-not-allowed';

export const embeddedInputClass = `${inputClass} z-10`;

export const labelCursorClass = 'cursor-pointer';

export const labelDisabledCursorClass = 'cursor-not-allowed';

export const thumbClass = [
  'pointer-events-none absolute start-0.5 top-0.5 size-icon-md rounded-full bg-fg-on-primary shadow-sm',
  'transition-[translate] duration-base ease-standard',
  'data-[check=on]:translate-x-4',
  'group-has-[:disabled]/switch:bg-fg-muted group-has-[:disabled]/switch:shadow-none',
].join(' ');

/** Track and the variables it reads (checked, disabled). */
export const controlBaseClass = [
  'pointer-events-none relative block h-6 w-10 flex-none rounded-full bg-(color:--_bg)',
  '[--_bg:var(--bg-d,var(--bg-c,var(--bg-muted)))]',
  '[--_ring:var(--ring-d,var(--ring-c,transparent))]',
  '[--_ov:var(--ov-d,var(--ov-a,var(--ov-h,transparent)))]',
  '[background-image:linear-gradient(var(--_ov),var(--_ov))] [background-origin:border-box]',
  '[box-shadow:var(--sh-f,var(--sh-h,inset_0_0_0_var(--border-width)_var(--_ring)))]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard),background-color_var(--duration-base)_var(--ease-standard)]`,
  'peer-checked:[--bg-c:var(--bg-primary)] peer-checked:[--ring-c:transparent]',
  'data-[check=on]:[--bg-c:var(--bg-primary)] data-[check=on]:[--ring-c:transparent]',
  'peer-disabled:[--bg-d:var(--bg-muted)] peer-disabled:[--ring-d:var(--border-subtle)] peer-disabled:[--ov-d:transparent]',
].join(' ');

/** Focus, hover and pressed. An embedded control leaves them to the item that holds it. */
export const controlLiveClass = [
  'group-hover/switch:[--ov-h:var(--state-hover)] group-active/switch:[--ov-a:var(--state-pressed)]',
  'group-hover/switch:peer-[:checked:not(:disabled)]:[--sh-h:0_0_0_var(--space-4)_var(--ring-focus)]',
].join(' ');

export const controlFocusClass =
  'peer-focus-visible:[--sh-f:0_0_0_var(--space-2)_var(--bg-surface),0_0_0_var(--space-4)_var(--border-focus)]';

export const controlClass = `${controlBaseClass} ${controlLiveClass} ${controlFocusClass}`;

export const controlEmbeddedClass = `${controlBaseClass} ${controlFocusClass}`;

export const previewDisabledClass =
  'data-[disabled]:[--bg-c:var(--bg-muted)] data-[disabled]:[--ring-c:var(--border-subtle)] data-[disabled]:[--ov-h:transparent]';

export const previewInteractionClass: Record<
  Exclude<SwitchInteraction, 'default'>,
  Record<SwitchCheck, string>
> = {
  hover: {
    off: '[--ov-h:var(--state-hover)]',
    on: '[--ov-h:var(--state-hover)] [--sh-h:0_0_0_var(--space-4)_var(--ring-focus)]',
  },
  pressed: {
    off: '[--ov-a:var(--state-pressed)]',
    on: '[--ov-a:var(--state-pressed)]',
  },
};

export const previewDisabledInteractionClass: Record<
  Exclude<SwitchInteraction, 'pressed'>,
  string
> = {
  default: previewDisabledClass,
  hover: previewDisabledClass,
};

/** The DS `.sr-only` (clip rect), not Tailwind's clip-path, so the 1px box paints the same. */
export const screenReaderClass =
  'absolute -m-px size-px overflow-hidden p-0 whitespace-nowrap [border:0] [clip:rect(0,0,0,0)]';
