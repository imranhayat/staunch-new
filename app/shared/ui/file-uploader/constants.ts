export const DEFAULT_ACCEPT = '.pdf,.png,.jpg,.jpeg,.gif';

export const DEFAULT_MAX_SIZE_BYTES = 10 * 1024 * 1024;

export const DEFAULT_UPLOAD_URL = '/file-upload';

export const DEFAULT_TITLE = 'or drag and drop';

export const DEFAULT_BROWSE_LABEL = 'Click to upload';

export const DEFAULT_HELPER_TEXT = 'PNG, JPG or PDF, up to 10 MB';

export const DEFAULT_COMPACT_HELPER_TEXT = 'Up to 10 MB';

/**
 * The drop zone is drawn from `--_bd`, `--_bg` and `--_ov`; the overlay is the purple
 * `--state-primary-hover` / `--state-primary-pressed` (design file).
 * `data-force` draws hover, pressed and focus without interaction, for static specimens.
 */
export const idleClass = [
  'group/dropzone [--_ov:transparent] [--_bd:var(--border-default)] [--_bg:transparent]',
  'box-border flex cursor-pointer flex-col items-center gap-1 px-4 py-6 text-center text-fg-default outline-none select-none',
  'rounded-xl border border-dashed border-(color:--_bd) bg-(color:--_bg) [background-image:linear-gradient(var(--_ov),var(--_ov))]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard)]`,
  'hover:[--_ov:var(--state-primary-hover)] active:[--_ov:var(--state-primary-pressed)]',
  'data-[force=hover]:[--_ov:var(--state-primary-hover)] data-[force=pressed]:[--_ov:var(--state-primary-pressed)]',
  'data-[force=focus]:[--_bd:var(--border-focus)] data-[force=focus]:border-solid data-[force=focus]:shadow-focus',
  'data-[dragging]:[--_bd:var(--border-focus)] data-[dragging]:[--_bg:var(--bg-primary-subtle)] data-[dragging]:[--_ov:transparent]',
  'aria-invalid:[--_bd:var(--border-danger-subtle)] aria-invalid:[--_bg:var(--bg-danger-faint)]',
  'has-[input:focus-visible]:[--_bd:var(--border-focus)] has-[input:focus-visible]:border-solid has-[input:focus-visible]:shadow-focus',
  'data-[disabled]:[--_bd:transparent] data-[disabled]:[--_bg:var(--bg-muted)] data-[disabled]:[--_ov:transparent] data-[disabled]:cursor-not-allowed data-[disabled]:text-fg-muted',
  'data-[size=sm]:flex-row data-[size=sm]:gap-3 data-[size=sm]:px-4 data-[size=sm]:py-3 data-[size=sm]:text-start',
].join(' ');

export const idleIconClass = [
  'mb-2 grid size-control-md shrink-0 place-items-center rounded-full bg-bg-muted text-fg-default',
  'group-data-[size=sm]/dropzone:mb-0',
  'group-data-[disabled]/dropzone:bg-transparent group-data-[disabled]/dropzone:text-fg-muted',
].join(' ');

export const textGroupClass =
  'flex min-w-0 flex-col items-center gap-0.5 group-data-[size=sm]/dropzone:items-start';

export const titleClass = 'font-body text-label-base font-medium';

export const fieldClass = 'flex w-full min-w-0 flex-col gap-1';

export const fieldErrorClass = 'flex items-start gap-1 font-body text-body-sm text-fg-danger';

export const actionClass = 'text-fg-primary group-data-[disabled]/dropzone:text-fg-muted';

export const hintClass = [
  'font-body text-body-sm text-fg-secondary',
  'group-hover/dropzone:text-fg-default group-active/dropzone:text-fg-default group-data-[force=hover]/dropzone:text-fg-default group-data-[force=pressed]/dropzone:text-fg-default group-data-[dragging]/dropzone:text-fg-default',
  'group-data-[disabled]/dropzone:text-fg-muted',
].join(' ');

export const fileClass =
  'flex items-start gap-3 rounded-md border border-solid border-subtle bg-bg-surface p-3 text-fg-default data-[state=error]:border-danger';

export const fileIconClass =
  'grid size-control-md shrink-0 place-items-center rounded-tag bg-bg-muted text-fg-secondary';

export const fileContentClass = 'flex min-w-0 flex-1 flex-col gap-1';

export const fileNameClass = 'truncate font-body text-label-base font-medium';

export const fileMetaClass =
  'font-body text-body-sm text-fg-secondary group-data-[state=error]/file:text-fg-danger';

export const fileStatusClass =
  'my-0.5 shrink-0 group-data-[state=completed]/file:text-fg-success group-data-[state=error]/file:text-fg-danger';

export const fileActionsClass = 'flex shrink-0 items-center gap-1';

export const fileRemoveClass = '-my-1 -me-1';

export const fileRetryClass = 'self-center';

export const inputClass = 'sr-only';

export const recordClass = [
  'flex items-center gap-3.5 rounded-md border border-solid border-subtle bg-bg-surface px-3.5 py-2.5 text-fg-default',
  'transition-colors duration-fast ease-standard hover:border-default hover:bg-bg-primary-faint',
  'motion-reduce:transition-none',
].join(' ');

export const recordTextClass = 'flex min-w-0 flex-1 flex-col gap-0.5';

export const recordNameRowClass = 'flex min-w-0 items-center gap-2';
