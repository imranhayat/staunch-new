import { cva, type VariantProps } from 'class-variance-authority';
import { Toggle as TogglePrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';

import { cn } from '@/shared/lib/utils';

const toggleVariants = cva(
  [
    'group/toggle inline-flex cursor-pointer items-center justify-center gap-1 rounded-md font-body text-label-base font-medium whitespace-nowrap text-fg-secondary outline-none',
    '[background-image:linear-gradient(var(--_ov),var(--_ov))] [background-origin:border-box]',
    String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard),color_var(--duration-fast)_var(--ease-standard),background-color_var(--duration-fast)_var(--ease-standard),border-color_var(--duration-fast)_var(--ease-standard),box-shadow_var(--duration-fast)_var(--ease-standard)]`,
    'hover:[--_ov:var(--state-hover)] hover:text-fg-default active:[--_ov:var(--state-pressed)]',
    'focus-visible:border-focus focus-visible:shadow-focus',
    'disabled:cursor-not-allowed disabled:bg-bg-muted disabled:text-fg-muted disabled:[--_ov:transparent]',
    'aria-invalid:border-danger',
    'aria-pressed:bg-bg-primary-subtle aria-pressed:text-fg-primary data-[state=on]:bg-bg-primary-subtle data-[state=on]:text-fg-primary',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-icon-sm",
  ].join(' '),
  {
    variants: {
      variant: {
        default: 'border border-transparent bg-transparent',
        outline:
          'border border-default bg-bg-raised aria-pressed:border-(--bg-primary) data-[state=on]:border-(--bg-primary)',
      },
      size: {
        default: 'h-control-sm min-w-control-sm px-3',
        sm: 'h-[calc(var(--size-control-sm)-var(--space-4))] min-w-[calc(var(--size-control-sm)-var(--space-4))] px-3 text-label-sm',
        lg: 'h-control-md min-w-control-md px-4',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

function Toggle({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ComponentProps<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      className={cn(toggleVariants({ variant, size, className }))}
      data-size={size}
      data-slot="toggle"
      data-variant={variant}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
