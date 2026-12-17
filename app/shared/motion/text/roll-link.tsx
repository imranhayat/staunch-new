import { type AnchorHTMLAttributes, type MouseEvent, useState } from 'react';
import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';

import { RollLetters } from './roll-letters';

export type RollLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
  href: string;
  /** Link text, rolled letter by letter on hover and keyboard focus. */
  label: string;
  /** Classes added to the label while the link is hovered or focused. */
  hoverClassName?: string;
  /** Classes for the label (type and colour). The anchor's own `className` is for layout. */
  labelClassName?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

/**
 * Plain anchor wrapping RollLetters, for nav links (catalog name: roll-letters, RollLink export).
 * The roll follows hover and keyboard focus-visible.
 */
export function RollLink({
  className,
  hoverClassName,
  href,
  label,
  labelClassName,
  onBlur,
  onClick,
  onFocus,
  onPointerEnter,
  onPointerLeave,
  ...props
}: RollLinkProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <Link
      {...props}
      to={href}
      className={cn(
        'inline-flex cursor-pointer no-underline outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-current',
        className,
      )}
      onBlur={(event) => {
        onBlur?.(event);
        setFocused(false);
      }}
      onClick={onClick}
      onFocus={(event) => {
        onFocus?.(event);
        setFocused(event.currentTarget.matches(':focus-visible'));
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        setHovered(true);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        setHovered(false);
      }}
    >
      <RollLetters
        className={labelClassName}
        hoverClassName={hoverClassName}
        hovered={hovered || focused}
        label={label}
      />
    </Link>
  );
}
