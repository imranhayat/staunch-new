import type { MobilePlatform } from '../../../mobile-content';

/** The phone's own status bar, drawn over the screenshot. It takes the screen's text colour and scales with the glass (cqw). */
export function StatusBar({
  className,
  platform,
}: {
  className?: string;
  platform: MobilePlatform;
}) {
  if (platform === 'ios') {
    return (
      <span aria-hidden className={`mobile-status mobile-status-ios ${className ?? ''}`}>
        <b>9:41</b>
        <i />
        <span>
          <svg style={{ width: '4.6cqw' }} viewBox="0 0 18 12">
            <rect height="4" rx="1" width="3" y="8" />
            <rect height="6.5" rx="1" width="3" x="5" y="5.5" />
            <rect height="9" rx="1" width="3" x="10" y="3" />
            <rect height="12" rx="1" width="3" x="15" />
          </svg>
          <svg style={{ width: '4.1cqw' }} viewBox="0 0 16 12">
            <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.3-1.3C13.4 1.4 10.8.3 8 .3S2.6 1.4.7 3.3L2 4.6c1.6-1.5 3.7-2.4 6-2.4zm0 3.6c1.3 0 2.5.5 3.4 1.4l1.3-1.3C11.5 4.7 9.8 4 8 4s-3.5.7-4.7 1.9l1.3 1.3C5.5 6.3 6.7 5.8 8 5.8zm0 3.6c-.6 0-1.2.2-1.6.6L8 11.7 9.6 10c-.4-.4-1-.6-1.6-.6z" />
          </svg>
          <svg style={{ width: '6.6cqw' }} viewBox="0 0 27 13">
            <rect
              fill="none"
              height="12"
              opacity=".4"
              rx="3.8"
              stroke="currentColor"
              width="23"
              x=".5"
              y=".5"
            />
            <rect height="9" rx="2.5" width="20" x="2" y="2" />
            <path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" opacity=".45" />
          </svg>
        </span>
      </span>
    );
  }

  return (
    <span aria-hidden className={`mobile-status mobile-status-and ${className ?? ''}`}>
      <b>08:00</b>
      <span>
        <svg style={{ width: '3.6cqw' }} viewBox="0 0 12 11">
          <rect height="3" rx=".4" width="1.8" y="8" />
          <rect height="5.5" rx=".4" width="1.8" x="3.4" y="5.5" />
          <rect height="8" rx=".4" width="1.8" x="6.8" y="3" />
          <rect height="11" rx=".4" width="1.8" x="10.2" />
        </svg>
        <svg style={{ width: '4.3cqw' }} viewBox="0 0 14 11">
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5">
            <path d="M1 3.8a8.6 8.6 0 0112 0M3.3 6.4a5.3 5.3 0 017.4 0" />
          </g>
          <circle cx="7" cy="9.3" r="1.4" />
        </svg>
        <svg style={{ width: '6cqw' }} viewBox="0 0 21 11">
          <rect
            fill="none"
            height="9.8"
            rx="2.4"
            stroke="currentColor"
            strokeWidth="1.2"
            width="17.8"
            x=".6"
            y=".6"
          />
          <rect height="5.8" rx=".8" width="11" x="2.6" y="2.6" />
          <path d="M19.6 3.6h.4a1 1 0 011 1v1.8a1 1 0 01-1 1h-.4z" />
        </svg>
      </span>
    </span>
  );
}
