import { motion, type Variants } from 'motion/react';
import { type FocusEvent, type PointerEvent, type ReactNode, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { Button, type ButtonProps } from '@/shared/ui/button';
import { useReducedMotion } from '@/shared/ui/motion';

export type RollButtonProps = Omit<
  ButtonProps,
  'asChild' | 'children' | 'iconChip' | 'leftIcon' | 'rightIcon'
> & {
  /** The label. Two copies are stacked and rolled; the second is hidden from assistive tech. */
  children: string;
  /** Icon at the end of the label. It leaves through the top right while a copy enters from the bottom left. */
  icon?: ReactNode;
  /** When set, renders an anchor (through the Button's `asChild`) instead of a `<button>`. */
  href?: string;
  /** Pill corners (default). Turn off to keep the site variant's own radius. */
  pill?: boolean;
  rel?: string;
  target?: string;
};

const ROLL_TRANSITION = { duration: 0.5, ease: 'easeOut' } as const;

const LABEL_VARIANTS: Variants = { rest: { y: '0%' }, hover: { y: '-50%' } };
const ICON_OUT_VARIANTS: Variants = {
  rest: { x: '0%', y: '0%' },
  hover: { x: '100%', y: '-100%' },
};
const ICON_IN_VARIANTS: Variants = {
  rest: { x: '-100%', y: '100%' },
  hover: { x: '0%', y: '0%' },
};

const iconLayerClass = 'absolute inset-0 grid place-items-center [&>svg]:size-full';

function RollContent({
  children,
  icon,
  rolling,
}: {
  children: string;
  icon?: ReactNode;
  rolling: boolean;
}) {
  return (
    <motion.span
      animate={rolling ? 'hover' : 'rest'}
      className="inline-flex items-center gap-2"
      initial={false}
      transition={ROLL_TRANSITION}
    >
      <span className="relative block h-lh overflow-hidden">
        <motion.span className="flex flex-col" variants={LABEL_VARIANTS}>
          <span className="block">{children}</span>
          <span aria-hidden="true" className="block">
            {children}
          </span>
        </motion.span>
      </span>
      {icon ? (
        <span aria-hidden="true" className="relative size-(--_icon) shrink-0 overflow-hidden">
          <motion.span className={iconLayerClass} variants={ICON_OUT_VARIANTS}>
            {icon}
          </motion.span>
          <motion.span className={iconLayerClass} variants={ICON_IN_VARIANTS}>
            {icon}
          </motion.span>
        </span>
      ) : null}
    </motion.span>
  );
}

/**
 * Pill button whose label rolls up and whose icon swaps diagonally on hover or keyboard focus (catalog name: roll-button).
 * Built on the site Button, so variants, sizes, states and focus rings are inherited. Static under reduced motion.
 */
export function RollButton({
  children,
  className,
  disabled,
  href,
  icon,
  onBlur,
  onFocus,
  onPointerEnter,
  onPointerLeave,
  pill = true,
  rel,
  size = 'lg',
  target,
  variant = 'site-primary',
  ...props
}: RollButtonProps) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const rolling = (hovered || focused) && !reduced && !disabled;

  const buttonProps = {
    ...props,
    className: cn(pill && 'rounded-full', className),
    disabled,
    onBlur: (event: FocusEvent<HTMLButtonElement>) => {
      onBlur?.(event);
      setFocused(false);
    },
    onFocus: (event: FocusEvent<HTMLButtonElement>) => {
      onFocus?.(event);
      setFocused(event.currentTarget.matches(':focus-visible'));
    },
    onPointerEnter: (event: PointerEvent<HTMLButtonElement>) => {
      onPointerEnter?.(event);
      setHovered(true);
    },
    onPointerLeave: (event: PointerEvent<HTMLButtonElement>) => {
      onPointerLeave?.(event);
      setHovered(false);
    },
    size,
    variant,
  };
  const content = (
    <RollContent icon={icon} rolling={rolling}>
      {children}
    </RollContent>
  );

  if (href) {
    return (
      <Button {...buttonProps} asChild>
        <a href={href} rel={rel} target={target}>
          {content}
        </a>
      </Button>
    );
  }

  return <Button {...buttonProps}>{content}</Button>;
}
