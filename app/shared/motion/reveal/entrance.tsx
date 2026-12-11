import type { CSSProperties, ElementType, ReactNode } from 'react';

export type EntranceKind = 'rise' | 'drop' | 'fade' | 'settle';

export type EntranceProps = {
  children?: ReactNode;
  as?: ElementType;
  className?: string;
  /**
   * `rise` comes up 24px and fades in; `drop` falls 16px from above (navbar); `fade` is opacity only
   * (use it where a transform would move an absolutely placed child); `settle` fades in from a slight zoom
   * (background media).
   */
  kind?: EntranceKind;
  /** Milliseconds before the entrance starts (`rise` and `fade`). */
  delayMs?: number;
};

const KIND_CLASS: Record<EntranceKind, string> = {
  drop: 'fx-hero-drop',
  fade: 'fx-hero-fade',
  rise: 'fx-hero-rise',
  settle: 'fx-hero-bg',
};

/**
 * First-paint entrance for hero content (catalog name: entrance). Pure CSS, so it starts before hydration;
 * shows the end state straight away under reduced motion.
 */
export function Entrance({
  as: Component = 'div',
  children,
  className,
  delayMs = 0,
  kind = 'rise',
}: EntranceProps) {
  const style = { '--d': `${delayMs}ms` } as CSSProperties;

  return (
    <Component className={[KIND_CLASS[kind], className].filter(Boolean).join(' ')} style={style}>
      {children}
    </Component>
  );
}
