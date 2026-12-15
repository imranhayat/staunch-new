import { AnimatePresence, motion } from 'motion/react';
import { type PointerEvent, useId, useRef } from 'react';

import type { NavTone } from '@/shared/layout';
import { cn } from '@/shared/lib/utils';
import { SiteIcon, type SiteNavGroup, UI_ICONS } from '@/shared/site';
import { useReducedMotion } from '@/shared/ui/motion';

import {
  NAV_LABEL_CLASS,
  NAV_LABEL_ON_LIGHT_CLASS,
  NAV_PANEL_SURFACE_CLASS,
  navPanelWidth,
} from './nav-styles';
import { SiteNavPanel } from './SiteNavPanel';

interface SiteNavDropdownProps {
  group: SiteNavGroup;
  open: boolean;
  onClose: () => void;
  onOpenChange: (open: boolean) => void;
  tone?: NavTone;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SiteNavDropdown({
  group,
  onClose,
  onOpenChange,
  open,
  tone = 'on-dark',
}: SiteNavDropdownProps) {
  const reduced = useReducedMotion();
  const panelId = useId();
  const pointerType = useRef<string | null>(null);
  const hidden = { opacity: 0, y: reduced ? 0 : -8 };

  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') onOpenChange(true);
  };
  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') onOpenChange(false);
  };

  return (
    <li
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) onClose();
      }}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <button
        aria-controls={open ? panelId : undefined}
        aria-expanded={open}
        className={cn(
          NAV_LABEL_CLASS,
          tone === 'on-light' && NAV_LABEL_ON_LIGHT_CLASS,
          'flex cursor-pointer items-center gap-2',
          open && (tone === 'on-light' ? 'text-site-brand' : 'text-site-brand-lighter'),
        )}
        onClick={() => {
          // A mouse hover already opened it; the click keeps it open. Touch and keyboard toggle.
          onOpenChange(pointerType.current === 'mouse' ? true : !open);
          pointerType.current = null;
        }}
        onPointerDown={(event) => {
          pointerType.current = event.pointerType;
        }}
        type="button"
      >
        {group.label}
        <SiteIcon
          className={cn('transition-transform duration-base ease-standard', open && 'rotate-180')}
          icon={UI_ICONS.caretDown}
        />
      </button>
      <AnimatePresence>
        {open ? (
          <div className="absolute top-full left-1/2 -translate-x-1/2 pt-6" key="panel">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className={cn(NAV_PANEL_SURFACE_CLASS, navPanelWidth(group))}
              exit={hidden}
              id={panelId}
              initial={hidden}
              transition={{ duration: reduced ? 0 : 0.2, ease: EASE }}
            >
              <SiteNavPanel group={group} onNavigate={onClose} />
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}
