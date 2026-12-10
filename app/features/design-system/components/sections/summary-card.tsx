import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Avatar } from '@/shared/ui/avatar';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { CircleCheckIcon } from '@/shared/ui/icons';
import { Link } from '@/shared/ui/link';
import { SummaryCard, SummaryCardHead, SummaryRow, SummaryRowMain } from '@/shared/ui/summary-card';

const W = 'w-90';

export function SummaryCardSection() {
  return (
    <ComponentSection
      description="A titled card of short rows split by hairlines. White with a subtle edge, so it also works on the glass panel. The head carries a count badge or a View all link; avatars, badges and buttons that are direct children of a row keep their size."
      id="summary-card"
      title="Summary card"
    >
      <Example contentClassName="items-start" title="Head action">
        <DsCase id="SummaryCard-count">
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
        <DsCase id="SummaryCard-link">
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

      <Example contentClassName="items-start" title="Head and rows without an action">
        <DsCase id="SummaryCard-plain">
          <SummaryCard className={W}>
            <SummaryCardHead title="This week" />
            <SummaryRow>
              <SummaryRowMain title="Referrals received" />
              <Badge tone="neutral">14</Badge>
            </SummaryRow>
            <SummaryRow>
              <SummaryRowMain sub="Last updated Nov 18" title="Appointments booked" />
              <Badge tone="neutral">9</Badge>
            </SummaryRow>
          </SummaryCard>
        </DsCase>
        <DsCase id="SummaryCard-truncate">
          <SummaryCard className="w-72">
            <SummaryCardHead title="Long names" />
            <SummaryRow>
              <Avatar tone="neutral">BP</Avatar>
              <SummaryRowMain
                sub="Sent Nov 12 · expires in 6 days · reminder queued"
                title="Bayou Physical Therapy and Rehabilitation Group"
              />
              <Button size="sm" variant="secondary">
                Resend
              </Button>
            </SummaryRow>
          </SummaryCard>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
