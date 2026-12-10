import type { CSSProperties } from 'react';

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function delayStyle(
  delay: number | undefined,
  style?: CSSProperties,
): CSSProperties | undefined {
  if (!delay) {
    return style;
  }

  return { ...style, '--mo-delay': `${delay}ms` } as CSSProperties;
}
