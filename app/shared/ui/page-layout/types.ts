import type { HTMLAttributes, ReactNode } from 'react';

export interface PageProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export const PAGE_HEADER_VARIANTS = ['default', 'entity'] as const;

/** `entity` is the record header: back crumb, avatar beside the title, one meta line, actions on the right. */
export type PageHeaderVariant = (typeof PAGE_HEADER_VARIANTS)[number];

export interface PageHeaderProps extends HTMLAttributes<HTMLDivElement> {
  actions?: ReactNode;
  /** `entity` only: avatar (48px) drawn beside the title. */
  avatar?: ReactNode;
  /** `entity` only: the back link above the title (an anchor with its icon and label). */
  back?: ReactNode;
  children?: ReactNode;
  /** `entity` only: one line under the title. */
  meta?: ReactNode;
  variant?: PageHeaderVariant;
}

export interface ToolbarProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export interface SettingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  children?: ReactNode;
  control?: ReactNode;
  description?: ReactNode;
  title: ReactNode;
}
