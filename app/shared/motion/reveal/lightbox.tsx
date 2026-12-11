import { XIcon } from '@phosphor-icons/react/X';
import { AnimatePresence, motion } from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { createPortal } from 'react-dom';

import { useReducedMotion } from '@/shared/ui/motion';

import { useMenuDropBehavior } from './use-menu-drop-behavior';

export type LightboxProps = {
  /** Whether the viewer is open. */
  open: boolean;
  onClose: () => void;
  /** Accessible name of the dialog. */
  label: string;
  /** The media (video, image) shown in the 16:9 frame. */
  children: ReactNode;
  closeLabel?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Full-screen media viewer rendered in a portal (catalog name: lightbox). The backdrop fades, the frame scales
 * and rises in; Escape, the close button or a backdrop click closes it, scroll is locked, Tab stays inside and
 * focus returns to the trigger. Built on `useMenuDropBehavior`.
 */
export function Lightbox({ children, closeLabel = 'Close', label, onClose, open }: LightboxProps) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDropBehavior(open, onClose, panelRef);

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          animate={{ opacity: 1 }}
          aria-label={label}
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg-scrim p-4 backdrop-blur-md md:p-10"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          onClick={onClose}
          ref={panelRef}
          role="dialog"
          transition={{ duration: reduced ? 0 : 0.25 }}
        >
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-[960px] overflow-hidden rounded-2xl bg-bg-scrim shadow-modal"
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            initial={reduced ? false : { opacity: 0, scale: 0.92, y: 24 }}
            onClick={(event) => event.stopPropagation()}
            transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
          >
            {children}
            <button
              aria-label={closeLabel}
              className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-bg-scrim text-fg-inverse backdrop-blur-sm transition-colors outline-none hover:bg-site-glass-20 focus-visible:[box-shadow:var(--shadow-focus)]"
              onClick={onClose}
              type="button"
            >
              <XIcon aria-hidden size={20} weight="bold" />
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
