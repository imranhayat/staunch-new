import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Button } from '@/shared/ui/button';
import { Timeline, TimelineBar, TimelineItem } from '@/shared/ui/timeline';

export function TimelineSection() {
  return (
    <ComponentSection
      description="An ordered list of events or stages with a marker, a title and a line of detail. The steps variant is the approval progress; rows is the nested case list with icon markers and tinted rows. The bar shows a journey in proportion."
      id="timeline"
      title="Timeline"
    >
      <Example
        contentClassName="block w-full"
        description="Done (green check and connector), current (accent ring, aria-current step), upcoming (quiet title). Each title carries a spoken state."
        title="Steps"
      >
        <DsCase id="Timeline-steps">
          <div className="w-[320px]">
            <Timeline aria-label="Order progress">
              <TimelineItem meta="Nov 24 · Dr. Maria Alvarez" state="done" title="Order placed" />
              <TimelineItem meta="Waiting 1 day" state="current" title="Pending your approval" />
              <TimelineItem title="Assigned to facility" />
              <TimelineItem title="Confirmed" />
            </Timeline>
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="block w-full"
        description="A nested Timeline sits under the title and meta of its parent item."
        title="Steps, nested"
      >
        <DsCase id="Timeline-steps-nested">
          <div className="w-[320px]">
            <Timeline aria-label="Referral progress">
              <TimelineItem meta="Nov 20" state="done" title="Referral sent">
                <Timeline aria-label="Referral details">
                  <TimelineItem meta="Nov 20, 9:10 am" state="done" title="Draft saved" />
                  <TimelineItem meta="Nov 20, 9:42 am" state="done" title="Signed" />
                </Timeline>
              </TimelineItem>
              <TimelineItem meta="Waiting 2 days" state="current" title="Facility review" />
              <TimelineItem title="Scheduled" />
            </Timeline>
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="block w-full"
        description="Icon markers in a column joined by a line. tone tints the row and the marker (danger, warning, brand); the idle marker is the dashed circle."
        title="Rows"
      >
        <DsCase id="Timeline-rows">
          <div className="w-[640px]">
            <Timeline aria-label="Cases" variant="rows">
              <TimelineItem
                meta="No follow-up set after the last visit on Oct 28."
                state="current"
                title="Neck and lower back"
                tone="danger"
              />
              <TimelineItem
                meta="Insurance letter expires in 3 days."
                state="current"
                title="Right knee"
                tone="warning"
              />
              <TimelineItem
                meta="Needs a decision from the care team."
                state="current"
                title="Left shoulder"
                tone="brand"
              />
              <TimelineItem meta="Closed Sep 30." state="done" title="Wrist" />
              <TimelineItem meta="Not started." title="Lower back, follow-up" />
            </Timeline>
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="block w-full"
        description="actions holds buttons or tags at the end of a row."
        title="Rows with actions"
      >
        <div className="w-[640px]">
          <Timeline aria-label="Cases with actions" variant="rows">
            <TimelineItem
              actions={
                <Button size="sm" variant="secondary">
                  View case
                </Button>
              }
              meta="No follow-up set after the last visit on Oct 28."
              state="current"
              title="Neck and lower back"
              tone="danger"
            />
            <TimelineItem
              actions={
                <Button size="sm" variant="secondary">
                  View case
                </Button>
              }
              meta="Closed Sep 30."
              state="done"
              title="Wrist"
            />
          </Timeline>
        </div>
      </Example>

      <Example
        contentClassName="block w-full"
        description="Proportional journey bar read as one image: done, current and waiting segments sized by weight."
        title="Bar"
      >
        <DsCase id="Timeline-bar">
          <div className="w-[480px]">
            <TimelineBar
              aria-label="Treatment so far: Coastal Chiropractic Aug 12 to Sep 30, Dr. Maria Alvarez since Oct 2, MRI approved but not scheduled"
              segments={[
                { label: 'Dr. Sarah Bennett', state: 'done', weight: 49 },
                { label: 'Dr. Maria Alvarez', state: 'current', weight: 36 },
                { label: 'Dr. Priya Raman', state: 'waiting', weight: 15 },
              ]}
            />
          </div>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
