import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Named type-scale tokens (text-label-lg, text-body-base, ...) aren't recognized
// by tailwind-merge's default font-size matcher, so it falls back to treating them
// as text-color utilities -- silently dropping a real color class like
// text-fg-default when both appear in the same cn() call. Registering them under
// the font-size group keeps that conflict resolution (later size wins) without
// colliding with color utilities.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'display',
            'heading-lg',
            'heading-md',
            'heading-sm',
            'label-13',
            'body-13',
            'badge',
            'body-lg',
            'body-base',
            'body-sm',
            'label-lg',
            'label-base',
            'label-sm',
            'overline',
            'code',
            'site-hero',
            'site-hero-sm',
            'site-display',
            'site-display-sm',
            'site-heading-lg',
            'site-heading-md',
            'site-heading-sm',
            'site-body-lg',
            'site-body',
            'site-lead',
            'site-label',
            'site-label-sm',
            'site-stat',
            'site-ai-btn',
            'site-ai-caps-body',
            'site-ai-caps-index',
            'site-ai-caps-title-sm',
            'site-ai-hero',
            'site-ai-hero-sm',
            'site-ai-opp-10p5',
            'site-ai-opp-11p7',
            'site-ai-opp-12',
            'site-ai-opp-12p5',
            'site-ai-opp-13',
            'site-ai-opp-13p7',
            'site-ai-opp-14',
            'site-ai-opp-14p5',
            'site-ai-opp-15',
            'site-ai-opp-17',
            'site-ai-opp-18p5',
            'site-ai-opp-19',
            'site-ai-opp-21',
            'site-ai-opp-25',
            'site-ai-opp-desc',
            'site-ai-opp-mono',
            'site-ai-stat-caption',
            'site-ai-stat-figure',
            'site-ai-stat-heading',
            'site-ai-stat-heading-md',
            'site-ai-stat-heading-sm',
            'site-ai-stat-index',
            'site-ai-stat-title',
            'site-ai-sub',
            'site-ai-tab',
            'site-ai-tab-copy',
          ],
        },
      ],
      'font-family': [
        {
          font: [
            'body',
            'heading',
            'site-heading',
            'site-mono',
            'site-stat',
            'site-stat-narrow',
            'site-cta',
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
