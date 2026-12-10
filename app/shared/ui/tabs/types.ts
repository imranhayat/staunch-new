import type { HTMLAttributes, ReactNode } from 'react';

/** @deprecated static preview of a state; render a real tab instead */
export type TabItemInteraction = 'default' | 'hover' | 'active' | 'active-hover';

export type TabsSize = 'default' | 'sm';

/** `underline` is for the views of a page or list, `pill` for panels and smaller views. */
export type TabsVariant = 'underline' | 'pill';

export interface TabItemProps {
  /** Count shown after the label; a string or number is drawn as the DS count pill. */
  badge?: ReactNode;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  /** @deprecated static preview of a state; render a real tab instead */
  interaction?: TabItemInteraction;
  /** Not part of the DS tab; kept for existing callers. */
  leftIcon?: ReactNode;
  value?: string;
}

export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  tabsId: string;
  value: string;
}

export interface TabsProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange'
> {
  children: ReactNode;
  defaultValue?: string;
  fullWidth?: boolean;
  name?: string;
  onValueChange?: (value: string) => void;
  /** One tab stop (the selected tab) with arrow-key movement. Turn off only to give every tab its own tab stop. */
  roving?: boolean;
  size?: TabsSize;
  value?: string;
  variant?: TabsVariant;
}
