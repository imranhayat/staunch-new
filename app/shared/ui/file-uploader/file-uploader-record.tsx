import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { IconTile } from '@/shared/ui/icon-tile';
import { DownloadIcon, FileIcon, FileTextIcon, ImageIcon, ReceiptIcon } from '@/shared/ui/icons';

import {
  fileMetaClass,
  fileNameClass,
  recordClass,
  recordNameRowClass,
  recordTextClass,
} from './constants';
import type { FileRecordKind } from './types';
import { formatFileSize, recordKindTone } from './utils';

const kindIcon: Record<FileRecordKind, ReactNode> = {
  file: <FileIcon />,
  pdf: <FileTextIcon />,
  image: <ImageIcon />,
  bill: <ReceiptIcon />,
};

export type FileUploaderRecordProps = HTMLAttributes<HTMLDivElement> & {
  badge?: ReactNode;
  fileName?: ReactNode;
  fileSize?: number;
  kind?: FileRecordKind;
  meta?: ReactNode;
  onDownload?: () => void;
};

export function FileUploaderRecord({
  badge,
  className,
  fileName,
  fileSize,
  kind = 'file',
  meta,
  onDownload,
  ...props
}: FileUploaderRecordProps) {
  const name = fileName ? String(fileName) : 'Untitled file';
  const size = fileSize != null ? formatFileSize(fileSize) : null;

  return (
    <div
      className={cn(recordClass, className)}
      data-kind={kind}
      data-slot="file-uploader"
      data-variant="record"
      {...props}
    >
      <IconTile size="lg" tone={recordKindTone[kind]}>
        {kindIcon[kind]}
      </IconTile>
      <div className={recordTextClass} data-slot="file-uploader-content">
        <div className={recordNameRowClass}>
          <span className={fileNameClass} title={name}>
            {name}
          </span>
          {badge ? <span data-slot="file-uploader-badge">{badge}</span> : null}
        </div>
        <div className={fileMetaClass}>
          {size}
          {size && meta ? ' · ' : null}
          {meta}
        </div>
      </div>
      <Button aria-label={`Download ${name}`} onClick={onDownload} size="icon-sm" variant="ghost">
        <DownloadIcon />
      </Button>
    </div>
  );
}
