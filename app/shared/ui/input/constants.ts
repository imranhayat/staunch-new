import type { InputSize } from './types';

export const fieldClass = 'flex w-full min-w-0 flex-col gap-1';

/**
 * `.input` and `.textarea` share one box in the DS. Each state sets its own private variable
 * (`--bd-hover`, `--bd-focus`, `--bd-invalid`, `--bd-readonly`, `--bd-disabled`, `--sh-off`, `--sh-focus`)
 * and the box reads them in a fixed precedence, so the result does not depend on the order Tailwind
 * emits the variants. The DS order differs: an input is `:has()`-scoped, so disabled, read-only and invalid
 * (specificity 0,2,1) beat hover and focus; a textarea is not, so hover and focus-within (declared last)
 * beat them.
 */
export const fieldBoxBaseClass = [
  'box-border rounded-md border border-(color:--bd) bg-bg-raised text-body-base text-fg-default',
  'hover:[--bd-hover:var(--border-strong)]',
  'focus-within:[--bd-focus:var(--border-focus)] focus-within:[--sh-focus:var(--shadow-focus)]',
].join(' ');

/* Invalid ring (--sh-invalid): the focus ring's 3px band tinted with the danger edge; the DS has no ring token for it. */
export const inputBoxChainClass = [
  '[--bd:var(--bd-disabled,var(--bd-readonly,var(--bd-invalid,var(--bd-focus,var(--bd-hover,var(--border-default))))))]',
  '[box-shadow:var(--sh-off,var(--sh-focus,var(--sh-invalid,var(--shadow-sm))))]',
].join(' ');

export const textareaBoxChainClass = [
  '[--bd:var(--bd-focus,var(--bd-hover,var(--bd-disabled,var(--bd-readonly,var(--bd-invalid,var(--border-default))))))]',
  '[box-shadow:var(--sh-focus,var(--sh-off,var(--sh-invalid,var(--shadow-sm))))]',
].join(' ');

/** The shake (`has-[...]:motion-safe:animate-[ds-error-shake...]` below) plays only when motion is allowed; reduced motion shows the resting frame. */
export const containerClass = [
  fieldBoxBaseClass,
  inputBoxChainClass,
  'group/input relative flex w-full cursor-text min-w-0 items-center gap-2 h-(--fld-h) px-(--fld-px) hover:bg-bg-primary-hover',
  'has-[input[aria-expanded=true]]:[--bd-focus:var(--border-focus)]',
  'has-[input[aria-invalid=true]]:[--bd-invalid:var(--dot-danger)]',
  'has-[input[aria-invalid=true]]:[--sh-invalid:0_0_0_3px_color-mix(in_srgb,var(--dot-danger)_20%,transparent)]',
  'has-[input[aria-invalid=true]]:motion-safe:animate-[ds-error-shake_var(--duration-shake,400ms)_var(--ease-standard)_1_both]',
  'has-[input[readonly]]:[--bd-readonly:var(--border-subtle)] has-[input[readonly]]:[--sh-off:none]',
  'has-[:disabled]:pointer-events-none has-[input:disabled]:[--bd-disabled:transparent] has-[input:disabled]:[--sh-off:none] has-[input:disabled]:cursor-not-allowed has-[input:disabled]:bg-bg-muted has-[input:disabled]:text-fg-muted',
].join(' ');

export const containerSizeClass: Record<InputSize, string> = {
  sm: '[--fld-h:var(--size-control-sm)] [--fld-px:var(--space-12)] [--fld-icon:var(--size-icon-sm)]',
  md: '[--fld-h:var(--size-control-md)] [--fld-px:var(--space-12)] [--fld-icon:var(--size-icon-md)]',
  lg: '[--fld-h:var(--size-control-lg)] [--fld-px:var(--space-16)] [--fld-icon:var(--size-icon-md)] text-body-lg',
  xl: '[--fld-h:calc(var(--size-control-lg)+var(--space-8))] [--fld-px:var(--space-16)] [--fld-icon:var(--size-icon-md)] text-body-lg',
};

export const controlClass =
  'h-full min-w-0 flex-1 appearance-none bg-transparent p-0 [border:0] outline-none placeholder:text-fg-secondary placeholder:opacity-100 disabled:cursor-not-allowed disabled:placeholder:text-fg-muted';

export const addonClass = [
  'flex shrink-0 items-center text-fg-secondary [&>svg]:size-(--fld-icon)',
  'group-has-[input:disabled]/input:text-fg-muted',
  '[&:has(>[data-slot=button])]:-me-2 [&>[data-slot=button]]:[--_h:calc(var(--fld-h)-var(--space-8))] [&>[data-slot=button]]:text-fg-secondary',
].join(' ');

export const affixClass =
  'whitespace-nowrap text-fg-secondary group-has-[input:disabled]/input:text-fg-muted';
