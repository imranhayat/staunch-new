import type { ReactNode } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { Example } from '@/features/design-system/components/Showcase';
import { Button } from '@/shared/ui/button';
import { ArrowRightIcon, CheckIcon, EyeIcon } from '@/shared/ui/icons';
import {
  ListBody,
  type ListDotTone,
  ListRow,
  ListRowDot,
  ListRowEnd,
  ListRowMessage,
  ListRowName,
  ListRowWho,
} from '@/shared/ui/list';

/** The pixel-checked rows use plain stand-ins for the avatar and the action buttons (both components have their own compare); the last example uses the real Button. */
function AvatarStandIn() {
  return <span className="block size-8 flex-none rounded-full bg-bg-avatar" />;
}

function ActionStandIn() {
  return <span className="block size-8 flex-none rounded-sm bg-bg-muted" />;
}

function FeedActions({ real }: { real?: boolean }) {
  if (!real) {
    return (
      <>
        <ActionStandIn />
        <ActionStandIn />
        <ActionStandIn />
      </>
    );
  }
  return (
    <>
      <Button aria-label="Mark as read" size="icon-sm" variant="ghost">
        <EyeIcon />
      </Button>
      <Button aria-label="Open" size="icon-sm" variant="ghost">
        <ArrowRightIcon />
      </Button>
      <Button aria-label="Mark completed" size="icon-sm" variant="secondary">
        <CheckIcon />
      </Button>
    </>
  );
}

function FeedRow({
  message,
  name,
  real,
  subject,
  time,
  tone,
  unread = true,
}: {
  message: string;
  name: string;
  real?: boolean;
  subject: string;
  time: string;
  tone?: ListDotTone;
  unread?: boolean;
}) {
  return (
    <ListRow tabIndex={0} unread={unread} variant="feed">
      <ListRowDot tone={tone} />
      <ListRowWho>
        <AvatarStandIn />
        <ListRowName>{name}</ListRowName>
      </ListRowWho>
      <ListRowMessage subject={subject}>{message}</ListRowMessage>
      <ListRowEnd actions={<FeedActions real={real} />}>{time}</ListRowEnd>
    </ListRow>
  );
}

function FeedCard({ children }: { children: ReactNode }) {
  return (
    <div className="w-180">
      <ListBody variant="feed">{children}</ListBody>
    </div>
  );
}

const ROWS = {
  danger: {
    message: 'MRI, cervical spine · Reason: exam notes missing',
    name: 'Ana Morales',
    subject: 'Order rejected',
    time: '1h ago',
    tone: 'danger',
  },
  primary: {
    message: 'Re: follow-up appointment on Friday',
    name: 'Sofia Patel',
    subject: 'Message received',
    time: '3h ago',
  },
  read: {
    message: 'Lumbar MRI · Scheduled for Nov 28',
    name: 'Tom Nguyen',
    subject: 'Order approved',
    time: 'Yesterday',
    unread: false,
  },
  warning: {
    message: 'Epidural injection · Awaiting records',
    name: 'Derek Kim',
    subject: 'Procedure pending',
    time: '2h ago',
    tone: 'warning',
  },
} as const;

/** Feed rows: flat rows in one card with an unread dot. Showing unread is all it does; marking read is the app's job. */
export function ListFeedExamples() {
  return (
    <>
      <Example
        contentClassName="flex-col items-start"
        description="variant=feed on ListRow inside ListBody variant=feed. unread fills the dot (primary, or danger and warning by severity) and bolds the name and subject. The dot is named Unread for assistive tech only while the row is unread."
        title="Feed row: unread tones"
      >
        <DsCase id="ListFeed-unread-danger">
          <FeedCard>
            <FeedRow {...ROWS.danger} />
          </FeedCard>
        </DsCase>
        <DsCase id="ListFeed-unread-warning">
          <FeedCard>
            <FeedRow {...ROWS.warning} />
          </FeedCard>
        </DsCase>
        <DsCase id="ListFeed-unread-primary">
          <FeedCard>
            <FeedRow {...ROWS.primary} />
          </FeedCard>
        </DsCase>
      </Example>

      <Example
        contentClassName="flex-col items-start"
        description="Read rows are quiet: empty dot, regular weight, secondary text. Hover or focus swaps the time for the actions the caller passes."
        title="Feed row: read and group"
      >
        <DsCase id="ListFeed-read">
          <FeedCard>
            <FeedRow {...ROWS.read} />
          </FeedCard>
        </DsCase>
        <DsCase id="ListFeed-group">
          <FeedCard>
            <FeedRow {...ROWS.danger} />
            <FeedRow {...ROWS.warning} />
            <FeedRow {...ROWS.read} />
          </FeedCard>
        </DsCase>
      </Example>
      <Example
        contentClassName="flex-col items-start"
        description="Actions are whatever the caller passes (here real icon buttons). Hover the row or tab into it to swap the time for them."
        title="Feed row: real action buttons"
      >
        <FeedCard>
          <FeedRow {...ROWS.danger} real />
          <FeedRow {...ROWS.read} real />
        </FeedCard>
      </Example>
    </>
  );
}
