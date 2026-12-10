import { use } from 'react';

import { cn } from '@/shared/lib/utils';

import {
  actionsClass,
  dotClass,
  dotUnreadClass,
  endClass,
  messageClass,
  messageTextClass,
  nameClass,
  subjectClass,
  timeClass,
  whoClass,
} from './constants';
import { ListRowContext } from './list-row-context';
import type {
  ListRowDotProps,
  ListRowEndProps,
  ListRowMessageProps,
  ListRowNameProps,
  ListRowWhoProps,
} from './types';

/** Feed rows: a dot that fills while the row is unread. Named for assistive tech only when unread. */
export function ListRowDot({
  className,
  label = 'Unread',
  tone = 'primary',
  ...props
}: ListRowDotProps) {
  const { unread } = use(ListRowContext);

  return (
    <span
      {...props}
      aria-hidden={unread ? undefined : true}
      aria-label={unread ? label : undefined}
      className={cn(dotClass, dotUnreadClass[tone], className)}
      data-slot="list-row-dot"
      data-tone={tone}
      role={unread ? 'img' : undefined}
    />
  );
}

export function ListRowWho({ className, ...props }: ListRowWhoProps) {
  return <span {...props} className={cn(whoClass, className)} data-slot="list-row-who" />;
}

export function ListRowName({ className, ...props }: ListRowNameProps) {
  return <span {...props} className={cn(nameClass, className)} data-slot="list-row-name" />;
}

export function ListRowMessage({ children, className, subject, ...props }: ListRowMessageProps) {
  return (
    <span {...props} className={cn(messageClass, className)} data-slot="list-row-message">
      {subject ? (
        <b className={subjectClass} data-slot="list-row-subject">
          {subject}
        </b>
      ) : null}
      <span className={messageTextClass}>{children}</span>
    </span>
  );
}

/** Time on the right. `actions` take its place while the row is hovered or holds focus. */
export function ListRowEnd({ actions, children, className, ...props }: ListRowEndProps) {
  return (
    <span {...props} className={cn(endClass, className)} data-slot="list-row-end">
      <span className={timeClass} data-slot="list-row-time">
        {children}
      </span>
      {actions ? (
        <span className={actionsClass} data-slot="list-row-actions">
          {actions}
        </span>
      ) : null}
    </span>
  );
}
