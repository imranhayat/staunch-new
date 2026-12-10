import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Badge } from '@/shared/ui/badge';
import { Card, CardContent } from '@/shared/ui/card';
import {
  CheckIcon,
  CircleAlertIcon,
  ClockIcon,
  FolderIcon,
  TrendingUpIcon,
  UserIcon,
} from '@/shared/ui/icons';
import {
  BarList,
  BarRow,
  KeyValueList,
  Stat,
  StatIcon,
  StatTile,
  StatTiles,
} from '@/shared/ui/stat';

const CELL = 'w-60';

export function StatSection() {
  return (
    <ComponentSection
      description="Numbers at a glance: the tile row that opens a management screen, a bar list for a ranking, and a stat inside a card with an optional trend."
      id="stat"
      title="Stat"
    >
      <Example
        contentClassName="block"
        description="Icon chip, label, number and a caption. Each tile carries its own white surface; the tone tints the chip."
        title="Stat tiles"
      >
        <DsCase id="Stat-tiles-row">
          <StatTiles className="w-225">
            <StatTile icon={<FolderIcon />} label="Directories" note="+2 this month" value="12" />
            <StatTile
              icon={<CheckIcon />}
              label="Active"
              note="67% of all"
              tone="success"
              value="8"
            />
            <StatTile
              icon={<ClockIcon />}
              label="Invited"
              note="1 link expired"
              tone="warning"
              value="2"
            />
            <StatTile
              icon={<CircleAlertIcon />}
              label="Expired"
              note="Resend the invite"
              tone="danger"
              value="1"
            />
          </StatTiles>
        </DsCase>
      </Example>

      <Example
        contentClassName="block"
        description="One bar per item. The bar width is the data."
        title="Bar list"
      >
        <DsCase id="Stat-bar-list">
          <BarList className="w-160">
            <BarRow label="Dr. Alan Whitfield" percent={100} value="38" />
            <BarRow label="Dr. Priya Nair" percent={82} value="31" />
            <BarRow label="Bayou Physical Therapy" percent={63} value="24" />
          </BarList>
        </DsCase>
      </Example>

      <Example
        contentClassName="items-start"
        description="Label, display number and an optional trend. Always inside a card."
        title="Stat in a card"
      >
        <DsCase id="Stat-trend-positive">
          <Card className={CELL}>
            <CardContent>
              <Stat
                foot={
                  <>
                    <Badge tone="success">
                      <TrendingUpIcon />
                      12%
                    </Badge>
                    <span>vs last month</span>
                  </>
                }
                label="Active members"
                value="1,284"
              />
            </CardContent>
          </Card>
        </DsCase>
        <DsCase id="Stat-trend-negative">
          <Card className={CELL}>
            <CardContent>
              <Stat
                foot={
                  <>
                    <Badge tone="danger">0.3%</Badge>
                    <span>vs last month</span>
                  </>
                }
                label="Churn"
                value="2.4%"
              />
            </CardContent>
          </Card>
        </DsCase>
        <DsCase id="Stat-default">
          <Card className={CELL}>
            <CardContent>
              <Stat label="Open tasks" value="86" />
            </CardContent>
          </Card>
        </DsCase>
      </Example>

      <Example title="Stat icon" description="Round 48px chip tinted by status.">
        <DsCase id="Stat-icon-neutral">
          <StatIcon>
            <CheckIcon />
          </StatIcon>
        </DsCase>
        <DsCase id="Stat-icon-success">
          <StatIcon tone="success">
            <CheckIcon />
          </StatIcon>
        </DsCase>
        <DsCase id="Stat-icon-warning">
          <StatIcon tone="warning">
            <ClockIcon />
          </StatIcon>
        </DsCase>
        <DsCase id="Stat-icon-danger">
          <StatIcon tone="danger">
            <CircleAlertIcon />
          </StatIcon>
        </DsCase>
        <DsCase id="Stat-icon-brand">
          <StatIcon tone="brand">
            <UserIcon />
          </StatIcon>
        </DsCase>
      </Example>

      <Example title="Key-value list" contentClassName="items-start">
        <DsCase id="Stat-kv">
          <KeyValueList
            className="w-105"
            items={[
              { label: 'Date of birth', value: 'Mar 14, 1988' },
              { label: 'Insurance', value: 'Blue Cross PPO' },
              { label: 'Primary provider', value: 'Dr. Alan Whitfield' },
            ]}
          />
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
