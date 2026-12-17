import { Link } from 'react-router';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Avatar } from '@/shared/ui/avatar';
import { Button } from '@/shared/ui/button';
import { ChevronLeftIcon, DownloadIcon, PencilIcon, PlusIcon, UploadIcon } from '@/shared/ui/icons';
import {
  Page,
  PageHeader,
  PageTitle,
  Setting,
  Toolbar,
  ToolbarGrow,
} from '@/shared/ui/page-layout';

const CARD = 'rounded-xl border border-subtle bg-bg-surface p-6';

function Actions() {
  return (
    <>
      <Button leftIcon={<DownloadIcon />} size="md" variant="secondary">
        Export
      </Button>
      <Button aria-label="Upload" size="icon-md" variant="ghost">
        <UploadIcon />
      </Button>
      <Button leftIcon={<PlusIcon />} size="md">
        Invite member
      </Button>
    </>
  );
}

function BackLink() {
  return (
    <Link to="#page-layout">
      <ChevronLeftIcon />
      Patients
    </Link>
  );
}

function EntityActions() {
  return (
    <Button leftIcon={<PencilIcon />} size="md" variant="secondary">
      Edit
    </Button>
  );
}

export function PageLayoutSection() {
  return (
    <ComponentSection
      description="Page frame (1200px max), page header (heading-lg title, no description line, page actions on the right), toolbar and settings rows."
      id="page-layout"
      title="Page layout"
    >
      <Example title="Page header">
        <DsCase id="PageLayout-header">
          <div style={{ width: 960 }}>
            <PageHeader actions={<Actions />}>
              <PageTitle>Team</PageTitle>
            </PageHeader>
          </div>
        </DsCase>
        <DsCase id="PageLayout-header-title-only">
          <div style={{ width: 960 }}>
            <PageHeader>
              <PageTitle>Dashboard</PageTitle>
            </PageHeader>
          </div>
        </DsCase>
        <DsCase id="PageLayout-header-narrow">
          <div style={{ width: 360 }}>
            <PageHeader
              actions={
                <>
                  <Button leftIcon={<DownloadIcon />} size="md" variant="secondary">
                    Export
                  </Button>
                  <Button leftIcon={<PlusIcon />} size="md">
                    Invite member
                  </Button>
                </>
              }
            >
              <PageTitle>Team</PageTitle>
            </PageHeader>
          </div>
        </DsCase>
      </Example>
      <Example
        description="variant entity, the record header: back crumb, 48px avatar, name as the title, one meta line, actions on the right."
        title="Entity header"
      >
        <DsCase id="PageLayout-entity">
          <div style={{ width: 960 }}>
            <PageHeader
              actions={<EntityActions />}
              avatar={
                <Avatar size="48" tone="purple">
                  MT
                </Avatar>
              }
              back={<BackLink />}
              meta="Neck and lower back · Referred by Jordan Cole"
              variant="entity"
            >
              <PageTitle>Maya Torres</PageTitle>
            </PageHeader>
          </div>
        </DsCase>
        <DsCase id="PageLayout-entity-no-meta">
          <div style={{ width: 960 }}>
            <PageHeader
              avatar={
                <Avatar size="48" tone="blue">
                  PR
                </Avatar>
              }
              back={<BackLink />}
              variant="entity"
            >
              <PageTitle>Priya Raman</PageTitle>
            </PageHeader>
          </div>
        </DsCase>
        <DsCase id="PageLayout-entity-plain">
          <div style={{ width: 960 }}>
            <PageHeader actions={<EntityActions />} meta="Last updated today" variant="entity">
              <PageTitle>Case 2418</PageTitle>
            </PageHeader>
          </div>
        </DsCase>
        <DsCase id="PageLayout-entity-narrow">
          <div style={{ width: 360 }}>
            <PageHeader
              actions={<EntityActions />}
              avatar={
                <Avatar size="48" tone="green">
                  DW
                </Avatar>
              }
              back={<BackLink />}
              meta="Follow-up · Dr. Cole"
              variant="entity"
            >
              <PageTitle>Dana Whitfield</PageTitle>
            </PageHeader>
          </div>
        </DsCase>
      </Example>
      <Example title="Page">
        <DsCase id="PageLayout-page">
          <div style={{ width: 1344 }}>
            <Page>
              <PageHeader
                actions={
                  <Button leftIcon={<PlusIcon />} size="md">
                    Invite member
                  </Button>
                }
              >
                <PageTitle>Team</PageTitle>
              </PageHeader>
              <div className={CARD}>Members and roles live here.</div>
              <div className={CARD}>Pending invitations.</div>
            </Page>
          </div>
        </DsCase>
      </Example>
      <Example title="Toolbar and settings">
        <DsCase id="PageLayout-toolbar">
          <div style={{ width: 640 }}>
            <Toolbar>
              <Button size="sm" variant="secondary">
                All roles
              </Button>
              <Button size="sm" variant="secondary">
                Active
              </Button>
              <ToolbarGrow />
              <Button size="sm" variant="tonal">
                Reset
              </Button>
            </Toolbar>
          </div>
        </DsCase>
        <DsCase id="PageLayout-setting">
          <div style={{ width: 640 }}>
            <Setting
              control={
                <Button size="sm" variant="secondary">
                  Configure
                </Button>
              }
              description="Send a summary of new requests every morning."
              title="Email notifications"
            />
            <Setting
              control={
                <Button size="sm" variant="secondary">
                  Configure
                </Button>
              }
              description="Ask for a code when signing in from a new device."
              title="Two-step sign in"
            />
            <Setting
              control={
                <Button size="sm" variant="secondary">
                  Change
                </Button>
              }
              title="Session timeout"
            />
          </div>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
