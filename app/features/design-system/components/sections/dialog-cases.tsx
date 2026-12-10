import type { ReactNode } from 'react';

import { Example } from '@/features/design-system/components/Showcase';
import { Button } from '@/shared/ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogFooterActions,
  DialogHeader,
  DialogHeaderText,
  DialogMedia,
  type DialogSize,
  DialogTitle,
  type DialogType,
  type DialogVariant,
} from '@/shared/ui/dialog';
import {
  BriefcaseIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  FileTextIcon,
  PencilIcon,
  TrashIcon,
  TriangleAlertIcon,
  UserIcon,
} from '@/shared/ui/icons';

import { OverlayCase, type OverlayCaseContext } from './overlay-case';

interface DialogSpec {
  body: string;
  danger?: boolean;
  description?: string;
  icon: ReactNode;
  id: string;
  label?: string;
  primary: string;
  secondary: string;
  size?: DialogSize;
  title: string;
  tone?: 'success' | 'warning' | 'danger';
  type?: DialogType;
  variant?: DialogVariant;
}

const SPECS: DialogSpec[] = [
  {
    id: 'Dialog-info-md',
    title: 'Add a patient',
    description: 'Enter the details to add them to your roster.',
    icon: <UserIcon />,
    body: 'Patients are shared with every provider on your team. You can edit these details later.',
    secondary: 'Cancel',
    primary: 'Add patient',
  },
  {
    id: 'Dialog-info-no-desc',
    title: 'Add a patient',
    icon: <UserIcon />,
    body: 'Patients are shared with every provider on your team.',
    secondary: 'Cancel',
    primary: 'Add patient',
  },
  {
    id: 'Dialog-info-lg',
    title: 'Assign a provider',
    description: 'Pick the provider who will take over this case.',
    icon: <BriefcaseIcon />,
    body: 'The provider is notified by email and can accept or decline.',
    secondary: 'Cancel',
    primary: 'Assign provider',
    size: 'lg',
  },
  {
    id: 'Dialog-info-xl',
    title: 'Review the import',
    description: 'Check the matched records before they are added.',
    icon: <BriefcaseIcon />,
    body: 'Rows that could not be matched are listed at the end of the file.',
    secondary: 'Cancel',
    primary: 'Continue',
    size: 'xl',
  },
  {
    id: 'Dialog-success-md',
    title: 'Import finished',
    description: 'All 128 records were added to your workspace.',
    icon: <CircleCheckIcon />,
    body: 'You can review the imported records now or keep working while we finish indexing them.',
    secondary: 'Close',
    primary: 'Done',
    type: 'success',
  },
  {
    id: 'Dialog-warning-tone-md',
    title: 'Close this case anyway?',
    description: 'Two filings are still open.',
    icon: <TriangleAlertIcon />,
    body: 'The statute of limitations passes in 14 days. Closing the case stops all reminders.',
    secondary: 'Keep case open',
    primary: 'Close case anyway',
    tone: 'warning',
  },
  {
    id: 'Dialog-danger-tone-sm',
    title: 'Delete this project?',
    description: 'This cannot be undone.',
    icon: <TrashIcon />,
    body: 'Everything in Quarterly planning is removed for the whole team.',
    secondary: 'Cancel',
    primary: 'Delete project',
    danger: true,
    size: 'sm',
    tone: 'danger',
  },
  {
    id: 'Dialog-danger-type-md',
    title: 'Remove patient from provider?',
    description: 'They will lose access to this patient.',
    icon: <CircleAlertIcon />,
    body: 'The patient stays on your roster and keeps their history.',
    secondary: 'Cancel',
    primary: 'Remove patient',
    danger: true,
    type: 'danger',
  },
  {
    id: 'Dialog-plain-sm',
    title: 'Rename project',
    description: 'Choose a name your team will recognise.',
    icon: <PencilIcon />,
    body: 'Project names are visible to everyone in the workspace.',
    secondary: 'Cancel',
    primary: 'Save',
    size: 'sm',
    type: 'plain',
  },
  {
    id: 'Dialog-info-full',
    title: 'Review all filings',
    description: 'Compare every filing side by side.',
    icon: <FileTextIcon />,
    body: 'This view fills the viewport with a 24px gap on every side.',
    secondary: 'Cancel',
    primary: 'Done',
    size: 'full',
  },
  {
    id: 'Dialog-bottom-sheet',
    label: 'Open bottom sheet',
    title: 'Add a note',
    description: 'Short forms keep the page behind in view.',
    icon: <PencilIcon />,
    body: 'The page behind stays readable while you write.',
    secondary: 'Cancel',
    primary: 'Save note',
    variant: 'bottom-sheet',
  },
];

function OpenDialog({
  context: { container, interactive, onOpenChange, open },
  spec,
}: {
  context: OverlayCaseContext;
  spec: DialogSpec;
}) {
  const close = () => onOpenChange(false);

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent
        closeOnEscape={interactive}
        container={container}
        size={spec.size}
        type={spec.type ?? 'info'}
        variant={spec.variant}
      >
        <DialogHeader>
          <DialogMedia tone={spec.tone}>{spec.icon}</DialogMedia>
          <DialogHeaderText>
            <DialogTitle>{spec.title}</DialogTitle>
            {spec.description ? <DialogDescription>{spec.description}</DialogDescription> : null}
          </DialogHeaderText>
        </DialogHeader>
        <DialogBody>
          <p className="m-0">{spec.body}</p>
        </DialogBody>
        <DialogFooter>
          <DialogFooterActions>
            <Button onClick={close} size="md" variant="secondary">
              {spec.secondary}
            </Button>
            <Button onClick={close} size="md" variant={spec.danger ? 'danger' : 'primary'}>
              {spec.primary}
            </Button>
          </DialogFooterActions>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function DialogCases() {
  return (
    <Example
      contentClassName="flex flex-wrap items-start gap-4"
      description="Typed tinted headers (info, success, warning, danger, plain), sizes sm, md, lg and full, and the bottom sheet. Each trigger opens the real dialog as an overlay; the compare harness holds it open in isolation."
      title="Dialog cases"
    >
      {SPECS.map((spec) => (
        <OverlayCase id={spec.id} key={spec.id} label={spec.label}>
          {(context) => <OpenDialog context={context} spec={spec} />}
        </OverlayCase>
      ))}
    </Example>
  );
}
