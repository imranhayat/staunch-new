import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { BellIcon, FolderIcon, InboxIcon, PlusIcon } from '@/shared/ui/icons';

const COPY = 'Projects group tasks, files and people. Create the first one to get started.';
const ILLUSTRATION = '/images/illustrations/empty-patients.svg';

export function EmptyStateSection() {
  return (
    <ComponentSection
      description="Placeholder for lists and pages with no items. Icon chip, heading-sm title (18/600), tertiary body description, actions drawn 40px high and up to two actions; say what to do next. bordered is the design file's dashed card (violet edge, 96/24 padding), lg fills its parent with the 180px lavender illustration (full-page and in-table states)."
      id="empty-state"
      title="Empty State"
    >
      <Example
        contentClassName="flex flex-col items-stretch gap-10"
        description="The four DS specimens, stacked with space between them. Actions are always size sm."
        title="Variants"
      >
        <DsCase id="EmptyState-illustration">
          <p className="mb-3 text-body-sm text-fg-secondary">Full page, illustration</p>
          <EmptyState
            className="w-140 max-w-full"
            illustration={ILLUSTRATION}
            size="lg"
            subheading="Add your first patient to start tracking their treatment."
            title="No patients yet"
          >
            <Button size="sm">Add patient</Button>
          </EmptyState>
        </DsCase>
        <DsCase id="EmptyState-default">
          <p className="mb-3 text-body-sm text-fg-secondary">Default</p>
          <EmptyState
            className="w-140 max-w-full"
            icon={<FolderIcon />}
            size="md"
            subheading={COPY}
            title="No projects yet"
          >
            <div className="flex flex-wrap justify-center gap-2">
              <Button size="sm" variant="secondary">
                Clear filters
              </Button>
              <Button leftIcon={<PlusIcon />} size="sm">
                Create project
              </Button>
            </div>
          </EmptyState>
        </DsCase>
        <DsCase id="EmptyState-bordered">
          <p className="mb-3 text-body-sm text-fg-secondary">Bordered, no actions</p>
          <EmptyState
            className="w-140 max-w-full"
            icon={<InboxIcon />}
            size="md"
            subheading="New mentions and assignments will show up here."
            title="Nothing in the inbox"
            variant="bordered"
          />
        </DsCase>
        <DsCase id="EmptyState-sm">
          <p className="mb-3 text-body-sm text-fg-secondary">Small, inside a card</p>
          <div className="w-80 rounded-lg border border-subtle bg-surface p-6">
            <EmptyState
              icon={<BellIcon />}
              size="md"
              subheading="You are all caught up."
              title="No alerts"
            />
          </div>
        </DsCase>
      </Example>

      <Example title="Other compositions" contentClassName="flex flex-col items-start gap-10">
        <DsCase id="EmptyState-two-actions">
          <EmptyState
            className="w-[480px]"
            icon={<FolderIcon />}
            size="md"
            subheading={COPY}
            title="No projects yet"
          >
            <div className="flex flex-wrap justify-center gap-2">
              <Button size="sm" variant="secondary">
                Import projects
              </Button>
              <Button size="sm">Create project</Button>
            </div>
          </EmptyState>
        </DsCase>
        <DsCase id="EmptyState-no-actions">
          <EmptyState
            className="w-[480px]"
            icon={<FolderIcon />}
            size="md"
            subheading={COPY}
            title="No projects yet"
          />
        </DsCase>
        <DsCase id="EmptyState-bordered-action">
          <EmptyState
            className="w-[480px]"
            icon={<FolderIcon />}
            size="md"
            subheading={COPY}
            title="No projects yet"
            variant="bordered"
          >
            <Button size="sm" variant="secondary">
              Create project
            </Button>
          </EmptyState>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
