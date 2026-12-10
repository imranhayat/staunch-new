import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import {
  FILE_UPLOADER_STATES,
  FileUploader,
  type FileUploadHandler,
} from '@/shared/ui/file-uploader';
import { Label } from '@/shared/ui/label';
import { Tag } from '@/shared/ui/tag';

const WIDTH = 'w-[400px]';

const UPLOADING = { fileName: 'brand-guidelines.pdf', fileSize: 2516582, progress: 62 };
const DONE = { fileName: 'homepage-hero.png', fileSize: 860160 };
const FAILED = {
  errorMessage: 'Over the 10 MB limit. Choose a smaller file.',
  fileName: 'annual-report-2026-final-v3-signed.pdf',
  fileSize: 19084083,
};
const LONG = {
  fileName: 'a-very-long-file-name-for-the-quarterly-compliance-report-final-v2.pdf',
  fileSize: 1153434,
};

const SAMPLE_NAME = 'annual_financial_report_2026.pdf';
const SAMPLE_SIZE = 6.3 * 1024 * 1024;

const simulateUpload: FileUploadHandler = (file, { onProgress, signal }) =>
  new Promise((resolve, reject) => {
    let loaded = 0;
    const timer = window.setInterval(() => {
      loaded = Math.min(file.size, loaded + file.size / 10);
      onProgress(loaded, file.size);
      if (loaded >= file.size) {
        window.clearInterval(timer);
        resolve();
      }
    }, 120);

    signal.addEventListener('abort', () => {
      window.clearInterval(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });

export function FileUploaderSection() {
  return (
    <ComponentSection
      description="A dashed drop zone and a row per file. The zone is a label around a hidden file input. Rows show uploading with progress, done and error with a reason and a retry."
      id="file-uploader"
      title="File uploader"
    >
      <Example title="Drop zone states">
        <DsCase id="FileUpload-dropzone">
          <FileUploader className={WIDTH} />
        </DsCase>
        <DsCase id="FileUpload-dropzone-hover">
          <FileUploader className={WIDTH} forceState="hover" />
        </DsCase>
        <DsCase id="FileUpload-dropzone-pressed">
          <FileUploader className={WIDTH} forceState="pressed" />
        </DsCase>
        <DsCase id="FileUpload-dropzone-focus">
          <FileUploader className={WIDTH} forceState="focus" />
        </DsCase>
        <DsCase id="FileUpload-dropzone-disabled">
          <FileUploader className={WIDTH} disabled />
        </DsCase>
        <DsCase id="FileUpload-dropzone-dragging">
          <FileUploader className={WIDTH} state="drag-over" />
        </DsCase>
      </Example>

      <Example description="The field message sits under the zone." title="Error">
        <DsCase id="FileUpload-dropzone-invalid">
          <div className="flex flex-col gap-2">
            <Label htmlFor="file-upload-error">Attachments</Label>
            <FileUploader
              className={WIDTH}
              id="file-upload-error"
              invalid
              invalidText="Add at least one file."
            />
          </div>
        </DsCase>
      </Example>

      <Example description="One line, icon on the left." title="Compact">
        <DsCase id="FileUpload-dropzone-sm">
          <FileUploader className={WIDTH} size="sm" />
        </DsCase>
        <DsCase id="FileUpload-dropzone-sm-dragging">
          <FileUploader className={WIDTH} size="sm" state="drag-over" />
        </DsCase>
        <DsCase id="FileUpload-dropzone-sm-disabled">
          <FileUploader className={WIDTH} disabled size="sm" />
        </DsCase>
      </Example>

      <Example title="File rows">
        <DsCase id="FileUpload-file-uploading">
          <FileUploader className={WIDTH} state="uploading" {...UPLOADING} />
        </DsCase>
        <DsCase id="FileUpload-file-done">
          <FileUploader className={WIDTH} state="completed" {...DONE} />
        </DsCase>
        <DsCase id="FileUpload-file-error">
          <FileUploader className={WIDTH} state="error" {...FAILED} />
        </DsCase>
        <DsCase id="FileUpload-file-long-name">
          <FileUploader className={WIDTH} state="completed" {...LONG} />
        </DsCase>
        <DsCase id="FileUpload-file-list">
          <div className={`${WIDTH} flex flex-col gap-2`}>
            <FileUploader state="uploading" {...UPLOADING} />
            <FileUploader state="completed" {...DONE} />
            <FileUploader state="error" {...FAILED} />
          </div>
        </DsCase>
      </Example>
      <Example
        description="variant record: a finished document row with a type-tinted icon tile, size and meta, an optional badge and a download action."
        title="Record rows"
      >
        <DsCase id="FileUpload-record-pdf">
          <FileUploader
            className={WIDTH}
            fileKind="pdf"
            fileMeta="Dr. Cole"
            variant="record"
            {...DONE}
            fileName="Referral letter.pdf"
          />
        </DsCase>
        <DsCase id="FileUpload-record-image">
          <FileUploader
            className={WIDTH}
            fileKind="image"
            fileMeta="Uploaded today"
            variant="record"
            {...DONE}
            fileName="MRI lumbar spine.png"
          />
        </DsCase>
        <DsCase id="FileUpload-record-bill">
          <FileUploader
            className={WIDTH}
            fileBadge={
              <Tag showDot={false} size="sm" tone="brand">
                New
              </Tag>
            }
            fileKind="bill"
            fileMeta="Northside Imaging"
            variant="record"
            {...DONE}
            fileName="Invoice 2418.pdf"
          />
        </DsCase>
        <DsCase id="FileUpload-record-file">
          <FileUploader className={WIDTH} variant="record" {...DONE} />
        </DsCase>
        <DsCase id="FileUpload-record-long-name">
          <FileUploader
            className={WIDTH}
            fileBadge={
              <Tag showDot={false} size="sm" tone="brand">
                New
              </Tag>
            }
            fileKind="pdf"
            fileMeta="Dr. Cole"
            variant="record"
            {...LONG}
          />
        </DsCase>
        <DsCase id="FileUpload-record-list">
          <div className={`${WIDTH} flex flex-col gap-2.5`}>
            <FileUploader
              fileKind="pdf"
              variant="record"
              {...DONE}
              fileName="Referral letter.pdf"
            />
            <FileUploader fileKind="image" variant="record" {...DONE} fileName="MRI report.png" />
            <FileUploader fileKind="bill" variant="record" {...DONE} fileName="Invoice 2418.pdf" />
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="w-full max-w-[456px] flex-col items-stretch"
        description="Drop or browse a file. Progress runs, then download and remove are available."
        title="Interactive"
      >
        <FileUploader onUpload={simulateUpload} />
      </Example>

      <Example
        contentClassName="w-full max-w-[456px] flex-col items-stretch"
        description="Default, drag over, uploading, and completed."
        title="Types"
      >
        {FILE_UPLOADER_STATES.map((state) => (
          <FileUploader
            fileName={state === 'uploading' || state === 'completed' ? SAMPLE_NAME : undefined}
            fileSize={state === 'completed' ? SAMPLE_SIZE : undefined}
            key={state}
            progress={state === 'uploading' ? 98 : undefined}
            state={state}
          />
        ))}
      </Example>
    </ComponentSection>
  );
}
