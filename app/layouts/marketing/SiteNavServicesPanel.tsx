import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight';
import { ArrowUpRightIcon } from '@phosphor-icons/react/ArrowUpRight';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router';

import { cn } from '@/shared/lib/utils';
import type { NavServiceItem } from '@/shared/site';
import { externalLinkProps, SiteIcon } from '@/shared/site';
import { useReducedMotion } from '@/shared/ui/motion';

import { moveNavFocus, NAV_ITEM_ATTR } from './nav-panel-focus';

interface SiteNavServicesPanelProps {
  heading: string;
  items: readonly NavServiceItem[];
  onNavigate: () => void;
}

const FOCUS_CLASS = 'outline-none focus-visible:[box-shadow:var(--shadow-focus)]';

/** Dark mega panel: the service list on the left, a preview of the active service on the right. */
export function SiteNavServicesPanel({ heading, items, onNavigate }: SiteNavServicesPanelProps) {
  const reduced = useReducedMotion();
  const { pathname } = useLocation();
  const currentIndex = items.findIndex((item) => item.href === pathname);
  const [active, setActive] = useState(Math.max(currentIndex, 0));
  const current = items[active] ?? items[0];
  if (!current) return null;

  return (
    <div
      role="presentation"
      className="grid grid-cols-[--spacing(95)_1fr] gap-2.5"
      onKeyDown={(event) => moveNavFocus(event, 'vertical')}
    >
      <ul aria-label={heading} className="flex flex-col gap-1 p-1">
        {items.map((item, index) => (
          <motion.li
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: reduced ? 0 : 8 }}
            key={item.href}
            transition={{ delay: reduced ? 0 : 0.07 + index * 0.045, duration: reduced ? 0 : 0.4 }}
          >
            <Link
              prefetch="intent"
              className={cn(
                'group flex items-center gap-3 rounded-2xl border border-transparent p-3 transition-colors duration-base ease-standard',
                FOCUS_CLASS,
                index === active && 'border-white-a10 bg-white-a05',
              )}
              aria-current={index === currentIndex ? 'page' : undefined}
              to={item.href}
              onClick={onNavigate}
              onFocus={() => setActive(index)}
              onPointerEnter={() => setActive(index)}
              {...externalLinkProps(item.external)}
              {...{ [NAV_ITEM_ATTR]: '' }}
            >
              <span
                className={cn(
                  'flex size-11 shrink-0 items-center justify-center rounded-xl border border-white-a10 bg-white-a05 text-white-a70 transition-colors duration-base ease-standard',
                  (index === active || index === currentIndex) &&
                    'bg-primary-a20 text-primary-light',
                )}
              >
                {item.icon ? <SiteIcon icon={item.icon} /> : null}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-display text-body-lg font-medium text-white">
                  {item.label}
                </span>
                <span className="text-body-base text-white-a50">{item.description}</span>
              </span>
              <ArrowRightIcon
                aria-hidden
                className={cn(
                  'shrink-0 text-primary-light transition duration-base ease-standard',
                  index === active ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0',
                )}
                size={16}
                weight="bold"
              />
            </Link>
          </motion.li>
        ))}
      </ul>
      <Link
        prefetch="intent"
        className={cn(
          'group relative flex min-h-100 flex-col justify-end overflow-hidden rounded-2xl bg-neutral-1850',
          FOCUS_CLASS,
        )}
        aria-hidden
        data-testid="nav-preview"
        to={current.href}
        onClick={onNavigate}
        tabIndex={-1}
        {...externalLinkProps(current.external)}
      >
        {items.map((item, index) => (
          <img
            alt={index === active ? item.image.alt : ''}
            className={cn(
              'absolute inset-0 size-full object-cover object-top transition-opacity duration-slow ease-standard',
              index === active ? 'opacity-100' : 'opacity-0',
            )}
            height={item.image.height}
            key={item.href}
            loading="lazy"
            src={item.image.src}
            width={item.image.width}
          />
        ))}
        <span
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-neutral-1850 via-neutral-1850/70 via-45% to-transparent"
        />
        <motion.span
          animate={{ opacity: 1, y: 0 }}
          className="relative flex items-end justify-between gap-6 p-7"
          initial={{ opacity: 0, y: reduced ? 0 : 8 }}
          key={current.href}
          transition={{ duration: reduced ? 0 : 0.35 }}
        >
          <span className="flex min-w-0 flex-col gap-2">
            <span className="font-label text-body-sm text-primary-light uppercase">{heading}</span>
            <span className="font-display text-heading-lg font-medium text-white">
              {current.label}
            </span>
            <span className="text-body-base text-white-a70">{current.blurb}</span>
            <span className="mt-1 flex flex-wrap gap-2">
              {current.tags.map((tag) => (
                <span
                  className="rounded-full border border-white-a10 bg-white-a05 px-3 py-1 text-body-sm text-white-a70"
                  key={tag}
                >
                  {tag}
                </span>
              ))}
            </span>
          </span>
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-primary-glow transition-transform duration-base ease-standard group-hover:scale-105">
            <ArrowUpRightIcon aria-hidden size={20} weight="bold" />
          </span>
        </motion.span>
      </Link>
    </div>
  );
}
