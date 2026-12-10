import type { CrudColumn, CrudFieldDef, CrudFilterConfig, CrudPageParams } from '@/shared/ui/crud';
import {
  ActivityIcon,
  CircleCheckIcon,
  FileTextIcon,
  FolderIcon,
  MessageSquareTextIcon,
} from '@/shared/ui/icons';

type Category = 'onboarding' | 'security' | 'email';
type Priority = 'low' | 'medium' | 'high';

export type Post = {
  id: string;
  title: string;
  body: string;
  status: 'active' | 'archived';
  category: Category;
  priority: Priority;
};

const CATEGORY_LABELS: Record<Category, string> = {
  onboarding: 'Onboarding',
  security: 'Security',
  email: 'Email',
};

const PRIORITY_LABELS: Record<Priority, string> = { low: 'Low', medium: 'Medium', high: 'High' };

export const FILTER_CONFIG: CrudFilterConfig[] = [
  {
    key: 'category',
    label: 'Category',
    type: 'single',
    options: Object.entries(CATEGORY_LABELS).map(([value, label]) => ({ value, label })),
  },
  {
    key: 'priority',
    label: 'Priority',
    type: 'multi',
    options: Object.entries(PRIORITY_LABELS).map(([value, label]) => ({ value, label })),
  },
];

export const FIELDS: CrudFieldDef[] = [
  { name: 'title', label: 'Title', required: true, maxLength: 120 },
  { name: 'body', label: 'Body', type: 'textarea', required: true },
  {
    name: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { value: 'active', label: 'Active' },
      { value: 'archived', label: 'Archived' },
    ],
  },
];

export const COLUMNS: CrudColumn<Post>[] = [
  {
    key: 'title',
    header: 'Title',
    icon: FileTextIcon,
    sortable: true,
    pairWith: 'status',
    className: 'max-w-[14rem] truncate font-medium',
  },
  {
    key: 'body',
    header: 'Body',
    icon: MessageSquareTextIcon,
    render: (row) => (
      <span className="line-clamp-2 max-w-md break-words whitespace-normal text-fg-secondary">
        {row.body}
      </span>
    ),
  },
  {
    key: 'category',
    header: 'Category',
    icon: FolderIcon,
    sortable: true,
    render: (row) => CATEGORY_LABELS[row.category],
  },
  {
    key: 'priority',
    header: 'Priority',
    icon: ActivityIcon,
    render: (row) => PRIORITY_LABELS[row.priority],
  },
  {
    key: 'status',
    header: 'Status',
    icon: CircleCheckIcon,
    mobileLabel: 'Status',
    sortable: true,
    render: (row) => (row.status === 'archived' ? 'Archived' : 'Active'),
  },
];

export const SEED: Post[] = [
  {
    id: '1',
    title: 'Account onboarding',
    body: 'Collect account details before the first sign-in.',
    status: 'active',
    category: 'onboarding',
    priority: 'high',
  },
  {
    id: '2',
    title: 'Login review',
    body: 'Confirm sign-in settings before the account goes live.',
    status: 'active',
    category: 'security',
    priority: 'medium',
  },
  {
    id: '3',
    title: 'Password reset',
    body: 'Send a new reset link when the first one expires.',
    status: 'archived',
    category: 'security',
    priority: 'low',
  },
  {
    id: '4',
    title: 'Invite staff',
    body: 'Send setup links to new team members.',
    status: 'active',
    category: 'onboarding',
    priority: 'medium',
  },
  {
    id: '5',
    title: 'Email logs',
    body: 'Search outbound mail by status and date.',
    status: 'active',
    category: 'email',
    priority: 'low',
  },
  {
    id: '6',
    title: 'Old checklist',
    body: 'Retired steps from the first onboarding draft.',
    status: 'archived',
    category: 'onboarding',
    priority: 'low',
  },
];

export function sortPosts(items: Post[], params: CrudPageParams) {
  if (!params.sort) return items;
  const direction = params.sort.order === 'asc' ? 1 : -1;
  return [...items].sort((left, right) => {
    const leftValue = String(left[params.sort!.field as keyof Post] ?? '');
    const rightValue = String(right[params.sort!.field as keyof Post] ?? '');
    return leftValue.localeCompare(rightValue) * direction;
  });
}

export function matchesQuery(post: Post, params: CrudPageParams) {
  const { category, priority, featured } = params.filters;
  const query = params.search.trim().toLowerCase();

  if (params.tab && params.tab !== 'all' && post.status !== params.tab) return false;
  if (featured === true && Number(post.id) % 2 !== 0) return false;
  if (typeof category === 'string' && post.category !== category) return false;
  if (Array.isArray(priority) && !priority.includes(post.priority)) return false;
  if (!query) return true;
  return `${post.title} ${post.body}`.toLowerCase().includes(query);
}

export function withStatusFilter(posts: Post[], status: Post['status'] | 'all') {
  return status === 'all' ? posts : posts.filter((post) => post.status === status);
}
