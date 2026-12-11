import { LOGO_GLASS_FRAGMENT_PART_HELPERS } from './logo-glass-shader-helpers';
import { LOGO_GLASS_FRAGMENT_PART_MAIN } from './logo-glass-shader-main';

export { LOGO_GLASS_VERTEX_SHADER } from './logo-glass-shader-helpers';

/** Full logo-glass fragment shader (helpers + main). */
export const LOGO_GLASS_FRAGMENT_SHADER =
  LOGO_GLASS_FRAGMENT_PART_HELPERS + LOGO_GLASS_FRAGMENT_PART_MAIN;
