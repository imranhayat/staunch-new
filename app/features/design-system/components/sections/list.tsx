import { Link } from 'react-router';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Avatar } from '@/shared/ui/avatar';
import { Badge } from '@/shared/ui/badge';
import { CircleCheckIcon } from '@/shared/ui/icons';
import {
  List,
  ListBody,
  ListHead,
  ListRow,
  ListRowGo,
  ListRowMain,
  ListRowMeta,
  ListRowSub,
  ListRowTitle,
} from '@/shared/ui/list';

import { ListFeedExamples } from './list-feed';

type Status = 'success' | 'warning' | 'neutral';

const STATUS_CLASS: Record<Status, string> = {
  neutral: 'bg-bg-muted',
  success: 'bg-bg-success-subtle',
  warning: 'bg-bg-warning-subtle',
};

/**
 * The pixel-checked specimens use plain stand-ins for the avatar and the status badge: both
 * components follow the design file (spec 002), not the DS bundle the harness compares against,
 * so the stand-ins keep the diff about the list row. The real components are shown below.
 */
function AvatarStandIn() {
  return <span className="block size-10 flex-none rounded-full bg-bg-avatar" />;
}

function BadgeStandIn({ status }: { status: Status }) {
  return <span className={`block h-5 w-17 flex-none rounded-full ${STATUS_CLASS[status]}`} />;
}

interface DirectoryRowProps {
  count?: string;
  name: string;
  selected?: boolean;
  status?: Status;
  sub?: string;
}

function DirectoryRow({ count, name, selected, status, sub }: DirectoryRowProps) {
  return (
    <ListRow selected={selected} tabIndex={0}>
      <AvatarStandIn />
      <ListRowMain>
        <ListRowTitle>{name}</ListRowTitle>
        {sub ? <ListRowSub>{sub}</ListRowSub> : null}
      </ListRowMain>
      {status ? <BadgeStandIn status={status} /> : null}
      {count ? (
        <ListRowMeta>
          <strong>{count}</strong> providers
        </ListRowMeta>
      ) : null}
      <ListRowGo />
    </ListRow>
  );
}

export function ListSection() {
  return (
    <ComponentSection
      description="A list of records where each row is its own card. Hover firms the edge, a selected row tints primary. Rows render as a link, button or li with asChild. Selection and unread are shown, never changed, by the component."
      id="list"
      title="List"
    >
      <Example contentClassName="flex-col items-start" title="Row">
        <DsCase id="List-row-default">
          <div className="w-160">
            <DirectoryRow
              count="18"
              name="Texas Spine Network"
              status="success"
              sub="Dr. Maria Alvarez"
            />
          </div>
        </DsCase>
        <DsCase id="List-static-row">
          <div className="w-160">
            <ListRow>
              <AvatarStandIn />
              <ListRowMain>
                <ListRowTitle>Rio Grande Chiropractic</ListRowTitle>
                <ListRowSub>Lena Fischer</ListRowSub>
              </ListRowMain>
              <ListRowMeta>
                <strong>7</strong> providers
              </ListRowMeta>
            </ListRow>
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="flex-col items-start"
        description="selected sets data-state and aria-current. aria-selected from the caller styles the same."
        title="Selected"
      >
        <DsCase id="List-row-selected">
          <div className="w-160">
            <DirectoryRow
              count="12"
              name="Gulf Coast Pain Care"
              selected
              status="warning"
              sub="Priya Raman"
            />
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="flex-col items-start"
        description="While an ancestor carries data-detail=open the meta columns drop out."
        title="Detail open"
      >
        <DsCase id="List-row-detail-open">
          <div className="relative isolate w-160 overflow-clip" data-detail="open">
            <DirectoryRow
              count="9"
              name="Houston Imaging Partners"
              status="success"
              sub="James Okafor"
            />
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="flex-col items-start"
        description="Title and sub line truncate; the badge, icon and avatar never shrink."
        title="Truncation and minimal"
      >
        <DsCase id="List-row-truncate">
          <div className="w-90">
            <DirectoryRow
              name="North Texas Orthopedics and Sports Medicine Associates"
              sub="Daniel Reyes, administrator for the north region"
            />
          </div>
        </DsCase>
        <DsCase id="List-row-minimal">
          <div className="w-90">
            <ListRow tabIndex={0}>
              <ListRowMain>
                <ListRowTitle>Rio Grande Chiropractic</ListRowTitle>
              </ListRowMain>
              <BadgeStandIn status="neutral" />
            </ListRow>
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="flex-col items-start"
        description="Head with the count on the left and the sort on the right, then the rows 8px apart."
        title="List with head"
      >
        <DsCase id="List-with-head">
          <List className="w-160">
            <ListHead>
              <span>12 directories</span>
              <span>Sorted by name, A–Z</span>
            </ListHead>
            <ListBody>
              <DirectoryRow
                count="18"
                name="Texas Spine Network"
                status="success"
                sub="Dr. Maria Alvarez"
              />
              <DirectoryRow
                count="12"
                name="Gulf Coast Pain Care"
                selected
                status="warning"
                sub="Priya Raman"
              />
              <DirectoryRow
                count="7"
                name="Rio Grande Chiropractic"
                status="neutral"
                sub="Lena Fischer"
              />
            </ListBody>
          </List>
        </DsCase>
      </Example>

      <Example
        contentClassName="flex-col items-start"
        description="With the real Avatar and Badge, rendered as a router link through asChild."
        title="As a link"
      >
        <List className="w-160">
          <ListBody>
            <ListRow asChild>
              <Link to="/design-system">
                <Avatar tone="neutral">TS</Avatar>
                <ListRowMain>
                  <ListRowTitle>Texas Spine Network</ListRowTitle>
                  <ListRowSub>Dr. Maria Alvarez</ListRowSub>
                </ListRowMain>
                <Badge tone="success">
                  <CircleCheckIcon />
                  Active
                </Badge>
                <ListRowMeta>
                  <strong>18</strong> providers
                </ListRowMeta>
                <ListRowGo />
              </Link>
            </ListRow>
          </ListBody>
        </List>
      </Example>

      <ListFeedExamples />
    </ComponentSection>
  );
}
