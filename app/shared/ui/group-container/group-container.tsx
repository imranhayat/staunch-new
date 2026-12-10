import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { Typography } from '@/shared/ui/Typography';

type GroupContainerProps = {
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  icon?: ReactNode;
  title?: string;
};

export function GroupContainer({
  action,
  children,
  className,
  contentClassName,
  icon,
  title,
}: GroupContainerProps) {
  return (
    <section
      className={cn('flex flex-col rounded-xl border border-subtle bg-bg-muted p-1', className)}
    >
      {title || action ? (
        <div className="flex items-center justify-between gap-2 p-1.5">
          {title ? (
            <div className="flex items-center gap-2">
              {icon ? (
                <span className="inline-flex size-icon-md shrink-0 items-center justify-center text-fg-default [&_svg]:size-icon-md">
                  {icon}
                </span>
              ) : null}
              <Typography className="text-fg-default" fontWeight="medium" variant="body3">
                {title}
              </Typography>
            </div>
          ) : null}
          {action}
        </div>
      ) : null}
      <div
        className={cn(
          'overflow-hidden rounded-lg border border-subtle bg-bg-raised',
          contentClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
