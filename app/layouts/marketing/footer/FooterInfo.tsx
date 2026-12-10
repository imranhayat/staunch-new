import { FacebookLogoIcon } from '@phosphor-icons/react/FacebookLogo';
import { InstagramLogoIcon } from '@phosphor-icons/react/InstagramLogo';
import { LinkedinLogoIcon } from '@phosphor-icons/react/LinkedinLogo';
import { YoutubeLogoIcon } from '@phosphor-icons/react/YoutubeLogo';

import { FOOTER_COPY, FOOTER_LINKS, SOCIAL_LINKS } from './footer-content';

const socialIcons = {
  facebook: FacebookLogoIcon,
  instagram: InstagramLogoIcon,
  linkedin: LinkedinLogoIcon,
  youtube: YoutubeLogoIcon,
} as const;

const labelClass = 'text-site-body-lg font-medium';

export function FooterInfo() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <p className={labelClass}>{FOOTER_COPY.followLabel}</p>
        <ul className="flex gap-3">
          {SOCIAL_LINKS.map((social) => {
            const Icon = socialIcons[social.name];

            return (
              <li key={social.name}>
                <a
                  aria-label={social.label}
                  className="flex size-12 items-center justify-center rounded-full bg-site-glass-20 text-fg-inverse outline-none transition-colors duration-base ease-standard hover:bg-site-social focus-visible:[box-shadow:var(--shadow-focus)] motion-reduce:transition-none"
                  href={social.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  <Icon aria-hidden size={24} weight="regular" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex flex-col gap-2">
        <p className={labelClass}>{FOOTER_COPY.addressLabel}</p>
        <address className="text-site-body font-medium text-site-text-light not-italic">
          {FOOTER_COPY.address.map((line) => (
            <span className="block" key={line}>
              {line}
            </span>
          ))}
        </address>
      </div>
      <nav aria-label="Footer" className="flex flex-col gap-2">
        <p className={labelClass}>{FOOTER_COPY.linksLabel}</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <li key={link.href}>
              <a
                className="rounded-xs font-site-mono text-site-label-sm font-medium text-site-text-light uppercase outline-none transition-colors duration-base ease-standard underline decoration-transparent underline-offset-4 hover:text-fg-inverse hover:decoration-current focus-visible:[box-shadow:var(--shadow-focus)] motion-reduce:transition-none"
                href={link.href}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
