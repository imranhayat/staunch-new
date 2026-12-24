import { useMediaQuery } from '@/shared/lib/use-media-query';

/** True on devices with a precise pointer that can hover (mouse, trackpad). Server render reports false. */
export function useFinePointer() {
  return useMediaQuery('(pointer: fine) and (hover: hover)');
}
