import { cn } from '@/shared/lib/utils';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { PlusIcon } from '@/shared/ui/icons';
import { PageDescription, PageHeader } from '@/shared/ui/page-layout';

export type CrudScreenHeaderProps = {
  title: string;
  description?: string;
  addLabel?: string;
  /** Shows the Add button in the header. */
  onAdd?: () => void;
  /** Hides the total while the list failed to load. */
  showTotal: boolean;
  total: number;
};

export function CrudScreenHeader({
  title,
  description,
  addLabel,
  onAdd,
  showTotal,
  total,
}: CrudScreenHeaderProps) {
  return (
    <PageHeader
      actions={
        onAdd ? (
          <Button leftIcon={<PlusIcon />} onClick={onAdd} size="md" type="button">
            {addLabel}
          </Button>
        ) : undefined
      }
      className="mb-1"
      data-slot="crud-header"
    >
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="m-0 text-heading-lg font-semibold text-fg-default" data-slot="page-title">
          {title}
        </h2>
        {showTotal ? (
          <Badge
            aria-hidden={total <= 0 || undefined}
            className={cn(total <= 0 && 'invisible')}
            tone="neutral"
          >
            {total > 0 ? total : 0}
          </Badge>
        ) : null}
      </div>
      {description ? <PageDescription>{description}</PageDescription> : null}
    </PageHeader>
  );
}
