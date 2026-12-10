import { useEffect } from 'react';
import { toast } from 'sonner';

import { BellIcon } from '@/shared/ui/icons';
import { Toaster } from '@/shared/ui/toast';

export type ToastSampleTone = 'none' | 'success' | 'warning' | 'danger' | 'info';

interface ToastSampleProps {
  action?: string;
  description?: string;
  dismiss?: boolean;
  id: string;
  title: string;
  tone: ToastSampleTone;
}

const SHOW = {
  danger: toast.error,
  info: toast.info,
  none: toast,
  success: toast.success,
  warning: toast.warning,
} as const;

/**
 * The real Sonner toast, held in place: a Toaster scoped by `id` (Sonner only routes toasts that carry the
 * same `toasterId` to it) and laid out in the flow instead of pinned to the viewport corner, so the
 * design-system page can show it among the other specimens.
 */
export function ToastSample({
  action,
  description,
  dismiss = true,
  id,
  title,
  tone,
}: ToastSampleProps) {
  useEffect(() => {
    toast.dismiss(id);
    SHOW[tone](title, {
      action: action ? { label: action, onClick: () => {} } : undefined,
      closeButton: dismiss,
      description,
      duration: Infinity,
      icon: tone === 'none' ? <BellIcon /> : undefined,
      id,
      toasterId: id,
    });
    return () => {
      toast.dismiss(id);
    };
  }, [action, description, dismiss, id, title, tone]);

  return (
    <div className="w-100">
      <Toaster
        className="toaster group relative! inset-auto! h-(--front-toast-height) w-(--width)! translate-none!"
        id={id}
        position="top-left"
      />
    </div>
  );
}
