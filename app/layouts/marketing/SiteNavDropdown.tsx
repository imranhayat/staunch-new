import { AnimatePresence, motion } from 'motion/react';
import { type KeyboardEvent, type PointerEvent, useEffect, useId, useRef } from 'react';

import type { NavTone } from '@/shared/layout';
import { cn } from '@/shared/lib/utils';
import { NAV_PANELS, SiteIcon, type SiteNavGroup, UI_ICONS } from '@/shared/site';
import { useReducedMotion } from '@/shared/ui/motion';

import { navItems } from './nav-panel-focus';
import {
  NAV_LABEL_CLASS,
  NAV_LABEL_ON_LIGHT_CLASS,
  NAV_MEGA_SURFACE_CLASS,
  NAV_PANEL_SURFACE_CLASS,
  NAV_SHEET_SURFACE_CLASS,
  navPanelWidth,
} from './nav-styles';
import { SiteNavIndustriesPanel } from './SiteNavIndustriesPanel';
import { SiteNavPanel } from './SiteNavPanel';
import { SiteNavServicesPanel } from './SiteNavServicesPanel';

interface SiteNavDropdownProps {
  group: SiteNavGroup;
  open: boolean;
  onClose: () => void;
  onOpenChange: (open: boolean) => void;
  tone?: NavTone;
}

const CLOSE_DELAY_MS = 150;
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
  const panelRef = useRef<HTMLDivElement>(null);
  const focusFirst = useRef(false);
  const content = NAV_PANELS[group.label];
  const hidden = { opacity: 0, scale: reduced ? 1 : 0.985, y: reduced ? 0 : 10 };

  useEffect(() => {
    if (!open || !focusFirst.current) return;
    focusFirst.current = false;
    if (panelRef.current) navItems(panelRef.current)[0]?.focus();
  }, [open]);

  const onTriggerKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowDown' || !content) return;
    event.preventDefault();
    if (open && panelRef.current) navItems(panelRef.current)[0]?.focus();
    else {
      focusFirst.current = true;
      onOpenChange(true);
    }
  };

  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const cancelClose = () => clearTimeout(closeTimer.current);
  useEffect(() => cancelClose, []);

  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    cancelClose();
    onOpenChange(true);
  };
  // A short delay keeps the panel open while the pointer crosses any gap on the way to it.
  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    cancelClose();
    closeTimer.current = setTimeout(() => onOpenChange(false), CLOSE_DELAY_MS);
  };

  return (
    <li
      className="-my-7 py-7"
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
          open && (tone === 'on-light' ? 'text-primary' : 'text-primary-light'),
        )}
        onClick={() => {
          // A mouse hover already opened it; the click keeps it open. Touch and keyboard toggle.
          onOpenChange(pointerType.current === 'mouse' ? true : !open);
          pointerType.current = null;
        }}
        onKeyDown={onTriggerKeyDown}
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
          <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5" key="panel">
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className={cn(
                content?.kind === 'services' && NAV_MEGA_SURFACE_CLASS,
                content?.kind === 'industries' && NAV_SHEET_SURFACE_CLASS,
                !content && [NAV_PANEL_SURFACE_CLASS, navPanelWidth(group)],
              )}
              exit={hidden}
              id={panelId}
              initial={hidden}
              ref={panelRef}
              transition={{ duration: reduced ? 0 : 0.38, ease: EASE }}
            >
              {content?.kind === 'services' ? (
                <SiteNavServicesPanel
                  heading={content.heading}
                  items={content.items}
                  onNavigate={onClose}
                />
              ) : content?.kind === 'industries' ? (
                <SiteNavIndustriesPanel
                  heading={content.heading}
                  items={content.items}
                  onNavigate={onClose}
                />
              ) : (
                <SiteNavPanel group={group} onNavigate={onClose} />
              )}
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}
