import type { ReactNode } from 'react';

import {
  entityBlockClass,
  entityCrumbClass,
  entityMetaClass,
  entityTextClass,
  entityTitleRowClass,
} from './constants';

interface PageHeaderEntityProps {
  avatar?: ReactNode;
  back?: ReactNode;
  children?: ReactNode;
  meta?: ReactNode;
}

export function PageHeaderEntity({ avatar, back, children, meta }: PageHeaderEntityProps) {
  return (
    <div className={entityBlockClass} data-slot="page-header-main">
      {back ? (
        <nav aria-label="Back" className={entityCrumbClass} data-slot="page-crumb">
          {back}
        </nav>
      ) : null}
      <div className={entityTitleRowClass}>
        {avatar ? <div data-slot="page-avatar">{avatar}</div> : null}
        <div className={entityTextClass}>
          {children}
          {meta ? (
            <p className={entityMetaClass} data-slot="page-meta">
              {meta}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
