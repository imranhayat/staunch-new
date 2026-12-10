import type { RowSelectionState } from '@tanstack/react-table';
import type { LegacyColumnDef as ColumnDef } from '@tanstack/react-table/legacy';
import { type ReactNode, useEffect, useRef, useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { Example } from '@/features/design-system/components/Showcase';
import { BriefcaseIcon, CalendarIcon, ClockIcon, FileTextIcon, UserIcon } from '@/shared/ui/icons';
import { cellSecondaryClass, Table, TableCellPrimary } from '@/shared/ui/table';

type CaseRow = {
  id: string;
  caseId: string;
  patient: string;
  phase: string;
  provider: string;
  updated: string;
};

const ROWS: CaseRow[] = [
  {
    id: '1',
    caseId: 'CW-2418',
    patient: 'Ana Morales',
    phase: 'Referral sent',
    provider: 'Lone Star Pain Specialists',
    updated: '12 Nov 2026',
  },
  {
    id: '2',
    caseId: 'CW-2419',
    patient: 'Sofia Patel',
    phase: 'Scheduled',
    provider: 'Texas Spine Network',
    updated: '14 Nov 2026',
  },
  {
    id: '3',
    caseId: 'CW-2420',
    patient: 'Jordan Wells',
    phase: 'Treatment',
    provider: 'Gulf Coast Pain Care',
    updated: '18 Nov 2026',
  },
];

const noSort = { enableSorting: false } as const;

const COLUMNS: ColumnDef<CaseRow, unknown>[] = [
  {
    ...noSort,
    accessorKey: 'caseId',
    cell: ({ row }) => <TableCellPrimary>{row.original.caseId}</TableCellPrimary>,
    header: 'Case ID',
    id: 'caseId',
    meta: { icon: FileTextIcon, width: 112 },
  },
  {
    ...noSort,
    accessorKey: 'patient',
    cell: ({ row }) => <TableCellPrimary>{row.original.patient}</TableCellPrimary>,
    header: 'Patient',
    id: 'patient',
    meta: { icon: UserIcon, width: 180 },
  },
  {
    ...noSort,
    accessorKey: 'provider',
    header: 'Provider',
    id: 'provider',
    meta: { cellClassName: cellSecondaryClass, icon: BriefcaseIcon, width: 260 },
  },
  {
    ...noSort,
    accessorKey: 'phase',
    header: 'Phase',
    id: 'phase',
    meta: { cellClassName: cellSecondaryClass, icon: ClockIcon, width: 180 },
  },
  {
    ...noSort,
    accessorKey: 'updated',
    header: 'Updated',
    id: 'updated',
    meta: { cellClassName: cellSecondaryClass, icon: CalendarIcon, width: 160 },
  },
];

const NO_SELECTION: RowSelectionState = {};

function Frame({ children, scrolled }: { children: ReactNode; scrolled?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const region = ref.current?.querySelector<HTMLElement>('[role="region"]');

    if (region && scrolled) region.scrollLeft = 220;
  }, [scrolled]);

  return (
    <div ref={ref} style={{ width: 560 }}>
      {children}
    </div>
  );
}

export function TableFrozenCases() {
  const [selection, setSelection] = useState(NO_SELECTION);

  return (
    <Example
      description="frozenColumns keeps the first N columns at the start while the table scrolls sideways (give them a meta.width). The checkbox column joins them when rows are selectable. The first two cases are scrolled to show the frozen columns staying put."
      title="Frozen columns"
    >
      <DsCase id="Table-frozen-2-scrolled">
        <Frame scrolled>
          <Table
            ariaLabel="Cases"
            columns={COLUMNS}
            data={ROWS}
            frozenColumns={2}
            getRowId={(row) => row.id}
            pagination={false}
            showVerticalLines={false}
          />
        </Frame>
      </DsCase>
      <DsCase id="Table-frozen-1-scrolled">
        <Frame scrolled>
          <Table
            ariaLabel="Cases"
            columns={COLUMNS}
            data={ROWS}
            frozenColumns={1}
            getRowId={(row) => row.id}
            pagination={false}
            showVerticalLines={false}
          />
        </Frame>
      </DsCase>
      <DsCase id="Table-frozen-2-start">
        <Frame>
          <Table
            ariaLabel="Cases"
            columns={COLUMNS}
            data={ROWS}
            frozenColumns={2}
            getRowId={(row) => row.id}
            pagination={false}
            showVerticalLines={false}
          />
        </Frame>
      </DsCase>
      <DsCase id="Table-frozen-selection-scrolled">
        <Frame scrolled>
          <Table
            ariaLabel="Cases"
            columns={COLUMNS}
            data={ROWS}
            frozenColumns={2}
            getRowId={(row) => row.id}
            pagination={false}
            selection={{ onRowSelectionChange: setSelection, rowSelection: selection }}
            showVerticalLines={false}
          />
        </Frame>
      </DsCase>
    </Example>
  );
}
