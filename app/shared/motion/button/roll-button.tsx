import { motion, type Variants } from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';
import {
  Button,
  BUTTON_ROLL_TRANSITION,
  type ButtonProps,
  ButtonRollLabel,
  useButtonRolling,
} from '@/shared/ui/button';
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
  /** Pill corners. Off by default: site buttons have 16px corners. */
  pill?: boolean;
  rel?: string;
  target?: string;
};

const ICON_OUT_VARIANTS: Variants = {
  rest: { x: '0%', y: '0%' },
  hover: { x: '100%', y: '-100%' },
};
const ICON_IN_VARIANTS: Variants = {
  rest: { x: '-100%', y: '100%' },
  hover: { x: '0%', y: '0%' },
};

const iconLayerClass = 'absolute inset-0 grid place-items-center [&>svg]:size-full';

function RollContent({ children, icon }: { children: string; icon?: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const rolling = useButtonRolling(ref) && !reduced;

  return (
    <motion.span
      animate={rolling ? 'hover' : 'rest'}
      className="inline-flex items-center gap-2"
      initial={false}
      ref={ref}
      transition={BUTTON_ROLL_TRANSITION}
    >
      <ButtonRollLabel>{children}</ButtonRollLabel>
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
 * Site button with an icon that swaps diagonally while the label rolls, on hover or keyboard focus (catalog name:
 * roll-button). The label roll, colours, sizes and focus fills come from the base site Button. Static under reduced motion.
 */
export function RollButton({
  children,
  className,
  href,
  icon,
  pill = false,
  rel,
  size = 'lg',
  target,
  variant = 'site-primary',
  ...props
}: RollButtonProps) {
  const buttonProps = {
    ...props,
    className: cn(pill && 'rounded-full', className),
    size,
    variant,
  };
  const content = <RollContent icon={icon}>{children}</RollContent>;

  if (href) {
    return (
      <Button {...buttonProps} asChild>
        <Link to={href} rel={rel} target={target}>
          {content}
        </Link>
      </Button>
    );
  }

  return <Button {...buttonProps}>{content}</Button>;
}
