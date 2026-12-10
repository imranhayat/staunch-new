import { Typography } from '@/shared/ui/Typography';

import { descriptionClass, titleVariant } from './constants';
import type { EmptyStateProps } from './types';
import {
  bodyClass,
  getFrameClassName,
  getIconClassName,
  getRootClassName,
  getTextClassName,
} from './utils';

export function EmptyState({
  children,
  className,
  icon,
  illustration,
  size = 'md',
  subheading,
  title,
  variant = 'default',
  ...props
}: EmptyStateProps) {
  return (
    <div
      {...props}
      className={getRootClassName(size, variant, className)}
      data-size={size}
      data-slot="empty-state"
      data-variant={variant !== 'default' ? variant : undefined}
    >
      <div className={getFrameClassName(size)}>
        <div className={getIconClassName(size)} data-slot="empty-state-icon">
          {illustration ? <img alt="" src={illustration} /> : icon}
        </div>
        <div className={bodyClass} data-slot="empty-state-body">
          <div className={getTextClassName(size)} data-slot="empty-state-text">
            <Typography
              className="text-fg-default"
              fontWeight="medium"
              variant={titleVariant[size]}
            >
              {title}
            </Typography>
            <Typography className={descriptionClass} variant="body-base">
              {subheading}
            </Typography>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
