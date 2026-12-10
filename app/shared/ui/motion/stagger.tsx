import type { StaggerProps } from './types';
import { delayStyle } from './utils';

/** Direct children rise one after another (70ms apart, first 8 only). Use inside a card, list or stat row. */
export function Stagger({ as: Tag = 'div', children, className, delay }: StaggerProps) {
  return (
    <Tag className={className} data-stagger="" style={delayStyle(delay)}>
      {children}
    </Tag>
  );
}
