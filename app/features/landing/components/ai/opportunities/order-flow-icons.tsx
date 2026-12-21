import type { SVGProps } from 'react';

const BASE = {
  'aria-hidden': true,
  className: 'size-8',
  fill: 'none',
  stroke: 'currentColor',
  viewBox: '0 0 32 32',
} satisfies SVGProps<SVGSVGElement>;

export function StorefrontGlyph() {
  return (
    <svg {...BASE}>
      <path
        d="M4 12L6 5.33333H26L28 12"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
      />
      <path
        d="M5.33333 12V26.6667H26.6667V12"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
      />
      <path
        d="M4 12C4 13.0609 4.42143 14.0783 5.17157 14.8284C5.92172 15.5786 6.93913 16 8 16C9.06087 16 10.0783 15.5786 10.8284 14.8284C11.5786 14.0783 12 13.0609 12 12C12 13.0609 12.4214 14.0783 13.1716 14.8284C13.9217 15.5786 14.9391 16 16 16C17.0609 16 18.0783 15.5786 18.8284 14.8284C19.5786 14.0783 20 13.0609 20 12C20 13.0609 20.4214 14.0783 21.1716 14.8284C21.9217 15.5786 22.9391 16 24 16C25.0609 16 26.0783 15.5786 26.8284 14.8284C27.5786 14.0783 28 13.0609 28 12"
        strokeLinecap="round"
        strokeWidth="2.4"
      />
      <path d="M13.3333 26.6667V20H18.6667V26.6667" strokeLinejoin="round" strokeWidth="2.4" />
    </svg>
  );
}

export function UserGearGlyph() {
  return (
    <svg {...BASE}>
      <path
        d="M16.8 10.6667C16.8 13.3176 14.651 15.4667 12 15.4667C9.34903 15.4667 7.2 13.3176 7.2 10.6667C7.2 8.0157 9.34903 5.86667 12 5.86667C14.651 5.86667 16.8 8.0157 16.8 10.6667Z"
        strokeWidth="2.4"
      />
      <path
        d="M3.33333 26.6667V25.3333C3.33333 23.3884 4.10595 21.5231 5.48122 20.1479C6.85648 18.7726 8.72175 18 10.6667 18H13.3333"
        strokeLinecap="round"
        strokeWidth="2.4"
      />
      <path
        d="M26.5333 22.6667C26.5333 24.434 25.1006 25.8667 23.3333 25.8667C21.566 25.8667 20.1333 24.434 20.1333 22.6667C20.1333 20.8994 21.566 19.4667 23.3333 19.4667C25.1006 19.4667 26.5333 20.8994 26.5333 22.6667Z"
        strokeWidth="2.4"
      />
      <path
        d="M23.3333 17.0667V18.9333M23.3333 26.4V28.2667M18.4 22.6667H20.2667M26.4 22.6667H28.2667M19.8667 19.2L21.2 20.5333M25.4667 24.8L26.8 26.1333M19.8667 26.1333L21.2 24.8M25.4667 20.5333L26.8 19.2"
        strokeLinecap="round"
        strokeWidth="2.13333"
      />
    </svg>
  );
}

export function CheckCircleGlyph() {
  return (
    <svg {...BASE}>
      <path
        d="M28 16C28 22.6274 22.6274 28 16 28C9.37258 28 4 22.6274 4 16C4 9.37258 9.37258 4 16 4C22.6274 4 28 9.37258 28 16Z"
        strokeWidth="2.4"
      />
      <path
        d="M10.4 16.5333L14.4 20.5333L21.6 12.5333"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.53333"
      />
    </svg>
  );
}

export function ArrowHead({ className }: { className?: string }) {
  return (
    <svg aria-hidden className={className} fill="none" stroke="currentColor" viewBox="0 0 12 12">
      <path
        d="M3 1.5L7.5 6L3 10.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}
