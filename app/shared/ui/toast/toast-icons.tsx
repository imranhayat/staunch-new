import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  LoaderIcon,
  TriangleAlertIcon,
  XIcon,
} from '@/shared/ui/icons';

import type { ToastStatusVariant } from './types';

const ICONS = {
  error: CircleAlertIcon,
  info: InfoIcon,
  success: CircleCheckIcon,
} as const;

export function ToastIcon({ variant }: { variant: ToastStatusVariant }) {
  const Icon = ICONS[variant];

  return <Icon data-slot="toast-icon" />;
}

export function ToastCloseIcon() {
  return (
    <span className="inline-flex size-icon-sm [&>svg]:size-full">
      <XIcon />
    </span>
  );
}

/** Sonner `icons`: the HEAD status icons plus the DS warning and loading glyphs. */
export const toastIcons = {
  close: <ToastCloseIcon />,
  error: <ToastIcon variant="error" />,
  info: <ToastIcon variant="info" />,
  loading: <LoaderIcon className="animate-spin motion-reduce:animate-none" />,
  success: <ToastIcon variant="success" />,
  warning: <TriangleAlertIcon />,
};
