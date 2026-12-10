import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

import { headerClass, headerVariantClass } from './constants';
import { PageHeaderEntity } from './page-header-entity';
import type { PageHeaderProps, PageProps, SettingProps, ToolbarProps } from './types';

export function Page({ children, className, ...props }: PageProps) {
  return (
    <div
      {...props}
      className={cn('mx-auto flex w-full max-w-page flex-col gap-6 p-4 lg:p-5', className)}
      data-slot="page"
    >
      {children}
    </div>
  );
}

/**
 * Title left, page actions right. The `page-actions` slot is what lets a primary button show its icon
 * and lifts header buttons on hover (see Button).
 */
export function PageHeader({
  actions,
  avatar,
  back,
  children,
  className,
  meta,
  variant = 'default',
  ...props
}: PageHeaderProps) {
  return (
    <div
      {...props}
      className={cn(headerClass, headerVariantClass[variant], className)}
      data-slot="page-header"
      data-variant={variant === 'default' ? undefined : variant}
    >
      {variant === 'entity' ? (
        <PageHeaderEntity avatar={avatar} back={back} meta={meta}>
          {children}
        </PageHeaderEntity>
      ) : (
        <div className="flex min-w-0 flex-col">{children}</div>
      )}
      {actions ? (
        <div className="flex flex-wrap items-center gap-2" data-slot="page-actions">
          {actions}
        </div>
      ) : null}
    </div>
  );
}

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="m-0 text-heading-lg font-semibold text-fg-default" data-slot="page-title">
      {children}
    </h1>
  );
}

export function PageDescription({ children }: { children: ReactNode }) {
  return (
    <p className="m-0 text-body-base text-fg-secondary" data-slot="page-description">
      {children}
    </p>
  );
}

export function Toolbar({ children, className, ...props }: ToolbarProps) {
  return (
    <div
      {...props}
      className={cn('flex flex-wrap items-center gap-2', className)}
      data-slot="toolbar"
    >
      {children}
    </div>
  );
}

export function ToolbarGrow({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <div className={cn('min-w-0 flex-1', className)} data-slot="toolbar-grow">
      {children}
    </div>
  );
}

export function Setting({
  children,
  className,
  control,
  description,
  title,
  ...props
}: SettingProps) {
  return (
    <div
      {...props}
      className={cn(
        'flex flex-wrap items-start justify-between gap-4 border-b border-subtle py-4 first:pt-0 last:border-b-0 last:pb-0',
        className,
      )}
      data-slot="setting"
    >
      <div className="min-w-48 flex-1 basis-48">
        <div className="text-label-base font-medium" data-slot="setting-title">
          {title}
        </div>
        {description ? (
          <div className="text-body-sm text-fg-secondary" data-slot="setting-desc">
            {description}
          </div>
        ) : null}
        {children}
      </div>
      {control ? <div className="flex shrink-0 items-center">{control}</div> : null}
    </div>
  );
}
