import { createContext, type ReactNode, use } from 'react';
import { createPortal } from 'react-dom';

import { useIsolatedCase } from '../dsCaseStore';

export const DsStageContext = createContext<HTMLElement | null>(null);

/**
 * Wraps one specimen that mirrors a case in `.claude/skills/saas-ds-port/cases/<Component>.html`.
 * `id` is the case's `data-case` value. In isolation mode only the matching case renders, on the stage.
 */
export function DsCase({ id, children }: { id: string; children: ReactNode }) {
  const isolated = useIsolatedCase();
  const stage = use(DsStageContext);

  if (isolated === null) {
    return (
      <div className="w-fit" data-case={id}>
        {children}
      </div>
    );
  }
  if (isolated !== id || !stage) return null;
  return createPortal(
    <div className="w-fit" data-case={id}>
      {children}
    </div>,
    stage,
  );
}
