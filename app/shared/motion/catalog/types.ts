export type MotionGroup =
  'button' | 'text' | 'reveal' | 'loop' | 'media' | 'scroll' | 'pointer' | 'gl';

export type MotionCatalogEntry = {
  /** Component(s) or hook that implement the animation, all exported from `@/shared/motion`. */
  exports: string[];
  group: MotionGroup;
  /** What it does and what to feed it. */
  summary: string;
  title: string;
};
