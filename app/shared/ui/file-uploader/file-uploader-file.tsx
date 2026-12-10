import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { CircleCheckIcon, DownloadIcon, FileIcon, XIcon } from '@/shared/ui/icons';
import { Progress } from '@/shared/ui/progress';

import {
  fileActionsClass,
  fileClass,
  fileContentClass,
  fileIconClass,
  fileMetaClass,
  fileNameClass,
  fileRemoveClass,
  fileRetryClass,
  fileStatusClass,
} from './constants';
import type { FileUploaderState } from './types';
import { formatFileSize } from './utils';

function metaText(
  state: 'uploading' | 'completed' | 'error',
  size: string | null,
  percent: number,
  errorMessage: ReactNode,
  successLabel: ReactNode,
) {
  if (state === 'uploading') {
    return [size, `Uploading ${percent}%`].filter(Boolean).join(' · ');
  }

  if (state === 'error') {
    return [size, errorMessage].filter(Boolean).join(' · ');
  }

  return [size, successLabel].filter(Boolean).join(' · ');
}

export function FileUploaderFile({
  className,
  errorMessage,
  fileName,
  fileSize,
  onCancel,
  onDownload,
  onRemove,
  onRetry,
  progress = 0,
  state,
  successLabel = 'Uploaded',
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  errorMessage?: ReactNode;
  fileName?: ReactNode;
  fileSize?: number;
  onCancel?: () => void;
  onDownload?: () => void;
  onRemove?: () => void;
  onRetry?: () => void;
  progress?: number;
  /** What a finished file says beside its size. Defaults to `Uploaded`. */
  successLabel?: ReactNode;
  state: Extract<FileUploaderState, 'uploading' | 'completed' | 'error'>;
}) {
  const percent = Math.round(progress);
  const name = fileName ? String(fileName) : 'Untitled file';
  const size = fileSize != null ? formatFileSize(fileSize) : null;

  return (
    <div
      className={cn('group/file', fileClass, className)}
      data-slot="file-uploader"
      data-state={state}
      {...props}
    >
      <span className={fileIconClass} data-slot="file-uploader-icon">
        <FileIcon />
      </span>
      <div className={fileContentClass} data-slot="file-uploader-content">
        <div className={fileNameClass} title={name}>
          {name}
        </div>
        <div className={fileMetaClass}>
          {metaText(state, size, percent, errorMessage, successLabel)}
        </div>
        {state === 'uploading' ? (
          <Progress aria-label={`Uploading ${name}`} size="sm" value={percent} />
        ) : null}
      </div>
      {state === 'completed' ? <CircleCheckIcon className={fileStatusClass} /> : null}
      {state === 'error' ? (
        <Button className={fileRetryClass} onClick={onRetry} size="sm" variant="ghost">
          Retry
        </Button>
      ) : null}
      {state === 'uploading' ? (
        <Button
          aria-label={`Cancel upload of ${name}`}
          className={fileRemoveClass}
          onClick={onCancel}
          size="icon-sm"
          variant="ghost"
        >
          <XIcon />
        </Button>
      ) : (
        <div className={fileActionsClass}>
          {state === 'completed' ? (
            <Button
              aria-label={`Download ${name}`}
              onClick={onDownload}
              size="icon-sm"
              variant="ghost"
            >
              <DownloadIcon />
            </Button>
          ) : null}
          <Button
            aria-label={`Remove ${name}`}
            className={fileRemoveClass}
            onClick={onRemove}
            size="icon-sm"
            variant="ghost"
          >
            <XIcon />
          </Button>
        </div>
      )}
    </div>
  );
}
