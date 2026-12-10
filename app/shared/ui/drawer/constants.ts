import type { DrawerPosition } from './types';

export const DRAWER_MOTION_MS = 300;

export const drawerOverlayMotionClass =
  'transition-opacity duration-300 ease-out motion-reduce:transition-none data-[state=closed]:opacity-0 data-[state=open]:opacity-100';

export const drawerContentMotionClass: Record<DrawerPosition, string> = {
  bottom:
    'transform-gpu transition-transform duration-300 ease-out motion-reduce:transition-none data-[state=closed]:translate-y-full',
  left: 'transform-gpu transition-transform duration-300 ease-out motion-reduce:transition-none data-[state=closed]:-translate-x-full',
  right:
    'transform-gpu transition-transform duration-300 ease-out motion-reduce:transition-none data-[state=closed]:translate-x-full',
  top: 'transform-gpu transition-transform duration-300 ease-out motion-reduce:transition-none data-[state=closed]:-translate-y-full',
};

export const drawerPortalClass: Record<DrawerPosition, string> = {
  bottom: 'fixed inset-0 z-(--z-modal) flex items-end justify-center p-4',
  left: 'fixed inset-0 z-(--z-modal) flex items-stretch justify-start p-4',
  right: 'fixed inset-0 z-(--z-modal) flex items-stretch justify-end p-4',
  top: 'fixed inset-0 z-(--z-modal) flex items-start justify-center p-4',
};

/** Like the sheet: floats 16px in from the edge, all corners rounded, a subtle border and `shadow-popup`. */
export const drawerContentPositionClass: Record<DrawerPosition, string> = {
  bottom: 'max-h-[80vh] border border-subtle shadow-popup',
  left: 'h-full border border-subtle shadow-popup',
  right: 'h-full border border-subtle shadow-popup',
  top: 'max-h-[80vh] border border-subtle shadow-popup',
};

export const drawerOverlayClass = 'bg-bg-scrim';

export const drawerCloseClass = 'absolute top-5 right-4 z-10';

export const drawerHandleClass =
  'mx-auto mt-2 h-1 w-25 shrink-0 rounded-full bg-(color:--border-default)';
