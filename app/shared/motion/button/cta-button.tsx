import type { CSSProperties } from 'react';

import { cn } from '@/shared/lib/utils';
import { Button, type ButtonProps } from '@/shared/ui/button';

export type CtaButtonProps = Omit<
  ButtonProps,
  'asChild' | 'children' | 'iconChip' | 'leftIcon' | 'rightIcon'
> & {
  /** The label. Its letters roll up one after another on hover or focus. */
  children: string;
  /** When set, renders an anchor (through the Button's `asChild`) instead of a `<button>`. */
  href?: string;
  rel?: string;
  target?: string;
};

function CtaLabel({ label }: { label: string }) {
  return (
    <>
      <span className="sr-only">{label}</span>
      <span aria-hidden className="fx-rollbox">
        {[...label].map((char, index) => (
          <span key={index} style={{ '--i': index } as CSSProperties}>
            {char}
          </span>
        ))}
      </span>
    </>
  );
}

/**
 * Site CTA (catalog name: cta-button). On hover or keyboard focus a light runs around the border, the label's
 * letters roll up and the button lifts 1px; it never changes size. Pressed, it darkens and its shadow
 * closes into an inner shadow. Built on the site Button, so variants, sizes and focus rings are inherited.
 */
export function CtaButton({
  children,
  className,
  href,
  rel,
  size = 'lg',
  target,
  variant = 'site-primary',
  ...props
}: CtaButtonProps) {
  const classes = cn('fx-cta', className);
  const label = <CtaLabel label={children} />;

  if (href) {
    return (
      <Button {...props} asChild className={classes} size={size} variant={variant}>
        <a href={href} rel={rel} target={target}>
          {label}
        </a>
      </Button>
    );
  }

  return (
    <Button {...props} className={classes} size={size} variant={variant}>
      {label}
    </Button>
  );
}
