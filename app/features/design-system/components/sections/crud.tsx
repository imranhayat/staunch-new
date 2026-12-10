import { useCallback, useMemo, useRef, useState } from 'react';

import { Button } from '@/shared/ui/button';
import type { CrudBulkAction, CrudPageParams, CrudTab } from '@/shared/ui/crud';
import { CrudScreen } from '@/shared/ui/crud';
import { TrashIcon } from '@/shared/ui/icons';

import {
  COLUMNS,
  FIELDS,
  FILTER_CONFIG,
  matchesQuery,
  type Post,
  SEED,
  sortPosts,
  withStatusFilter,
} from './crud-demo-data';

export function CrudScreenDemo() {
  const [posts, setPosts] = useState<Post[]>(SEED);
  // `fetchPage` runs outside render and reads the rows here, so it keeps one identity.
  const postsRef = useRef<Post[]>(SEED);
  // A new key remounts the screen; only "Restore sample posts" uses it.
  const [resetKey, setResetKey] = useState(0);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [opened, setOpened] = useState<string | null>(null);
  const filters = useMemo(() => ({ featured: featuredOnly }), [featuredOnly]);

  const touch = useCallback((next: Post[]) => {
    postsRef.current = next;
    setPosts(next);
  }, []);

  const tabs = useMemo<CrudTab[]>(
    () => [
      { label: 'All', value: 'all', count: posts.length },
      { label: 'Active', value: 'active', count: withStatusFilter(posts, 'active').length },
      { label: 'Archived', value: 'archived', count: withStatusFilter(posts, 'archived').length },
    ],
    [posts],
  );

  const fetchPage = useCallback(async (params: CrudPageParams) => {
    const items = sortPosts(
      postsRef.current.filter((post) => matchesQuery(post, params)),
      params,
    );
    const start = (params.page - 1) * params.pageSize;
    return { items: items.slice(start, start + params.pageSize), totalCount: items.length };
  }, []);

  const bulkActions = useMemo<CrudBulkAction<Post>[]>(
    () => [
      {
        key: 'archive',
        label: 'Archive selected',
        onClick: async (rows, list) => {
          const ids = new Set(rows.map((row) => row.id));
          touch(
            postsRef.current.map((post) =>
              ids.has(post.id) ? { ...post, status: 'archived' as const } : post,
            ),
          );
          list.refetch();
        },
      },
      {
        key: 'delete',
        label: 'Delete selected',
        icon: <TrashIcon />,
        variant: 'destructive',
        confirm: {
          title: 'Delete the selected posts?',
          description: 'The rows are removed from this demo list.',
          confirmLabel: 'Delete',
          confirmingLabel: 'Deleting…',
        },
        onClick: async (rows, list) => {
          const ids = new Set(rows.map((row) => row.id));
          touch(postsRef.current.filter((post) => !ids.has(post.id)));
          list.refetch();
        },
      },
    ],
    [touch],
  );

  return (
    <div className="flex flex-col gap-3">
      <CrudScreen<Post>
        bulkActions={bulkActions}
        columns={COLUMNS}
        create={{
          title: 'Add post',
          fields: FIELDS,
          initialValues: { status: 'active' },
          onSubmit: async (values) => {
            const post: Post = {
              id: String(Date.now()),
              title: values.title.trim(),
              body: values.body.trim(),
              status: values.status === 'archived' ? 'archived' : 'active',
              category: 'onboarding',
              priority: 'medium',
            };
            touch([post, ...postsRef.current]);
            return post;
          },
        }}
        delete={{
          getTitle: (row) => `Delete “${row.title}”?`,
          getDescription: () => 'The row is removed from this demo list.',
          onDelete: async (row) => {
            touch(postsRef.current.filter((post) => post.id !== row.id));
          },
        }}
        description="Search, tabs with counts, a single and a multi filter, a toolbar toggle, selection with bulk actions, page size, sort, and add, edit, and delete."
        edit={{
          title: 'Edit post',
          fields: FIELDS,
          onSubmit: async (values, row) => {
            const post: Post = {
              ...row,
              title: values.title.trim(),
              body: values.body.trim(),
              status: values.status === 'archived' ? 'archived' : 'active',
            };
            touch(postsRef.current.map((item) => (item.id === row.id ? post : item)));
            return post;
          },
        }}
        empty={{
          title: 'No posts yet',
          description: 'Create one with Add post, or restore the sample posts.',
          standalone: true,
          action: (
            <Button onClick={() => (touch(SEED), setResetKey((value) => value + 1))} type="button">
              Restore sample posts
            </Button>
          ),
        }}
        entityLabel="post"
        fetchPage={fetchPage}
        filterConfig={FILTER_CONFIG}
        filters={filters}
        getRowId={(post) => post.id}
        initialTab="all"
        key={resetKey}
        onRowClick={(post) => setOpened(post.title)}
        pageSize={5}
        pageSizeOptions={[5, 10, 20]}
        search={{ placeholder: 'Search posts…' }}
        selectable
        tabs={tabs}
        title="Posts"
        toolbar={
          <Button
            aria-pressed={featuredOnly}
            onClick={() => setFeaturedOnly((value) => !value)}
            size="sm"
            type="button"
            variant={featuredOnly ? 'default' : 'outline'}
          >
            {featuredOnly ? 'Featured only' : 'All IDs'}
          </Button>
        }
      />
      <p className="m-0 text-body-sm text-fg-secondary" data-slot="crud-demo-opened">
        {opened ? `Opened: ${opened}` : 'Click a row to open it.'}
      </p>
    </div>
  );
}
