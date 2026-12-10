import type { ElementType, ReactNode } from 'react';

export type PageEnterVariant = 'auth' | 'app';

export type PageEnterProps = {
  children: ReactNode;
  className?: string;
  variant: PageEnterVariant;
};

export type RevealVariant = 'fade' | 'rise' | 'slide' | 'pop' | 'scale';

export type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Delay in ms before the entrance starts. */
  delay?: number;
  variant?: RevealVariant;
};

export type StaggerProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Delay in ms before the first child starts. */
  delay?: number;
};
