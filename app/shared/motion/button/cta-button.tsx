import { ArrowUpRightIcon } from '@phosphor-icons/react/ArrowUpRight';
import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';
import { Button, type ButtonProps } from '@/shared/ui/button';

export type CtaButtonProps = Omit<
  ButtonProps,
  'asChild' | 'children' | 'iconChip' | 'leftIcon' | 'rightIcon'
> & {
  /** A trailing arrow that lifts toward the corner on hover. */
  arrow?: boolean;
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

const ARROW = (
  <ArrowUpRightIcon
    aria-hidden
    className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
  />
);

/**
 * Site CTA (catalog name: cta-button): the site Button as a link or a button. On hover or keyboard focus the
 * label rolls up one line over 0.4s and the fill gets a light gradient; it never changes size. The roll, colours,
 * sizes and focus fills all come from the base Button's site variants.
 */
export function CtaButton({
  arrow = false,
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
        rightIcon={arrow ? ARROW : undefined}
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
      rightIcon={arrow ? ARROW : undefined}
      size={size}
      variant={variant}
    >
      {children}
    </Button>
  );
}
