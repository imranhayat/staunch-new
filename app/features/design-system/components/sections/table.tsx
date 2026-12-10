import type { RowSelectionState } from '@tanstack/react-table';
import type { LegacyColumnDef as ColumnDef } from '@tanstack/react-table/legacy';
import { useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Avatar } from '@/shared/ui/avatar';
import { Button } from '@/shared/ui/button';
import { FilterIcon, UserIcon } from '@/shared/ui/icons';
import { Search } from '@/shared/ui/search';
import {
  Table,
  TableCellPrimary,
  TableCellStack,
  TableFilters,
  TableFooter,
  TableSelectionToolbar,
  TableToolbar,
} from '@/shared/ui/table';

import { TableFrozenCases } from './table-frozen';
import {
  ACTIONS,
  ALL_SELECTED,
  Card,
  COLUMNS,
  EMAIL,
  JOINED,
  MANY,
  NAME,
  noSort,
  PATIENTS,
  PEOPLE,
  selectedRows,
  SORTABLE_PATIENTS,
  SORTED_VISITS,
  Specimen,
  TWO_SELECTED,
  VISITS,
} from './table-specimens';

export function TableSection() {
  const [selection, setSelection] = useState<RowSelectionState>({ '1': true });

  return (
    <ComponentSection
      description="Data table in a white card: tinted header with a required icon per column, hover and selected row wash, sort chevron on header hover, 48px rows. Selection and filter toolbars, and the pagination footer, are separate parts."
      id="table"
      title="Table"
    >
      <Example title="Header, sorting and rows">
        <DsCase id="Table-default">
          <Specimen />
        </DsCase>
        <DsCase id="Table-sorted-asc">
          <Specimen order="asc" />
        </DsCase>
        <DsCase id="Table-sorted-desc">
          <Specimen order="desc" />
        </DsCase>
        <DsCase id="Table-identity">
          <Specimen
            columns={[
              {
                ...noSort,
                accessorKey: 'name',
                cell: ({ row }) => (
                  <TableCellStack
                    leading={
                      <Avatar size="sm" tone="brand">
                        {row.original.initials}
                      </Avatar>
                    }
                    primary={row.original.name}
                    secondary={row.original.email}
                  />
                ),
                header: 'Member',
                id: 'member',
                meta: { icon: UserIcon },
              },
              JOINED,
              ACTIONS,
            ]}
          />
        </DsCase>
        <DsCase id="Table-compact">
          <Specimen density="compact" />
        </DsCase>
      </Example>

      <Example title="Numbers and truncation">
        <DsCase id="Table-num-truncate">
          <div style={{ width: 960 }}>
            <Table
              showVerticalLines={false}
              ariaLabel="Patients"
              columns={PATIENTS as ColumnDef<(typeof VISITS)[number], unknown>[]}
              data={VISITS}
              getRowId={(row) => row.id}
              pagination={false}
              rowInteractive
            />
          </div>
        </DsCase>
        <DsCase id="Table-num-sorted">
          <div style={{ width: 960 }}>
            <Table
              showVerticalLines={false}
              ariaLabel="Patients"
              columns={SORTABLE_PATIENTS}
              data={SORTED_VISITS}
              getRowId={(row) => row.id}
              onSortingChange={() => undefined}
              pagination={false}
              rowInteractive
              sorting={[{ desc: false, id: 'visits' }]}
            />
          </div>
        </DsCase>
      </Example>

      <Example
        description="Header cell states pinned for review: default, sorted, hover, pressed and focus on the sort button."
        title="Header states"
      >
        {(['default', 'hover', 'pressed', 'focus'] as const).map((force) => (
          <DsCase id={`Table-header-${force}`} key={force}>
            <Specimen
              columns={[
                {
                  ...NAME,
                  enableSorting: true,
                  meta: { ...NAME.meta, force: force === 'default' ? undefined : force },
                },
                EMAIL,
                JOINED,
              ]}
              data={PEOPLE.slice(0, 1)}
            />
          </DsCase>
        ))}
      </Example>

      <Example
        description="Row states pinned for review: hover wash, pressed overlay, focus edge, selected and selected + hover."
        title="Forced row states"
      >
        {(['hover', 'pressed', 'focus', 'selected', 'selected-hover'] as const).map((state) => (
          <DsCase id={`Table-row-${state}`} key={state}>
            <Specimen
              columns={[
                {
                  ...NAME,
                  cell: ({ row }) => <TableCellPrimary>{row.original.name}</TableCellPrimary>,
                  enableSorting: false,
                },
                EMAIL,
                JOINED,
              ]}
              data={PEOPLE.slice(0, 2)}
              onRow={(record) =>
                record.id === '1'
                  ? {
                      ...(state.startsWith('selected') ? { 'aria-selected': true } : {}),
                      'data-force': state.replace('selected-', '').replace('selected', ''),
                    }
                  : {}
              }
            />
          </DsCase>
        ))}
      </Example>

      <Example title="Row states">
        <DsCase id="Table-row-states">
          <Specimen
            columns={[
              {
                ...NAME,
                cell: ({ row }) => <TableCellPrimary>{row.original.name}</TableCellPrimary>,
                enableSorting: false,
              },
              EMAIL,
              JOINED,
              { ...ACTIONS, cell: () => null },
            ]}
          />
        </DsCase>
        <DsCase id="Table-row-selected-plain">
          <Specimen
            columns={[
              {
                ...NAME,
                cell: ({ row }) => <TableCellPrimary>{row.original.name}</TableCellPrimary>,
                enableSorting: false,
              },
              EMAIL,
              JOINED,
              { ...ACTIONS, cell: () => null },
            ]}
            onRow={(record) => (record.id === '1' ? { 'aria-selected': true } : {})}
          />
        </DsCase>
        <DsCase id="Table-static-rows">
          <Specimen
            columns={[{ ...NAME, enableSorting: false }, EMAIL, JOINED, ACTIONS]}
            data={PEOPLE.slice(0, 2)}
            interactive={false}
          />
        </DsCase>
      </Example>

      <Example title="Selection">
        <DsCase id="Table-selected-row">
          <Specimen onRow={selectedRows} order="asc" selection={ALL_SELECTED} />
        </DsCase>
        <DsCase id="Table-checked-row">
          <Specimen
            data={PEOPLE.slice(0, 2)}
            interactive={false}
            order="asc"
            selection={TWO_SELECTED}
          />
        </DsCase>
        <DsCase id="Table-selection-toolbar">
          <div style={{ width: 960 }}>
            <TableSelectionToolbar count={3}>
              <Button size="sm" variant="secondary">
                Assign provider
              </Button>
              <Button size="sm" variant="secondary">
                Export
              </Button>
            </TableSelectionToolbar>
            <Specimen onRow={selectedRows} order="asc" selection={ALL_SELECTED} />
          </div>
        </DsCase>
      </Example>

      <Example title="Live selection">
        <Specimen selection={{ onRowSelectionChange: setSelection, rowSelection: selection }} />
      </Example>

      <Example title="Scroll, toolbar and footer">
        <DsCase id="Table-sticky">
          <Specimen data={MANY} scroll={{ y: 360 }} />
        </DsCase>
        <DsCase id="Table-toolbar">
          <div style={{ width: 960 }}>
            <Card>
              <TableToolbar>
                <TableFilters>
                  <Button leftIcon={<FilterIcon />} size="sm" variant="tonal">
                    Filters
                  </Button>
                  <Button size="sm" variant="secondary">
                    All roles
                  </Button>
                </TableFilters>
              </TableToolbar>
              <Table
                showVerticalLines={false}
                ariaLabel="Team members"
                card={false}
                columns={COLUMNS}
                data={PEOPLE}
                getRowId={(row) => row.id}
                onSortingChange={() => undefined}
                pagination={false}
                rowInteractive
                sorting={[]}
              />
            </Card>
          </div>
        </DsCase>
        <DsCase id="Table-footer">
          <div style={{ width: 960 }}>
            <Card>
              <Table
                showVerticalLines={false}
                ariaLabel="Team members"
                card={false}
                columns={COLUMNS}
                data={PEOPLE}
                getRowId={(row) => row.id}
                onSortingChange={() => undefined}
                pagination={false}
                rowInteractive
                sorting={[]}
              />
              <TableFooter>
                <span className="text-fg-tertiary">Showing 1 to 3 of 36 members</span>
              </TableFooter>
            </Card>
          </div>
        </DsCase>
      </Example>

      <Example
        description="Toolbar with search and filters, the table, and the pagination footer in one white card."
        title="Table screen"
      >
        <DsCase id="TableScreen-default">
          <div style={{ width: 960 }}>
            <Card>
              <TableToolbar>
                <div className="w-60">
                  <Search aria-label="Search members" placeholder="Search members" size="sm" />
                </div>
                <TableFilters>
                  <Button size="sm" variant="secondary">
                    All roles
                  </Button>
                  <Button leftIcon={<FilterIcon />} size="sm" variant="tonal">
                    Active
                  </Button>
                  <Button size="sm" variant="secondary">
                    Pending
                  </Button>
                </TableFilters>
              </TableToolbar>
              <Table
                showVerticalLines={false}
                ariaLabel="Team members"
                card={false}
                columns={COLUMNS}
                data={PEOPLE}
                getRowId={(row) => row.id}
                onSortingChange={() => undefined}
                pagination={{ label: 'Table pagination', pageSize: 2 }}
                rowInteractive
                sorting={[]}
              />
            </Card>
          </div>
        </DsCase>
        <DsCase id="TableScreen-empty">
          <div style={{ width: 960 }}>
            <Card>
              <TableToolbar>
                <div className="w-60">
                  <Search aria-label="Search members" placeholder="Search members" size="sm" />
                </div>
              </TableToolbar>
              <Table
                showVerticalLines={false}
                ariaLabel="Team members"
                card={false}
                columns={COLUMNS}
                data={[]}
                pagination={false}
              />
            </Card>
          </div>
        </DsCase>
        <DsCase id="TableScreen-loading">
          <div style={{ width: 960 }}>
            <Table
              showVerticalLines={false}
              ariaLabel="Team members"
              columns={COLUMNS}
              data={PEOPLE}
              loading
              pagination={false}
            />
          </div>
        </DsCase>
      </Example>

      <TableFrozenCases />

      <Example title="Pagination, loading and empty">
        <Table
          showVerticalLines={false}
          columns={COLUMNS}
          data={PEOPLE}
          getRowId={(row) => row.id}
          pagination={{ label: 'Table pagination', pageSize: 2 }}
        />
        <Table
          showVerticalLines={false}
          columns={COLUMNS}
          data={PEOPLE}
          loading
          pagination={false}
        />
        <Table showVerticalLines={false} columns={COLUMNS} data={[]} pagination={false} />
      </Example>
    </ComponentSection>
  );
}
