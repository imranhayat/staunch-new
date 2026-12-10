import { type ChangeEventHandler, type DragEventHandler, type Ref, useId } from 'react';

import { cn } from '@/shared/lib/utils';
import { CircleAlertIcon, UploadIcon } from '@/shared/ui/icons';

import {
  actionClass,
  DEFAULT_BROWSE_LABEL,
  DEFAULT_COMPACT_HELPER_TEXT,
  DEFAULT_HELPER_TEXT,
  DEFAULT_TITLE,
  fieldErrorClass,
  hintClass,
  idleClass,
  idleIconClass,
  inputClass,
  textGroupClass,
  titleClass,
} from './constants';
import type { FileUploaderProps } from './types';

type FileUploaderIdleProps = Pick<
  FileUploaderProps,
  | 'accept'
  | 'browseLabel'
  | 'className'
  | 'disabled'
  | 'forceState'
  | 'helperText'
  | 'id'
  | 'invalid'
  | 'invalidText'
  | 'name'
  | 'size'
  | 'title'
> & {
  dragging: boolean;
  error?: string | null;
  inputRef?: Ref<HTMLInputElement>;
  onDragEnter?: DragEventHandler<HTMLLabelElement>;
  onDragLeave?: DragEventHandler<HTMLLabelElement>;
  onDragOver?: DragEventHandler<HTMLLabelElement>;
  onDrop?: DragEventHandler<HTMLLabelElement>;
  onInputChange?: ChangeEventHandler<HTMLInputElement>;
};

export function FileUploaderIdle({
  accept,
  browseLabel = DEFAULT_BROWSE_LABEL,
  className,
  disabled,
  dragging,
  error,
  forceState,
  helperText,
  id,
  inputRef,
  invalid,
  invalidText,
  name,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDrop,
  onInputChange,
  size = 'default',
  title = DEFAULT_TITLE,
}: FileUploaderIdleProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const idleState = dragging ? 'drag-over' : 'default';
  const hint =
    helperText === undefined
      ? size === 'sm'
        ? DEFAULT_COMPACT_HELPER_TEXT
        : DEFAULT_HELPER_TEXT
      : helperText;
  const message = error ?? invalidText;
  const isInvalid = Boolean(error) || Boolean(invalid);
  const dataAttributes = {
    'data-force': forceState,
    'data-size': size === 'sm' ? 'sm' : undefined,
    'data-slot': 'file-uploader',
    'data-state': idleState,
  };

  const body = (
    <>
      <span className={idleIconClass} data-slot="file-uploader-icon">
        <UploadIcon />
      </span>
      <span className={textGroupClass} data-slot="file-uploader-text">
        <span className={titleClass}>
          <span className={actionClass}>{browseLabel}</span> {title}
        </span>
        {hint != null && hint !== '' ? <span className={hintClass}>{hint}</span> : null}
      </span>
    </>
  );

  // The message under the zone is aria-hidden; this persistent polite region announces it once.
  const status = (
    <>
      <span className="sr-only" role="status">
        {message}
      </span>
      {message ? (
        <span aria-hidden className={cn(fieldErrorClass, 'mt-1')} data-slot="file-uploader-error">
          <CircleAlertIcon className="mt-0.5 size-icon-sm shrink-0" />
          <span>{message}</span>
        </span>
      ) : null}
    </>
  );

  if (disabled) {
    return (
      <>
        <div
          {...dataAttributes}
          aria-invalid={isInvalid || undefined}
          className={cn(idleClass, className)}
          data-disabled=""
        >
          {body}
        </div>
        {status}
      </>
    );
  }

  return (
    <>
      <label
        {...dataAttributes}
        aria-invalid={isInvalid || undefined}
        className={cn(idleClass, className)}
        data-dragging={dragging || undefined}
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
      >
        {body}
        <input
          accept={accept}
          className={inputClass}
          id={inputId}
          name={name}
          onChange={onInputChange}
          ref={inputRef}
          type="file"
        />
      </label>
      {status}
    </>
  );
}
