import { parseAsString, useQueryState } from 'nuqs';
import * as React from 'react';

import { cn } from '@/shared/lib/utils';
import { SEARCH_PARAM } from '@/shared/ui/search';
import { Toaster } from '@/shared/ui/toast';

import { CrudPagination } from './crud-pagination';
import { useCrudRowActions } from './crud-row-actions-config';
import { CrudScreenDialogs } from './crud-screen-dialogs';
import { CrudScreenHeader } from './crud-screen-header';
import type { CrudScreenProps } from './crud-screen-props';
import { CrudSelectionBar } from './crud-selection-bar';
import { CrudEmptyState, CrudErrorState, CrudNoResults } from './crud-status';
import { CrudTable } from './crud-table';
import { CrudToolbar } from './crud-toolbar';
import { useCrudFilters } from './use-crud-filters';
import { useCrudList } from './use-crud-list';
import { useCrudSelection } from './use-crud-selection';

export type { CrudScreenProps } from './crud-screen-props';

export function CrudScreen<T extends object>({
  columns,
  fetchPage,
  getRowId,
  title,
  description,
  search = {},
  paramPrefix,
  pageSize = 10,
  pageSizeOptions = [5, 10, 20, 50],
  pagination = true,
  toolbar,
  filters,
  filterConfig,
  tabs,
  initialTab,
  activeTab: activeTabProp,
  onTabChange: onTabChangeProp,
  create,
  edit,
  delete: deleteConfig,
  empty,
  actions: extraActions,
  selectable = false,
  bulkActions,
  onSelectionChange,
  onRowClick,
  getRowLabel,
  className,
  withToaster = false,
  entityLabel = 'item',
  getScrollContainer,
  stickyFirstColumn = true,
}: CrudScreenProps<T>) {
  const [createOpen, setCreateOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<T | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<T | null>(null);
  const [deleting, setDeleting] = React.useState(false);

  const showSearch = search !== false;
  const searchConfig = typeof search === 'object' ? search : undefined;
  const searchParam = searchConfig?.param ?? SEARCH_PARAM;
  const [, setUrlSearch] = useQueryState(
    searchParam,
    parseAsString.withDefault('').withOptions({ history: 'replace' }),
  );

  const filterState = useCrudFilters({ config: filterConfig, paramPrefix });
  const listFilters = React.useMemo(
    () => (filterConfig?.length ? { ...filters, ...filterState.values } : filters),
    [filterConfig?.length, filters, filterState.values],
  );

  const list = useCrudList<T>({
    fetchPage,
    filters: listFilters,
    getItemId: getRowId,
    pageSize,
    pageSizeOptions,
    searchEnabled: showSearch,
    searchParam,
    paramPrefix,
    initialTab: initialTab ?? tabs?.[0]?.value ?? null,
    tabValues: tabs?.map((tab) => tab.value),
    activeTab: activeTabProp,
    onTabChange: onTabChangeProp,
    getScrollContainer,
  });

  const selection = useCrudSelection<T>({
    enabled: selectable,
    getRowId,
    items: list.items,
    onSelectionChange,
    queryKey: [
      list.page,
      list.pageSize,
      list.search,
      list.sort ? `${list.sort.field}:${list.sort.order}` : '',
      list.activeTab ?? '',
      JSON.stringify(filterState.values),
    ].join('|'),
  });

  const actions = useCrudRowActions<T>({
    edit,
    deleteConfig,
    extraActions,
    onEdit: setEditing,
    onDelete: setDeleteTarget,
  });

  const filtersActive = filterState.activeCount > 0;
  const queryActive = Boolean(list.search) || filtersActive;
  const loaded = !list.loading && !list.isFetching && !list.error;
  const firstTab = initialTab ?? tabs?.[0]?.value ?? null;
  const showFirstRun =
    Boolean(empty?.standalone) &&
    loaded &&
    list.totalCount === 0 &&
    !queryActive &&
    list.activeTab === firstTab;

  const emptyTitle = list.search
    ? `No ${entityLabel}s match your search`
    : filtersActive
      ? `No ${entityLabel}s match your filters`
      : (empty?.title ?? `No ${entityLabel}s`);
  const emptySubheading = list.search
    ? 'Try a different search.'
    : filtersActive
      ? 'Try different filters.'
      : (empty?.description ?? `No ${entityLabel}s found.`);

  const addLabel = create ? (create.addLabel ?? `Add ${entityLabel}`) : 'Add';
  const openCreate = create ? () => setCreateOpen(true) : undefined;
  const addInHeader = Boolean(title && openCreate);

  function clearQuery() {
    void setUrlSearch(null);
    filterState.reset();
  }

  return (
    <div
      className={cn('mx-auto flex w-full flex-col gap-3', className)}
      data-slot="crud-page"
      data-stagger=""
    >
      {withToaster ? <Toaster /> : null}

      {title ? (
        <CrudScreenHeader
          addLabel={addLabel}
          description={description}
          onAdd={addInHeader ? openCreate : undefined}
          showTotal={!list.error}
          title={title}
          total={list.totalCount}
        />
      ) : null}

      {showFirstRun ? (
        <>
          {tabs?.length ? (
            <CrudToolbar
              activeTab={list.activeTab}
              onTabChange={list.setActiveTab}
              showSearch={false}
              tabs={tabs}
            />
          ) : null}
          <div className="py-16" data-slot="crud-first-run">
            <CrudEmptyState
              action={empty?.action}
              subheading={emptySubheading}
              title={emptyTitle}
            />
          </div>
        </>
      ) : (
        <>
          <CrudToolbar
            activeTab={list.activeTab}
            addLabel={addLabel}
            filterConfig={filterConfig}
            filterValues={filterState.values}
            onAdd={addInHeader ? undefined : openCreate}
            onFilterChange={filterState.setFilter}
            onFiltersReset={filterState.reset}
            onTabChange={list.setActiveTab}
            searchDebounceMs={searchConfig?.debounceMs}
            searchParam={searchParam}
            searchPlaceholder={searchConfig?.placeholder}
            showSearch={showSearch}
            tabs={tabs}
            toolbar={toolbar}
          />

          {selectable ? (
            <CrudSelectionBar
              actions={bulkActions}
              list={list.mutators}
              onClear={selection.clear}
              rows={selection.selectedRows}
            />
          ) : null}

          <div
            className="flex w-full flex-col overflow-clip rounded-table border border-subtle bg-bg-surface"
            data-slot="crud-screen"
          >
            {list.error ? (
              <CrudErrorState
                message={list.error.message || 'Something went wrong. Please try again.'}
                onRetry={list.mutators.refetch}
                title={`Unable to load ${entityLabel}s`}
              />
            ) : (
              <CrudTable
                actions={actions.length ? actions : undefined}
                columns={columns}
                data={list.items}
                emptyMessage={
                  queryActive ? (
                    <CrudNoResults
                      clearLabel={filtersActive ? 'Clear filters' : 'Reset search'}
                      onClear={clearQuery}
                      subheading={emptySubheading}
                      title={emptyTitle}
                    />
                  ) : (
                    <CrudEmptyState
                      action={empty?.action}
                      subheading={emptySubheading}
                      title={emptyTitle}
                    />
                  )
                }
                getRowId={getRowId}
                getRowLabel={getRowLabel}
                isLoading={list.isFetching}
                listMutators={list.mutators}
                onRowClick={onRowClick}
                onSortChange={list.setSort}
                selection={
                  selectable
                    ? {
                        onRowSelectionChange: selection.setSelection,
                        rowSelection: selection.selection,
                        selectAllLabel: 'Select all rows on this page',
                      }
                    : undefined
                }
                sortState={list.sort}
                stickyFirstColumn={stickyFirstColumn}
              />
            )}
          </div>

          {pagination && !list.error && (list.loading || list.totalCount > 0) ? (
            <CrudPagination
              itemLabel={`${entityLabel}s`}
              onPageChange={list.setPage}
              onPageSizeChange={list.setPageSize}
              page={list.page}
              pageCount={list.pageCount}
              pageSize={list.pageSize}
              pageSizeOptions={pageSizeOptions}
              total={list.totalCount}
            />
          ) : null}
        </>
      )}

      <CrudScreenDialogs
        activeTab={list.activeTab}
        create={create}
        createOpen={createOpen}
        deleteConfig={deleteConfig}
        deleteTarget={deleteTarget}
        deleting={deleting}
        edit={edit}
        editing={editing}
        entityLabel={entityLabel}
        list={list.mutators}
        setCreateOpen={setCreateOpen}
        setDeleteTarget={setDeleteTarget}
        setDeleting={setDeleting}
        setEditing={setEditing}
        setTab={list.setActiveTab}
      />
    </div>
  );
}
