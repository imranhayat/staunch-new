import type { BarListProps } from './types';
import { getBarListClassName } from './utils';

/** One bar per item, such as referrals per provider. The bar width is the data. */
export function BarList({ className, ...props }: BarListProps) {
  return <div {...props} className={getBarListClassName(className)} data-slot="bar-list" />;
}
