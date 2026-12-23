import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';
import { Button, type ButtonProps } from '@/shared/ui/button';

export type CtaButtonProps = Omit<
  ButtonProps,
  'asChild' | 'children' | 'iconChip' | 'leftIcon' | 'rightIcon'
> & {
  /** On phones the button drops to the small 40px size; from 768px up it keeps `size`. */
  compact?: boolean;
  /** The label. It rolls up on hover or focus (the site Button does this itself). */
  children: string;
  /** When set, renders an anchor (through the Button's `asChild`) instead of a `<button>`. */
  href?: string;
  rel?: string;
  target?: string;
};

const COMPACT_CLASS = 'max-md:[--_h:var(--size-control-md)] max-md:text-body-base';

/**
 * Site CTA (catalog name: cta-button): the site Button as a link or a button. On hover or keyboard focus the
 * label rolls up one line over 0.4s and the fill gets a light gradient; it never changes size. The roll, colours,
 * sizes and focus fills all come from the base Button's site variants.
 */
export function CtaButton({
  children,
  className,
  compact = false,
  href,
  rel,
  size = 'lg',
  target,
  variant = 'site-primary',
  ...props
}: CtaButtonProps) {
  if (href) {
    return (
      <Button
        {...props}
        asChild
        className={cn(compact && COMPACT_CLASS, className)}
        size={size}
        variant={variant}
      >
        <Link to={href} rel={rel} target={target}>
          {children}
        </Link>
      </Button>
    );
  }

  return (
    <Button
      {...props}
      className={cn(compact && COMPACT_CLASS, className)}
      size={size}
      variant={variant}
    >
      {children}
    </Button>
  );
}
