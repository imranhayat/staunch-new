import type { HTMLAttributes, ReactNode } from 'react';

export const FILE_UPLOADER_STATES = [
  'default',
  'drag-over',
  'uploading',
  'completed',
  'error',
] as const;

export type FileUploaderState = (typeof FILE_UPLOADER_STATES)[number];

export type FileUploaderSize = 'default' | 'sm';

export const FILE_UPLOADER_VARIANTS = ['upload', 'record'] as const;

/** `record` is a finished document row (type tint, meta line, optional badge, download), not an upload row. */
export type FileUploaderVariant = (typeof FILE_UPLOADER_VARIANTS)[number];

export const FILE_RECORD_KINDS = ['file', 'pdf', 'image', 'bill'] as const;

export type FileRecordKind = (typeof FILE_RECORD_KINDS)[number];

export type FileUploadHandler = (
  file: File,
  handlers: {
    onProgress: (loaded: number, total: number) => void;
    signal: AbortSignal;
  },
) => Promise<void>;

export interface FileUploaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  accept?: string;
  /** The call to action in the drop zone, "Click to upload". */
  browseLabel?: string;
  disabled?: boolean;
  /** Draws a hover, pressed or focus state without interaction, for static specimens. */
  forceState?: 'focus' | 'hover' | 'pressed';
  /** Reason shown in a file row in the `error` state. */
  errorMessage?: ReactNode;
  /** `record` only: a badge after the name, such as "New". */
  fileBadge?: ReactNode;
  /** `record` only: tints the icon tile by document type. */
  fileKind?: FileRecordKind;
  /** `record` only: text after the size, such as the provider or date. */
  fileMeta?: ReactNode;
  fileName?: ReactNode;
  fileSize?: number;
  helperText?: ReactNode;
  /** Danger border on the drop zone; `invalidText` goes under it. */
  invalid?: boolean;
  invalidText?: ReactNode;
  maxSizeBytes?: number;
  /** What a finished file says beside its size. Defaults to `Uploaded`; use it when nothing is sent yet. */
  successLabel?: ReactNode;
  name?: string;
  onCancel?: () => void;
  onDownload?: () => void;
  onFileChange?: (file: File | null) => void;
  onRemove?: () => void;
  onRetry?: () => void;
  onUpload?: FileUploadHandler;
  progress?: number;
  /** `sm` is the one-line drop zone for forms. */
  size?: FileUploaderSize;
  state?: FileUploaderState;
  /** Text after the call to action, "or drag and drop". */
  title?: ReactNode;
  uploadUrl?: string;
  /** `record` draws a finished document row from `fileName`, `fileSize`, `fileMeta`, `fileKind`, `fileBadge` and `onDownload`. Default `upload`. */
  variant?: FileUploaderVariant;
}
