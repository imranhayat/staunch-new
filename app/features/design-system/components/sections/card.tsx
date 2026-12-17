import { Link as RouterLink } from 'react-router';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Avatar } from '@/shared/ui/avatar';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeaderText,
  CardTitle,
  SummaryCard,
  SummaryCardHead,
  SummaryRow,
  SummaryRowMain,
} from '@/shared/ui/card';
import { CircleCheckIcon } from '@/shared/ui/icons';
import { Link } from '@/shared/ui/link';
import { Tag, TagList } from '@/shared/ui/tag';

import { PlanningBody, PlanningFooter, PlanningHeader } from './card-parts';

const W = 'w-90';

function Small({ title, description }: { description: string; title: string }) {
  return (
    <CardHeader>
      <CardHeaderText>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeaderText>
    </CardHeader>
  );
}

export function CardSection() {
  return (
    <ComponentSection
      id="card"
      title="Card"
      description="White surface with a subtle hairline, radius-xl, no shadow, padding 20. Header, body and footer are optional slots; a card inside a card becomes a nested tile. The summary card sits below; stat tiles and bar lists have their own Stat section."
    >
      <Example title="Slots" contentClassName="items-start">
        <DsCase id="Card-default">
          <Card className={W}>
            <PlanningHeader />
            <PlanningBody />
            <PlanningFooter />
          </Card>
        </DsCase>
        <DsCase id="Card-body-only">
          <Card className={W}>
            <PlanningBody />
          </Card>
        </DsCase>
        <DsCase id="Card-header-only">
          <Card className={W}>
            <PlanningHeader />
          </Card>
        </DsCase>
        <DsCase id="Card-header-body">
          <Card className={W}>
            <PlanningHeader />
            <PlanningBody />
          </Card>
        </DsCase>
      </Example>

      <Example title="Padding, variant and tone" contentClassName="items-start">
        <DsCase id="Card-padding-sm">
          <Card className={W} padding="sm">
            <PlanningHeader />
            <PlanningBody />
            <PlanningFooter />
          </Card>
        </DsCase>
        <DsCase id="Card-padding-lg">
          <Card className={W} padding="lg">
            <PlanningHeader />
            <PlanningBody />
            <PlanningFooter />
          </Card>
        </DsCase>
        <DsCase id="Card-flat">
          <Card className={W} variant="flat">
            <PlanningHeader />
            <PlanningBody />
          </Card>
        </DsCase>
        <DsCase id="Card-danger">
          <Card className={W} tone="danger">
            <Small description="This removes every project and file." title="Delete workspace" />
            <CardContent>Deleting is permanent and cannot be undone.</CardContent>
            <CardFooter>
              <Button size="sm" variant="danger">
                Delete workspace
              </Button>
            </CardFooter>
          </Card>
        </DsCase>
        <DsCase id="Card-nested">
          <Card className={W}>
            <Small description="12 tasks, 3 owners" title="Quarterly planning" />
            <CardContent>
              <Card>
                <Small description="Starts Monday" title="Sprint 14" />
                <PlanningBody />
              </Card>
            </CardContent>
          </Card>
        </DsCase>
      </Example>

      <Example
        title="Interactive"
        description="An anchor, a button or a div with data-interactive. Hover, pressed and focus."
        contentClassName="items-start"
      >
        <DsCase id="Card-link">
          <Card asChild className={W} interactive>
            <RouterLink to="#projects">
              <Small description="12 tasks, 3 owners" title="Quarterly planning" />
              <PlanningBody />
            </RouterLink>
          </Card>
        </DsCase>
        <DsCase id="Card-button">
          <div className={W}>
            <Card asChild interactive>
              <button type="button">
                <Small description="12 tasks, 3 owners" title="Quarterly planning" />
                <PlanningBody />
              </button>
            </Card>
          </div>
        </DsCase>
        <DsCase id="Card-interactive-div">
          <Card className={W} interactive>
            <Small description="12 tasks, 3 owners" title="Quarterly planning" />
            <PlanningBody />
          </Card>
        </DsCase>
      </Example>

      <Example
        title="Summary card"
        description="A titled card of short rows split by hairlines. The head carries a count badge or a View all link."
        contentClassName="items-start"
      >
        <DsCase id="Card-summary">
          <SummaryCard className={W}>
            <SummaryCardHead action={<Badge tone="warning">2</Badge>} title="Needs attention" />
            <SummaryRow>
              <Avatar tone="neutral">GP</Avatar>
              <SummaryRowMain sub="Sent Nov 10 · expires in 4 days" title="Gulf Coast Pain Care" />
              <Button size="sm" variant="secondary">
                Resend
              </Button>
            </SummaryRow>
            <SummaryRow>
              <Avatar tone="neutral">RW</Avatar>
              <SummaryRowMain sub="Sent Nov 12 · expires in 6 days" title="Riverside Wellness" />
              <Button size="sm" variant="secondary">
                Resend
              </Button>
            </SummaryRow>
          </SummaryCard>
        </DsCase>
        <DsCase id="Card-summary-link">
          <SummaryCard className={W}>
            <SummaryCardHead
              action={<Link href="#providers">View all</Link>}
              title="Recently added"
            />
            <SummaryRow>
              <Avatar tone="neutral">AW</Avatar>
              <SummaryRowMain sub="Added Nov 18" title="Dr. Alan Whitfield" />
              <Badge tone="success">
                <CircleCheckIcon />
                Active
              </Badge>
            </SummaryRow>
          </SummaryCard>
        </DsCase>
      </Example>

      <Example
        title="Tags"
        description="Small grey pills for specialties and services. Not interactive."
      >
        <DsCase id="Card-tags">
          <TagList>
            <Tag kind="descriptor">Chiropractic</Tag>
            <Tag kind="descriptor">Spine surgery</Tag>
            <Tag kind="descriptor">Physical therapy</Tag>
          </TagList>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
