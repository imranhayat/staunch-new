import { IconPop } from '@/shared/motion/button';
import { SiteIcon, UI_ICONS } from '@/shared/site';

import { FOOTER_COPY, SOCIAL_LINKS } from './footer-content';
import { FooterNavLinks } from './FooterNavLinks';

const socialIcons = {
  facebook: UI_ICONS.facebook,
  instagram: UI_ICONS.instagram,
  linkedin: UI_ICONS.linkedin,
  youtube: UI_ICONS.youtube,
} as const;

const labelClass = 'text-site-body-lg font-medium';

export function FooterInfo() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <p className={labelClass}>{FOOTER_COPY.followLabel}</p>
        <ul className="flex gap-3">
          {SOCIAL_LINKS.map((social) => {
            const icon = socialIcons[social.name];

            return (
              <li key={social.name}>
                <IconPop
                  aria-label={social.label}
                  className="flex size-12 items-center justify-center rounded-full bg-site-glass-20 text-fg-inverse outline-none focus-visible:[box-shadow:var(--shadow-focus)]"
                  href={social.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <SiteIcon icon={icon} />
                </IconPop>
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
      <FooterNavLinks label={FOOTER_COPY.linksLabel} />
    </div>
  );
}
