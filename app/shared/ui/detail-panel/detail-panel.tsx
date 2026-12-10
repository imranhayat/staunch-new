import { cn } from '@/shared/lib/utils';

import {
  actionsClass,
  bodyClass,
  descriptionClass,
  footClass,
  headClass,
  sectionClass,
  sectionTitleClass,
  statClass,
  statLabelClass,
  statsClass,
  statValueClass,
  titleClass,
  titleTextClass,
} from './constants';
import type {
  DetailActionsProps,
  DetailFootProps,
  DetailHeadProps,
  DetailPanelProps,
  DetailSectionProps,
  DetailStatProps,
  DetailStatsProps,
  DetailTitleProps,
} from './types';
import { getDetailPanelClassName, getDetailPanelState } from './utils';

/**
 * The detail canvas: a white surface beside a list. Give it an `aria-label`. The caller decides
 * which record it shows, where focus goes when it opens and how it closes (put the close button
 * in `DetailHead`).
 */
export function DetailPanel({ children, className, open = true, ...props }: DetailPanelProps) {
  return (
    <aside
      {...props}
      className={getDetailPanelClassName(className)}
      data-slot="detail-panel"
      data-state={getDetailPanelState(open)}
      inert={open ? undefined : true}
    >
      <div className={bodyClass} data-slot="detail-panel-body">
        {children}
      </div>
    </aside>
  );
}

/** Avatar, title and a close button the caller provides. */
export function DetailHead({ className, ...props }: DetailHeadProps) {
  return <div {...props} className={cn(headClass, className)} data-slot="detail-head" />;
}

export function DetailTitle({ className, description, title, ...props }: DetailTitleProps) {
  return (
    <div {...props} className={cn(titleClass, className)} data-slot="detail-title">
      <h2 className={titleTextClass}>{title}</h2>
      {description ? <p className={descriptionClass}>{description}</p> : null}
    </div>
  );
}

export function DetailActions({ className, ...props }: DetailActionsProps) {
  return <div {...props} className={cn(actionsClass, className)} data-slot="detail-actions" />;
}

export function DetailStats({ className, ...props }: DetailStatsProps) {
  return <div {...props} className={cn(statsClass, className)} data-slot="detail-stats" />;
}

export function DetailStat({ className, label, value, ...props }: DetailStatProps) {
  return (
    <div {...props} className={cn(statClass, className)} data-slot="detail-stat">
      <span className={statLabelClass}>{label}</span>
      <strong className={statValueClass}>{value}</strong>
    </div>
  );
}

export function DetailSection({ children, className, title, ...props }: DetailSectionProps) {
  return (
    <section {...props} className={cn(sectionClass, className)} data-slot="detail-section">
      <h3 className={sectionTitleClass}>{title}</h3>
      {children}
    </section>
  );
}

/** Pinned to the bottom for forms: Reject and Approve, Cancel and Save. */
export function DetailFoot({ className, ...props }: DetailFootProps) {
  return <div {...props} className={cn(footClass, className)} data-slot="detail-foot" />;
}
