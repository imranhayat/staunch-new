import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { DATE_TILE_STATUSES, DateTile } from '@/shared/ui/date-tile';

const DATES = {
  attended: '2026-11-04',
  missed: '2026-11-18',
  neutral: '2026-11-21',
  pending: '2026-12-03',
  upcoming: '2026-11-21',
} as const;

export function DateTileSection() {
  return (
    <ComponentSection
      description="A small calendar tile: month over day number, rendered as a <time> with a machine-readable date. The tint follows an appointment status; the status is also written in words nearby or through statusLabel."
      id="date-tile"
      title="Date tile"
    >
      <Example
        description="neutral (default), attended, missed, upcoming and pending. The month abbreviation is uppercase by style; the text stays 'Nov'."
        title="Statuses"
      >
        {DATE_TILE_STATUSES.map((status) => (
          <DsCase id={`DateTile-${status}`} key={status}>
            <DateTile date={DATES[status]} status={status} statusLabel={status} />
          </DsCase>
        ))}
      </Example>

      <Example
        description="Accepts a Date or a YYYY-MM-DD day, and a locale for the month name. Single and double digit days share the same box."
        title="Input and locale"
      >
        <DsCase id="DateTile-single-digit">
          <DateTile date="2026-03-02" />
        </DsCase>
        <DsCase id="DateTile-date-object">
          <DateTile date={new Date(2026, 11, 25)} status="upcoming" />
        </DsCase>
        <DsCase id="DateTile-locale-de">
          <DateTile date="2026-03-18" locale="de-DE" />
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
