import type { ReactNode } from 'react';

import { Typography } from '@/shared/ui/Typography';

export const TOKEN_GRID =
  'grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5';

type TokenCardProps = {
  label: string;
  meta: string;
  children: ReactNode;
};

export function TokenCard({ label, meta, children }: TokenCardProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      {children}
      <div className="flex min-w-0 flex-col gap-0.5">
        <Typography variant="caption" fontWeight="medium" className="truncate">
          {label}
        </Typography>
        <Typography variant="footer" className="truncate font-mono text-fg-secondary" title={meta}>
          {meta}
        </Typography>
      </div>
    </div>
  );
}
