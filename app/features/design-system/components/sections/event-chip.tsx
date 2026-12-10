import type { ReactNode } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { EventChip } from '@/shared/ui/event-chip';

/** The box a calendar draws around the chip. The chip itself is the title and the time inside it. */
function EventBox({ children, width = 'w-[160px]' }: { children: ReactNode; width?: string }) {
  return (
    <div
      className={`${width} rounded-md border border-transparent bg-bg-primary-subtle p-2 text-body-sm text-fg-default`}
      data-slot="event-chip-specimen"
    >
      {children}
    </div>
  );
}

export function EventChipSection() {
  return (
    <ComponentSection
      description="An event's title and time as the calendar draws them inside an event box, with a small repeat icon when the event is one of a series. The icon is named for the rule (Repeats: Weekly on Mon). Colour, size and clipping come from the calendar that hosts the chip."
      id="event-chip"
      title="Event chip"
    >
      <Example
        description="Title in medium weight over the time in secondary text."
        title="Title and time"
      >
        <DsCase id="EventChip-default">
          <EventBox>
            <EventChip timeText="11:00 – 12:00" title="Case review" />
          </EventBox>
        </DsCase>
        <DsCase id="EventChip-no-time">
          <EventBox>
            <EventChip title="Time off" />
          </EventBox>
        </DsCase>
      </Example>

      <Example
        description="repeatLabel marks one of a series: a 12px icon before the title, named Repeats plus the rule."
        title="Repeating"
      >
        <DsCase id="EventChip-repeating">
          <EventBox>
            <EventChip repeatLabel="Weekly on Mon" timeText="10:00 – 10:30" title="Team standup" />
          </EventBox>
        </DsCase>
        <DsCase id="EventChip-repeating-long">
          <EventBox width="w-[120px]">
            <EventChip
              repeatLabel="Every 2 weeks on Tue, Thu, until 20 Dec"
              timeText="10:00 – 10:30"
              title="Clinical handover"
            />
          </EventBox>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
