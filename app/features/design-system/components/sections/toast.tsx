import { useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Button } from '@/shared/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogFooterActions,
  DialogHeader,
  DialogHeaderText,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog';
import type { ToastStatusVariant } from '@/shared/ui/toast';
import { toast, TOAST_POSITIONS } from '@/shared/ui/toast';

import { ToastSample, type ToastSampleTone } from './toast-specimen';

const TONES = ['none', 'success', 'warning', 'danger', 'info'] as const satisfies ToastSampleTone[];

const COPY: Record<ToastSampleTone, { action: string; description: string; title: string }> = {
  none: {
    action: 'Undo',
    description: 'We will nudge you tomorrow at 9 AM.',
    title: 'Reminder set',
  },
  success: {
    action: 'Undo',
    description: 'Quarterly planning is ready.',
    title: 'Project created',
  },
  warning: {
    action: 'Manage',
    description: 'You have used 9 of 10 GB.',
    title: 'Storage almost full',
  },
  danger: {
    action: 'Retry',
    description: 'Check your connection and try again.',
    title: 'Could not save',
  },
  info: {
    action: 'Reload',
    description: 'Reload to get the latest changes.',
    title: 'New version available',
  },
};

const STATUS_VARIANTS = ['success', 'error', 'info'] as const;

const STATUS_LABELS: Record<ToastStatusVariant, string> = {
  error: 'Show error toast',
  info: 'Show info toast',
  success: 'Show success toast',
};

function showStatusToast(variant: ToastStatusVariant) {
  const show = {
    error: toast.error,
    info: toast.info,
    success: toast.success,
  }[variant];

  show('Message goes here', {
    action: {
      label: 'Undo',
      onClick: () => {},
    },
  });
}

function DialogToastExample() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger asChild>
        <Button size="md" variant="outline">
          Open dialog
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogHeaderText>
            <DialogTitle>Toast over dialog</DialogTitle>
            <DialogDescription>The toast stays above this dialog.</DialogDescription>
          </DialogHeaderText>
        </DialogHeader>
        <DialogFooter>
          <DialogFooterActions>
            <Button
              onClick={() =>
                toast.success('Saved while a dialog is open', {
                  action: {
                    label: 'Undo',
                    onClick: () => {},
                  },
                })
              }
              size="md"
            >
              Show toast
            </Button>
          </DialogFooterActions>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ToastSection() {
  return (
    <ComponentSection
      description="A floating notification for short feedback. Uses Sonner, with success, error, and info icons from the design system."
      id="toast"
      title="Toast"
    >
      <Example
        contentClassName="flex flex-col items-start gap-3"
        description="Title, text, action and dismiss. The tinted icon carries the tone."
        title="Tones"
      >
        {TONES.map((tone) => (
          <DsCase id={`Toast-${tone}-full`} key={tone}>
            <ToastSample
              action={COPY[tone].action}
              description={COPY[tone].description}
              id={`ds-toast-${tone}-full`}
              title={COPY[tone].title}
              tone={tone}
            />
          </DsCase>
        ))}
      </Example>

      <Example contentClassName="flex flex-col items-start gap-3" title="Without an action">
        {TONES.map((tone) => (
          <DsCase id={`Toast-${tone}-text`} key={tone}>
            <ToastSample
              description={COPY[tone].description}
              id={`ds-toast-${tone}-text`}
              title={COPY[tone].title}
              tone={tone}
            />
          </DsCase>
        ))}
      </Example>

      <Example
        contentClassName="flex flex-col items-start gap-3"
        title="Title only, no dismiss, long text"
      >
        <DsCase id="Toast-success-title-only">
          <ToastSample id="ds-toast-success-title-only" title="Project created" tone="success" />
        </DsCase>
        <DsCase id="Toast-danger-title-action">
          <ToastSample
            action="Retry"
            id="ds-toast-danger-title-action"
            title="Could not save"
            tone="danger"
          />
        </DsCase>
        <DsCase id="Toast-info-no-dismiss">
          <ToastSample
            action="Reload"
            description={COPY.info.description}
            dismiss={false}
            id="ds-toast-info-no-dismiss"
            title={COPY.info.title}
            tone="info"
          />
        </DsCase>
        <DsCase id="Toast-warning-long">
          <ToastSample
            action="Manage"
            description="You have used 9 of 10 GB. Archive closed cases or ask an owner to upgrade your plan to keep uploading documents."
            id="ds-toast-warning-long"
            title="Storage almost full"
            tone="warning"
          />
        </DsCase>
      </Example>

      <Example
        contentClassName="flex flex-wrap items-center gap-[8px]"
        description="Click a button to open that toast."
        title="Examples"
      >
        {STATUS_VARIANTS.map((variant) => (
          <Button
            key={variant}
            onClick={() => showStatusToast(variant)}
            size="md"
            variant="outline"
          >
            {STATUS_LABELS[variant]}
          </Button>
        ))}
        <Button
          onClick={() => toast('Message goes here', { closeButton: false })}
          size="md"
          variant="outline"
        >
          Show pill toast
        </Button>
        <Button
          onClick={() =>
            toast.success('Message goes here', {
              action: {
                label: 'Undo',
                onClick: () => toast.info('Undo clicked'),
              },
            })
          }
          size="md"
          variant="outline"
        >
          Show with undo
        </Button>
      </Example>

      <Example
        contentClassName="flex flex-wrap items-center gap-[8px]"
        description="Pass position on the toast, or set a default on Toaster."
        title="Position"
      >
        {TOAST_POSITIONS.map((position) => (
          <Button
            key={position}
            onClick={() =>
              toast.success(`Toast at ${position.replaceAll('-', ' ')}`, {
                position,
              })
            }
            size="sm"
            variant="outline"
          >
            {position.replaceAll('-', ' ')}
          </Button>
        ))}
      </Example>

      <Example
        description="Open the dialog, then show a toast. It should stay in front of the overlay."
        title="Above dialog"
      >
        <DialogToastExample />
      </Example>
    </ComponentSection>
  );
}
