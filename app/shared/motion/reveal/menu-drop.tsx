import { AnimatePresence, motion } from 'motion/react';
import { type ReactNode, useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import { useMenuDropBehavior } from './use-menu-drop-behavior';

export type MenuDropProps = {
  open: boolean;
  /** Called on Escape and on a scrim click. Also close from your own link handlers. */
  onClose: () => void;
  /** One entry per row; each slides in from the left, 0.05s apart. */
  items: ReactNode[];
  /** Trailing slot (a CTA) that rises in after the last item. */
  footer?: ReactNode;
  /** Accessible name for the scrim button that closes the menu. */
  closeLabel: string;
  /** Accessible name of the dialog. Use this or `labelledBy`. */
  ariaLabel?: string;
  /** Id of the element that names the dialog. */
  labelledBy?: string;
  id?: string;
  /** Panel classes: position, surface, padding. */
  className?: string;
  /** Scrim classes. */
  scrimClassName?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;
const ITEM_STEP = 0.05;

/**
 * Overlay and panel that drops in with staggered items and a trailing footer slot (catalog name: menu-drop).
 * Escape and scrim click close it; body scroll is locked and focus moves into and back out of the panel.
 * Drawn with `fixed` positioning: mount it outside transformed ancestors.
 */
export function MenuDrop({
  ariaLabel,
  className,
  closeLabel,
  footer,
  id,
  items,
  labelledBy,
  onClose,
  open,
  scrimClassName,
}: MenuDropProps) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDropBehavior(open, onClose, panelRef);

  const offset = reduced ? 0 : -12;
  const step = reduced ? 0 : ITEM_STEP;
  const panelState = { opacity: 0, scale: reduced ? 1 : 0.98, y: offset };

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            animate={{ opacity: 1 }}
            aria-label={closeLabel}
            className={cn('fixed inset-0 z-40 cursor-default bg-site-bg-dark/70', scrimClassName)}
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={onClose}
            tabIndex={-1}
            transition={{ duration: reduced ? 0 : 0.22 }}
            type="button"
          />
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            aria-label={ariaLabel}
            aria-labelledby={labelledBy}
            aria-modal="true"
            className={cn(
              'fixed inset-x-4 top-4 z-50 overflow-hidden rounded-xl border border-site-glass-stroke bg-site-bg-dark/95 p-6 text-site-text-light outline-none supports-[backdrop-filter]:backdrop-blur-site-md',
              className,
            )}
            exit={panelState}
            id={id}
            initial={panelState}
            ref={panelRef}
            role="dialog"
            tabIndex={-1}
            transition={{ duration: reduced ? 0 : 0.22, ease: EASE }}
          >
            <ul className="flex flex-col gap-5">
              {items.map((item, index) => (
                <motion.li
                  animate={{ opacity: 1, x: 0 }}
                  initial={{ opacity: 0, x: offset }}
                  key={index}
                  transition={{ delay: index * step, duration: reduced ? 0 : 0.2 }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
            {footer ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 border-t border-site-glass-stroke pt-6"
                initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                transition={{ delay: items.length * step + step, duration: reduced ? 0 : 0.2 }}
              >
                {footer}
              </motion.div>
            ) : null}
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
