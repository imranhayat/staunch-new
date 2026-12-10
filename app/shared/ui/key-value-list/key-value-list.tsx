import { detailClass, keyValueRowClass, termClass } from './constants';
import type { KeyValueListProps } from './types';
import { getKeyValueListClassName } from './utils';

export function KeyValueList({ className, items, ...props }: KeyValueListProps) {
  return (
    <dl {...props} className={getKeyValueListClassName(className)} data-slot="key-value-list">
      {items.map(({ label, value }, index) => (
        <div className={keyValueRowClass} key={index}>
          <dt className={termClass}>{label}</dt>
          <dd className={detailClass}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
