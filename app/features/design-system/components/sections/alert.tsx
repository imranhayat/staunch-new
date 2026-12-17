import { useState } from 'react';
import { Link } from 'react-router';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import type { AlertTone } from '@/shared/ui/alert';
import { Alert, AlertAction, AlertClose, AlertDescription, AlertTitle } from '@/shared/ui/alert';
import { Button } from '@/shared/ui/button';

const TONES = ['info', 'success', 'warning', 'danger', 'neutral'] as const satisfies AlertTone[];

const COPY: Record<AlertTone, { action: string; description: string; title: string }> = {
  info: {
    action: 'Review',
    description: 'A new version is ready to install.',
    title: 'Update available',
  },
  success: {
    action: 'View project',
    description: 'Your changes are live for the whole team.',
    title: 'Project saved',
  },
  warning: {
    action: 'Review',
    description: 'You have used 9 of 10 seats.',
    title: 'Almost out of seats',
  },
  danger: {
    action: 'Update card',
    description: 'Your card was declined. Update it to keep access.',
    title: 'Payment failed',
  },
  neutral: {
    action: 'Details',
    description: 'Planned downtime on Sunday from 2 to 4 AM.',
    title: 'Maintenance window',
  },
};

// Catalog samples stay on the page, so they must not be assertive live regions.
const catalogRole = 'none' as const;

function DismissibleAlert() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <Button onClick={() => setOpen(true)} size="sm" variant="secondary">
        Show alert
      </Button>
    );
  }

  return (
    <Alert role={catalogRole} variant="info">
      <AlertTitle>Update available</AlertTitle>
      <AlertDescription>A new version is ready to install.</AlertDescription>
      <AlertClose onClick={() => setOpen(false)} />
    </Alert>
  );
}

export function AlertSection() {
  return (
    <ComponentSection
      description="Inline, persistent message on a tinted fill. Text is always fg-default; only the icon takes the tone. A title and description use 12px corners, and so does the compact one-line alert."
      id="alert"
      title="Alert"
    >
      <Example
        contentClassName="flex flex-col items-start gap-3"
        title="With title, actions and dismiss"
      >
        {TONES.map((tone) => (
          <DsCase id={`Alert-${tone}-full`} key={tone}>
            <div className="w-120">
              <Alert role={catalogRole} variant={tone}>
                <AlertTitle>{COPY[tone].title}</AlertTitle>
                <AlertDescription>{COPY[tone].description}</AlertDescription>
                <AlertAction>
                  <Button size="sm" variant="secondary">
                    {COPY[tone].action}
                  </Button>
                </AlertAction>
                <AlertClose />
              </Alert>
            </div>
          </DsCase>
        ))}
      </Example>

      <Example contentClassName="flex flex-col items-start gap-3" title="Compact, one line">
        {TONES.map((tone) => (
          <DsCase id={`Alert-${tone}-compact`} key={tone}>
            <div className="w-120">
              <Alert role={catalogRole} variant={tone}>
                <AlertDescription>{COPY[tone].description}</AlertDescription>
                <AlertClose />
              </Alert>
            </div>
          </DsCase>
        ))}
      </Example>

      <Example
        contentClassName="flex flex-col items-start gap-3"
        title="Title, description, link and wrapping actions"
      >
        <DsCase id="Alert-info-title-only">
          <div className="w-120">
            <Alert role={catalogRole} variant="info">
              <AlertTitle>Please fill the form</AlertTitle>
            </Alert>
          </div>
        </DsCase>
        <DsCase id="Alert-warning-description">
          <div className="w-120">
            <Alert role={catalogRole} variant="warning">
              <AlertTitle>Almost out of seats</AlertTitle>
              <AlertDescription>You have used 9 of 10 seats.</AlertDescription>
            </Alert>
          </div>
        </DsCase>
        <DsCase id="Alert-info-link">
          <div className="w-120">
            <Alert role={catalogRole} variant="info">
              <AlertDescription>
                Read the <Link to="#top">billing guide</Link> before you change plans.
              </AlertDescription>
            </Alert>
          </div>
        </DsCase>
        <DsCase id="Alert-danger-actions-wrap">
          <div className="w-75">
            <Alert role={catalogRole} variant="danger">
              <AlertTitle>Payment failed</AlertTitle>
              <AlertDescription>Your card was declined.</AlertDescription>
              <AlertAction>
                <Button size="sm" variant="secondary">
                  Update card
                </Button>
                <Button size="sm" variant="ghost">
                  Contact support
                </Button>
              </AlertAction>
            </Alert>
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="flex w-full flex-col items-stretch gap-3"
        description="Close hides the alert. Show alert brings it back."
        title="Dismissible"
      >
        <DismissibleAlert />
      </Example>
    </ComponentSection>
  );
}
