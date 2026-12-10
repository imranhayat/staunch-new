import { cn } from '@/shared/lib/utils';

import { dotClass, labelClass, listClass } from './constants';
import type { TagListProps, TagProps } from './types';
import { getTagClassName, resolveTone } from './utils';

export function Tag({
  children,
  className,
  kind = 'status',
  showDot = true,
  size = 'sm',
  tone,
  variant = 'default',
  ...props
}: TagProps) {
  const resolved = resolveTone(tone, variant);
  const descriptor = kind === 'descriptor';

  return (
    <span
      className={getTagClassName({ className, kind, size, tone: resolved })}
      data-kind={kind}
      data-size={size}
      data-slot="tag"
      data-tone={!descriptor && resolved !== 'neutral' ? resolved : undefined}
      data-variant={variant}
      {...props}
    >
      {showDot && !descriptor ? (
        <span aria-hidden className={dotClass} data-slot="tag-dot" />
      ) : null}
      <span className={labelClass} data-slot="tag-label">
        {children}
      </span>
    </span>
  );
}

/** A wrapping row of descriptor tags. */
export function TagList({ className, ...props }: TagListProps) {
  return <div {...props} className={cn(listClass, className)} data-slot="tag-list" />;
}
