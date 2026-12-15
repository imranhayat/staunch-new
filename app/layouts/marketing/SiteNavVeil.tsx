import { AnimatePresence, motion } from 'motion/react';

import { useReducedMotion } from '@/shared/ui/motion';

/** Dims the page under the navbar while a submenu is open. It never catches the pointer. */
export function SiteNavVeil({ open }: { open: boolean }) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          animate={{ opacity: 1 }}
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 bg-black-a50"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          key="veil"
          transition={{ duration: reduced ? 0 : 0.3 }}
        />
      ) : null}
    </AnimatePresence>
  );
}
