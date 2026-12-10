import { type ComponentProps, useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { ImageUploader } from '@/shared/ui/image-uploader';
import { Label } from '@/shared/ui/label';

// Sample images stand in for what a user uploads, so their colours are content, not tokens.
const PHOTO =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2056%2056'%3E%3Crect%20width='56'%20height='56'%20fill='%23e4def7'/%3E%3Ccircle%20cx='28'%20cy='22'%20r='10'%20fill='%238b6fd8'/%3E%3Cpath%20d='M8%2056c0-12%209-20%2020-20s20%208%2020%2020z'%20fill='%238b6fd8'/%3E%3C/svg%3E";
const LOGO =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2056%2056'%3E%3Crect%20width='56'%20height='56'%20fill='%232b2442'/%3E%3Cpath%20d='M16%2038V18l12%2012%2012-12v20'%20fill='none'%20stroke='%23ffffff'%20stroke-width='5'%20stroke-linejoin='round'/%3E%3C/svg%3E";

const HINT = 'JPG or PNG, up to 2 MB.';

const photoProps = {
  changeLabel: 'Replace photo',
  hint: HINT,
  maxSizeBytes: 2 * 1024 * 1024,
  removeLabel: 'Delete',
  removeVariant: 'ghost',
  shape: 'circular',
  size: 'lg',
  uploadLabel: 'Upload photo',
} as const;

const logoProps = {
  ...photoProps,
  changeLabel: 'Replace logo',
  shape: 'rectangular',
  uploadLabel: 'Upload logo',
} as const;

function DemoUploader({
  initial,
  label,
  ...props
}: Omit<ComponentProps<typeof ImageUploader>, 'onChange' | 'value'> & {
  initial: string;
  label: string;
}) {
  const [value, setValue] = useState(initial);

  return (
    <div className="flex flex-col gap-2">
      <Label as="span">{label}</Label>
      <ImageUploader {...props} aria-label={label} onChange={setValue} value={value} />
    </div>
  );
}

export function ImageUploaderSection() {
  return (
    <ComponentSection
      description="A profile photo or logo with its actions beside it. Not a drop zone: the button starts the upload. A photo is round, a logo has square corners (12px). No primary button here."
      id="image-uploader"
      title="Image uploader"
    >
      <Example title="Profile photo">
        <DsCase id="PhotoUpload-photo-empty">
          <DemoUploader {...photoProps} label="Profile photo" initial="" />
        </DsCase>
        <DsCase id="PhotoUpload-photo-uploaded">
          <DemoUploader {...photoProps} label="Profile photo" initial={PHOTO} />
        </DsCase>
      </Example>

      <Example title="Logo">
        <DsCase id="PhotoUpload-logo-empty">
          <DemoUploader {...logoProps} label="Logo" initial="" />
        </DsCase>
        <DsCase id="PhotoUpload-logo-uploaded">
          <DemoUploader {...logoProps} label="Logo" initial={LOGO} />
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
