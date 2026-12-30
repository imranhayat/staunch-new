import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Custom theme tokens (text sizes, shadows, spacing, containers, font families) aren't known to
// tailwind-merge's defaults, so it treats `text-42` or `shadow-invalid` as a colour utility and
// silently drops a real colour class (or keeps two sizes at once) when they share a cn() call.
// Registering them under the groups they belong to keeps "later class wins" working.
// Keep these lists in step with app/shared/styles/tokens/*.css.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: [
        'control-sm',
        'control-md',
        'control-lg',
        'control-xl',
        'icon-xs',
        'icon-sm',
        'icon-md',
        'icon-lg',
        'hit-min',
        'sidebar',
        'sidebar-collapsed',
        'search',
        'search-expanded',
        'card-sm',
        'card-md',
        'card-lg',
      ],
      container: ['page', 'content', 'wide', 'extra-wide'],
    },
    classGroups: {
      'font-size': [
        {
          text: [
            'xxs',
            'body-sm',
            'body-base',
            'body-lg',
            'heading-sm',
            'heading-md',
            'heading-lg',
            'heading-xl',
            'lead',
            'display',
            'display-sm',
            'display-md',
            'display-lg',
            'display-xl',
            'display-2xl',
            'display-3xl',
            'h1',
            'h2',
            'h3',
            'h4',
            'h5',
            'h6',
            '28',
            '38',
            '42',
            '120',
            '200',
          ],
        },
      ],
      shadow: [
        {
          shadow: [
            'card',
            'pill-glass',
            'pill-glass-dark',
            'pill-knob',
            'pill-knob-dark',
            'card-hover',
            'divider-end',
            'drag',
            'float',
            'float-sm',
            'focus',
            'focus-inset',
            'focus-inset-sm',
            'glass',
            'glow',
            'halo',
            'header-hover',
            'inset-ring',
            'invalid',
            'lift',
            'lift-hover',
            'modal',
            'popup',
            'primary-glow',
            'primary-hover',
            'primary-pressed',
            'raised',
            'raised-hover',
            'ring',
            'ring-faint',
            'ring-soft',
            'soft',
            'soft-sm',
          ],
        },
      ],
      'font-family': [{ font: ['sans', 'mono', 'display', 'label', 'stat', 'body', 'heading'] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
