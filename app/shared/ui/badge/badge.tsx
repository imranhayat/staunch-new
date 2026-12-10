import type { BadgeProps } from './types';
import { getBadgeClassName, getBadgeContent, getDotClassName, resolveTone } from './utils';

/** Read-only status label. A status carries an icon (12px) and a word; a count or plain tag is text only. */
export function Badge({
  appearance = 'filled',
  children,
  className,
  dot = false,
  leadingDot = false,
  size = 'sm',
  tone,
  variant,
  ...props
}: BadgeProps) {
  if (dot) {
    const dotTone = resolveTone(tone, variant, 'danger');

    return (
      <span
        {...props}
        className={getDotClassName(dotTone, className)}
        data-slot="badge"
        data-tone={dotTone}
      />
    );
  }

  const resolved = resolveTone(tone, variant);
  const toneAttribute = resolved === 'neutral' ? undefined : resolved;

  return (
    <span
      {...props}
      className={getBadgeClassName(resolved, size, className)}
      data-size={size}
      data-slot="badge"
      data-tone={toneAttribute}
      data-variant={appearance === 'outline' ? 'outline' : undefined}
    >
      {leadingDot ? (
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0 rounded-full bg-current"
          data-slot="badge-dot"
        />
      ) : null}
      <span className="min-w-0 max-w-full break-all text-center">{getBadgeContent(children)}</span>
    </span>
  );
}
