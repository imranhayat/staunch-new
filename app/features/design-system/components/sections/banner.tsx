import { useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Banner, type BannerTone } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { Link } from '@/shared/ui/link';

const TONES = [
  'info',
  'brand',
  'success',
  'warning',
  'danger',
  'neutral',
  'primary',
] as const satisfies BannerTone[];

const COPY: Record<BannerTone, { action: string; description: string; title: string }> = {
  info: {
    title: 'Scheduled maintenance',
    description: 'Sunday from 2 to 4 AM. Saving may be unavailable.',
    action: 'Details',
  },
  brand: {
    title: 'New: Case timeline',
    description: 'See every filing and deadline in one place.',
    action: 'Take a tour',
  },
  success: {
    title: 'Import finished',
    description: 'All 128 records were added to your workspace.',
    action: 'View records',
  },
  warning: {
    title: 'Statute of limitations in 14 days',
    description: 'Two cases need a filed complaint.',
    action: 'Review cases',
  },
  danger: {
    title: 'Sync is paused',
    description: 'We could not reach your calendar. Reconnect to resume.',
    action: 'Reconnect',
  },
  neutral: {
    title: 'Read-only mode',
    description: 'Ask an owner to give you edit access.',
    action: 'Request access',
  },
  primary: {
    title: 'Your trial ends in 3 days',
    description: 'Pick a plan to keep every case and document.',
    action: 'Choose plan',
  },
};

// A text `action` renders as a link button; the DS draws a small secondary button, so specimens pass one.
const dsAction = (label: string) => (
  <Button size="sm" variant="secondary">
    {label}
  </Button>
);

// Catalog samples stay on the page, so they must not be live regions.
const catalogRole = 'none' as const;

function DismissibleBanner() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <Button onClick={() => setOpen(true)} size="sm" variant="secondary">
        Show banner
      </Button>
    );
  }

  return (
    <Banner
      action={dsAction('Details')}
      description="Sunday from 2 to 4 AM."
      onClose={() => setOpen(false)}
      role={catalogRole}
      title="Scheduled maintenance"
      variant="info"
    />
  );
}

function DismissibleStack() {
  const [open, setOpen] = useState<BannerTone[]>(['info', 'warning', 'danger']);

  return (
    <div className="flex w-full flex-col gap-3">
      {open.map((tone) => (
        <Banner
          action="Details"
          description={COPY[tone].description}
          key={tone}
          onClose={() => setOpen((current) => current.filter((item) => item !== tone))}
          role={catalogRole}
          title={COPY[tone].title}
          variant={tone}
        />
      ))}
      <div>
        <Button
          onClick={() => setOpen(['info', 'warning', 'danger'])}
          size="sm"
          variant="secondary"
        >
          Reset stack
        </Button>
      </div>
    </div>
  );
}

export function BannerSection() {
  return (
    <ComponentSection
      description="Full-width message bar for the top of a page or section. The six tinted tones keep fg-default text and colour only the icon; primary is the solid fill, at most once per page. The title sits on its own line with the description below."
      id="banner"
      title="Banner"
    >
      <Example
        contentClassName="flex flex-col items-start gap-3"
        title="With title, description, action and dismiss"
      >
        {TONES.map((tone) => (
          <DsCase id={`Banner-${tone}-full`} key={tone}>
            <div className="w-180">
              <Banner
                action={dsAction(COPY[tone].action)}
                description={COPY[tone].description}
                onClose={() => undefined}
                role={catalogRole}
                title={COPY[tone].title}
                variant={tone}
              />
            </div>
          </DsCase>
        ))}
      </Example>

      <Example contentClassName="flex flex-col items-start gap-3" title="Plain message, no title">
        {TONES.map((tone) => (
          <DsCase id={`Banner-${tone}-plain`} key={tone}>
            <div className="w-180">
              <Banner
                action={dsAction(COPY[tone].action)}
                description={COPY[tone].description}
                onClose={() => undefined}
                role={catalogRole}
                title=""
                variant={tone}
              />
            </div>
          </DsCase>
        ))}
      </Example>

      <Example
        contentClassName="flex flex-col items-start gap-3"
        title="Text only, title only, links"
      >
        <DsCase id="Banner-info-text-only">
          <div className="w-180">
            <Banner
              description="Scheduled maintenance on Sunday from 2 to 4 AM."
              role={catalogRole}
              title=""
            />
          </div>
        </DsCase>
        <DsCase id="Banner-warning-title-only">
          <div className="w-180">
            <Banner
              onClose={() => undefined}
              role={catalogRole}
              title="Statute of limitations in 14 days"
              variant="warning"
            />
          </div>
        </DsCase>
        <DsCase id="Banner-info-link">
          <div className="w-180">
            <Banner
              description={
                <>
                  Read the{' '}
                  <Link href="#top" tone="inherit">
                    release notes
                  </Link>{' '}
                  for what changed.
                </>
              }
              role={catalogRole}
              title=""
            />
          </div>
        </DsCase>
        <DsCase id="Banner-primary-link">
          <div className="w-180">
            <Banner
              action={dsAction('Got it')}
              description={
                <>
                  See{' '}
                  <Link href="#top" tone="inherit">
                    what is new
                  </Link>{' '}
                  in this release.
                </>
              }
              role={catalogRole}
              title=""
              variant="primary"
            />
          </div>
        </DsCase>
        <DsCase id="Banner-warning-narrow">
          <div className="w-135">
            <Banner
              action={dsAction('Review cases')}
              description="Two cases need a filed complaint."
              onClose={() => undefined}
              role={catalogRole}
              title="Statute of limitations in 14 days"
              variant="warning"
            />
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="flex w-full flex-col items-stretch"
        description="Close hides the banner. Show banner brings it back."
        title="Dismissible"
      >
        <DismissibleBanner />
      </Example>

      <Example
        contentClassName="flex w-full flex-col items-stretch"
        description="Dismissing one moves focus to the next banner's first control, else the previous one's, else leaves it on the page body."
        title="Dismissible stack"
      >
        <DismissibleStack />
      </Example>
    </ComponentSection>
  );
}
