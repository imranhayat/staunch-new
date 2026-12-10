import type { LegacyColumnDef as ColumnDef } from '@tanstack/react-table/legacy';
import { type ReactNode } from 'react';

import { Avatar } from '@/shared/ui/avatar';
import { Button } from '@/shared/ui/button';
import {
  BriefcaseIcon,
  CalendarIcon,
  ClockIcon,
  EllipsisIcon,
  MailIcon,
  UserIcon,
} from '@/shared/ui/icons';
import {
  cellSecondaryClass,
  Table,
  TableCellPrimary,
  TableCellTruncate,
  type TableSelection,
} from '@/shared/ui/table';

type Person = { email: string; id: string; initials: string; joined: string; name: string };

export const PEOPLE: Person[] = [
  { email: 'jia@staunch.co', id: '1', initials: 'JK', joined: '12 Oct 2026', name: 'Jia Kim' },
  {
    email: 'marcus@staunch.co',
    id: '2',
    initials: 'ML',
    joined: '03 Nov 2026',
    name: 'Marcus Lee',
  },
  { email: 'priya@staunch.co', id: '3', initials: 'PS', joined: '18 Nov 2026', name: 'Priya Shah' },
];

export const MANY: Person[] = Array.from({ length: 12 }, (_, index) => ({
  email: `member${index + 1}@staunch.co`,
  id: String(index + 1),
  initials: 'AB',
  joined: `0${((index + 1) % 9) + 1} Nov 2026`,
  name: `Member ${index + 1}`,
}));

export const noSort = { enableSorting: false } as const;

export const ACTIONS: ColumnDef<Person, unknown> = {
  ...noSort,
  cell: ({ row }) => (
    <Button
      aria-label={`Actions for ${row.original.name}`}
      size="icon-sm"
      type="button"
      variant="ghost"
    >
      <EllipsisIcon />
    </Button>
  ),
  header: () => <span className="sr-only">Actions</span>,
  id: 'actions',
  meta: { cellClassName: 'w-control-lg', headerClassName: 'w-control-lg' },
};

export const NAME: ColumnDef<Person, unknown> = {
  accessorKey: 'name',
  cell: ({ row }) => (
    <TableCellPrimary>
      <Avatar size="sm" tone="brand">
        {row.original.initials}
      </Avatar>
      <span>{row.original.name}</span>
    </TableCellPrimary>
  ),
  header: 'Name',
  id: 'name',
  meta: { icon: UserIcon },
};

export const EMAIL: ColumnDef<Person, unknown> = {
  ...noSort,
  accessorKey: 'email',
  header: 'Email',
  id: 'email',
  meta: { cellClassName: cellSecondaryClass, icon: MailIcon },
};

export const JOINED: ColumnDef<Person, unknown> = {
  ...noSort,
  accessorKey: 'joined',
  header: 'Joined',
  id: 'joined',
  meta: { cellClassName: cellSecondaryClass, icon: CalendarIcon },
};

export const COLUMNS = [NAME, EMAIL, JOINED, ACTIONS];

type Order = 'asc' | 'desc' | null;

export function Specimen({
  columns = COLUMNS,
  data = PEOPLE,
  interactive = true,
  order = null,
  ...props
}: {
  ariaLabel?: string;
  columns?: ColumnDef<Person, unknown>[];
  data?: Person[];
  density?: 'compact' | 'default';
  interactive?: boolean;
  onRow?: (record: Person) => { 'aria-selected'?: boolean; 'data-force'?: string };
  order?: Order;
  scroll?: { y: number };
  selection?: Parameters<typeof Table<Person>>[0]['selection'];
}) {
  return (
    <div style={{ width: 960 }}>
      <Table
        showVerticalLines={false}
        ariaLabel="Team members"
        columns={columns}
        data={data}
        getRowId={(row) => row.id}
        onSortingChange={() => undefined}
        pagination={false}
        rowInteractive={interactive}
        sorting={order ? [{ desc: order === 'desc', id: 'name' }] : []}
        {...props}
      />
    </div>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-table border border-subtle bg-bg-surface shadow-sm">
      {children}
    </div>
  );
}

export const ALL_SELECTED: TableSelection = {
  onRowSelectionChange: () => undefined,
  rowSelection: { '1': true, '2': true, '3': true },
};
export const TWO_SELECTED: TableSelection = {
  onRowSelectionChange: () => undefined,
  rowSelection: { '1': true, '2': true },
};

export function selectedRows() {
  return { 'aria-selected': true as const };
}

export const PATIENTS: ColumnDef<
  { id: string; name: string; provider: string; visits: string },
  unknown
>[] = [
  {
    ...noSort,
    accessorKey: 'name',
    cell: ({ row }) => <TableCellPrimary>{row.original.name}</TableCellPrimary>,
    header: 'Patient',
    id: 'name',
    meta: { icon: UserIcon },
  },
  {
    ...noSort,
    accessorKey: 'provider',
    cell: ({ row }) => (
      <TableCellTruncate style={{ '--_max': '160px' } as never}>
        {row.original.provider}
      </TableCellTruncate>
    ),
    header: 'Provider',
    id: 'provider',
    meta: { cellClassName: cellSecondaryClass, icon: BriefcaseIcon },
  },
  {
    ...noSort,
    accessorKey: 'visits',
    header: 'Visits',
    id: 'visits',
    meta: { cellClassName: cellSecondaryClass, icon: ClockIcon, numeric: true },
  },
  {
    ...ACTIONS,
  } as never,
];

type Visit = (typeof VISITS)[number];

export const SORTABLE_PATIENTS = (PATIENTS as ColumnDef<Visit, unknown>[]).map((column) =>
  column.id === 'visits' ? { ...column, enableSorting: true } : column,
);

export const SORTED_VISITS = [
  { id: '1', name: 'Ana Morales', provider: 'Lone Star Pain', visits: '12' },
  { id: '2', name: 'Sofia Patel', provider: 'Texas Spine', visits: '8' },
];

export const VISITS = [
  {
    id: '1',
    name: 'Ana Morales',
    provider: 'Lone Star Pain Specialists and Rehabilitation Centre',
    visits: '12',
  },
  { id: '2', name: 'Sofia Patel', provider: 'Texas Spine Network', visits: '8' },
  { id: '3', name: 'Jordan Wells', provider: 'Gulf Coast Pain Care', visits: '1,204' },
];
