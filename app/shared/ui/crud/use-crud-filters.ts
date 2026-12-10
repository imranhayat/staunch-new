import {
  parseAsArrayOf,
  parseAsInteger,
  parseAsString,
  useQueryStates,
  type UseQueryStatesKeysMap,
} from 'nuqs';
import * as React from 'react';

import type { CrudFilterConfig, CrudFilterValues } from './types';
import { crudParam } from './use-crud-query-state';

const PAGE_KEY = '__page';
const URL_OPTIONS = { history: 'replace' as const };

type RawFilters = Record<string, string | string[] | number | null>;

export type UseCrudFiltersOptions = {
  config: CrudFilterConfig[] | undefined;
  paramPrefix?: string;
};

function configSignature(config: CrudFilterConfig[] | undefined) {
  return (config ?? []).map((filter) => `${filter.key}:${filter.type}`).join('|');
}

/**
 * Keeps the `filterConfig` values in the URL (`f_<key>`, additive to `q`, `page`, `sort`, `tab`) and
 * hands back the ones that are set. A value that is not one of the filter's options is ignored, like an
 * unknown tab. A change also drops the page param in the same URL update, so the list starts again at
 * page 1.
 */
export function useCrudFilters({ config, paramPrefix }: UseCrudFiltersOptions) {
  const signature = configSignature(config);
  const { parsers, urlKeys } = React.useMemo(() => {
    const nextParsers: UseQueryStatesKeysMap = {};
    const nextUrlKeys: Record<string, string> = {};
    nextParsers[PAGE_KEY] = parseAsInteger.withOptions(URL_OPTIONS);
    nextUrlKeys[PAGE_KEY] = crudParam(paramPrefix, 'page');

    for (const entry of signature ? signature.split('|') : []) {
      const [key, type] = entry.split(':');
      nextParsers[key] =
        type === 'multi'
          ? parseAsArrayOf(parseAsString).withOptions(URL_OPTIONS)
          : parseAsString.withOptions(URL_OPTIONS);
      nextUrlKeys[key] = crudParam(paramPrefix, `f_${key}`);
    }

    return { parsers: nextParsers, urlKeys: nextUrlKeys };
  }, [paramPrefix, signature]);

  const [raw, setRaw] = useQueryStates(parsers, { urlKeys }) as unknown as [
    RawFilters,
    (values: RawFilters) => Promise<unknown>,
  ];

  const values = React.useMemo<CrudFilterValues>(() => {
    const next: CrudFilterValues = {};

    for (const filter of config ?? []) {
      const known = new Set(filter.options.map((option) => option.value));
      const value = raw[filter.key];

      if (filter.type === 'multi') {
        const picked = Array.isArray(value) ? value.filter((item) => known.has(item)) : [];
        if (picked.length) next[filter.key] = picked;
      } else if (typeof value === 'string' && known.has(value)) {
        next[filter.key] = value;
      }
    }

    return next;
  }, [config, raw]);

  const setFilter = React.useCallback(
    (key: string, next: string | string[] | null) => {
      const empty = next == null || (Array.isArray(next) && next.length === 0);
      void setRaw({ [key]: empty ? null : next, [PAGE_KEY]: null });
    },
    [setRaw],
  );

  const reset = React.useCallback(() => {
    const cleared: RawFilters = { [PAGE_KEY]: null };
    for (const filter of config ?? []) cleared[filter.key] = null;
    void setRaw(cleared);
  }, [config, setRaw]);

  return { activeCount: Object.keys(values).length, reset, setFilter, values };
}
