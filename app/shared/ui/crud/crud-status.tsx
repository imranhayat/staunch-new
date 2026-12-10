import type { ReactNode } from 'react';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { CircleAlertIcon, InboxIcon, SearchIcon } from '@/shared/ui/icons';

type CrudEmptyStateProps = {
  action?: ReactNode;
  searching?: boolean;
  subheading: string;
  title: string;
};

export function CrudEmptyState({
  action,
  searching = false,
  subheading,
  title,
}: CrudEmptyStateProps) {
  const Icon = searching ? SearchIcon : InboxIcon;

  return (
    <EmptyState className="py-4" icon={<Icon />} size="md" subheading={subheading} title={title}>
      {action}
    </EmptyState>
  );
}

type CrudNoResultsProps = {
  clearLabel: string;
  onClear: () => void;
  subheading: string;
  title: string;
};

/** A search or filter matched nothing: the card keeps its header row and shows this under it. */
export function CrudNoResults({ clearLabel, onClear, subheading, title }: CrudNoResultsProps) {
  return (
    <div className="py-10" data-slot="crud-no-results">
      <EmptyState icon={<SearchIcon />} size="md" subheading={subheading} title={title}>
        <Button onClick={onClear} size="md" type="button" variant="secondary">
          {clearLabel}
        </Button>
      </EmptyState>
    </div>
  );
}

type CrudErrorStateProps = {
  message: string;
  onRetry: () => void;
  title: string;
};

export function CrudErrorState({ message, onRetry, title }: CrudErrorStateProps) {
  return (
    <div className="px-6 py-10" role="status">
      <EmptyState icon={<CircleAlertIcon />} size="md" subheading={message} title={title}>
        <Button onClick={onRetry} size="md" type="button">
          Try again
        </Button>
      </EmptyState>
    </div>
  );
}
