import { Slot } from 'radix-ui';

import { cn } from '@/shared/lib/utils';

import {
  actionClass,
  cardClass,
  contentClass,
  descriptionClass,
  footerActionsClass,
  footerClass,
  headerClass,
  headerTextClass,
  mediaClass,
  titleClass,
} from './constants';
import type {
  CardActionProps,
  CardContentProps,
  CardDescriptionProps,
  CardFooterActionsProps,
  CardFooterProps,
  CardHeaderProps,
  CardHeaderTextProps,
  CardMediaProps,
  CardProps,
  CardTitleProps,
} from './types';
import { resolvePadding } from './utils';

export function Card({
  asChild = false,
  className,
  interactive = false,
  padding,
  size = 'default',
  tone = 'default',
  variant = 'default',
  ...props
}: CardProps) {
  const Comp = asChild ? Slot.Root : 'div';
  const focusable = interactive && !asChild;

  return (
    <Comp
      {...props}
      className={cn(cardClass, className)}
      data-interactive={interactive || undefined}
      data-padding={resolvePadding(padding, size)}
      data-size={size}
      data-slot="card"
      data-tone={tone !== 'default' ? tone : undefined}
      data-variant={variant !== 'default' ? variant : undefined}
      role={focusable ? (props.role ?? 'button') : props.role}
      tabIndex={focusable ? 0 : props.tabIndex}
    />
  );
}

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div {...props} className={cn(headerClass, className)} data-slot="card-header" />;
}

export function CardHeaderText({ className, ...props }: CardHeaderTextProps) {
  return <div {...props} className={cn(headerTextClass, className)} data-slot="card-header-text" />;
}

export function CardTitle({ children, className, ...props }: CardTitleProps) {
  return (
    <h3 {...props} className={cn(titleClass, className)} data-slot="card-title">
      {children}
    </h3>
  );
}

export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return <p {...props} className={cn(descriptionClass, className)} data-slot="card-description" />;
}

export function CardAction({ className, ...props }: CardActionProps) {
  return <div {...props} className={cn(actionClass, className)} data-slot="card-action" />;
}

export function CardMedia({ className, variant = 'icon', ...props }: CardMediaProps) {
  return (
    <div
      {...props}
      className={cn(mediaClass[variant], className)}
      data-slot="card-media"
      data-variant={variant}
    />
  );
}

export function CardContent({ className, ...props }: CardContentProps) {
  return <div {...props} className={cn(contentClass, className)} data-slot="card-content" />;
}

export function CardFooter({ className, ...props }: CardFooterProps) {
  return <div {...props} className={cn(footerClass, className)} data-slot="card-footer" />;
}

export function CardFooterActions({ className, ...props }: CardFooterActionsProps) {
  return (
    <div {...props} className={cn(footerActionsClass, className)} data-slot="card-footer-actions" />
  );
}
