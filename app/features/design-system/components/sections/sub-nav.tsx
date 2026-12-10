import { NavLink } from 'react-router';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { LockIcon, ShieldCheckIcon, UserIcon } from '@/shared/ui/icons';
import { SubNav, SubNavHeading, SubNavItem } from '@/shared/ui/sub-nav';

export function SubNavSection() {
  return (
    <ComponentSection
      description="Vertical navigation for one area of the product, for example account settings. The current page has aria-current page, a tinted row and an accent icon. Links are plain anchors, or a router link through asChild."
      id="sub-nav"
      title="Sub navigation"
    >
      <Example
        contentClassName="block w-full"
        description="Heading, then links with a glyph. The second link is the current page."
        title="Default"
      >
        <DsCase id="SubNav-default">
          <div className="w-[260px]">
            <SubNav aria-label="Settings">
              <SubNavHeading>Your account</SubNavHeading>
              <SubNavItem href="/design-system" icon={<UserIcon />}>
                Profile
              </SubNavItem>
              <SubNavItem current href="/design-system" icon={<LockIcon />}>
                Change password
              </SubNavItem>
              <SubNavItem href="/design-system" icon={<ShieldCheckIcon />}>
                Two-step verification
              </SubNavItem>
            </SubNav>
          </div>
        </DsCase>
      </Example>

      <Example contentClassName="block w-full" description="Without icons." title="Plain">
        <DsCase id="SubNav-plain">
          <div className="w-[260px]">
            <SubNav aria-label="Billing">
              <SubNavItem current href="/design-system">
                Invoices
              </SubNavItem>
              <SubNavItem href="/design-system">Payment methods</SubNavItem>
              <SubNavItem href="/design-system">Tax details</SubNavItem>
            </SubNav>
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="block w-full"
        description="aria-disabled takes the link out of pointer use and mutes the text."
        title="Disabled"
      >
        <div className="w-[260px]">
          <SubNav aria-label="Billing, disabled">
            <SubNavItem href="/design-system">Invoices</SubNavItem>
            <SubNavItem aria-disabled href="/design-system">
              Tax details
            </SubNavItem>
          </SubNav>
        </div>
      </Example>

      <Example
        contentClassName="block w-full"
        description="asChild renders the router's NavLink as the link; the router sets aria-current on the active route."
        title="Router link"
      >
        <div className="w-[260px]">
          <SubNav aria-label="Design system">
            <SubNavItem asChild icon={<UserIcon />}>
              <NavLink to="/design-system">Design system</NavLink>
            </SubNavItem>
          </SubNav>
        </div>
      </Example>
    </ComponentSection>
  );
}
