import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shared/ui/breadcrumb';

function Crumb({ href, label }: { href: string; label: string }) {
  return (
    <>
      <BreadcrumbItem>
        <BreadcrumbLink href={href}>{label}</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
    </>
  );
}

function Current({ label }: { label: string }) {
  return (
    <BreadcrumbItem>
      <BreadcrumbPage>{label}</BreadcrumbPage>
    </BreadcrumbItem>
  );
}

export function BreadcrumbSection() {
  return (
    <ComponentSection
      description="Ancestors are fg-secondary links, the current page is fg-default and medium. Under 640px only the last two items show."
      id="breadcrumb"
      title="Breadcrumb"
    >
      <Example contentClassName="flex-col items-start" title="Trail">
        <DsCase id="Breadcrumb-basic">
          <Breadcrumb>
            <BreadcrumbList>
              <Crumb href="#/" label="Workspace" />
              <Crumb href="#/team" label="Team" />
              <Current label="Members" />
            </BreadcrumbList>
          </Breadcrumb>
        </DsCase>
        <DsCase id="Breadcrumb-two">
          <Breadcrumb>
            <BreadcrumbList>
              <Crumb href="#/" label="Workspace" />
              <Current label="Team" />
            </BreadcrumbList>
          </Breadcrumb>
        </DsCase>
      </Example>

      <Example contentClassName="flex-col items-start" title="Long labels">
        <DsCase id="Breadcrumb-long">
          <div className="w-[520px]">
            <Breadcrumb>
              <BreadcrumbList>
                <Crumb
                  href="#/"
                  label="Texas Spine Network and Associated Orthopaedic Providers Group"
                />
                <Crumb href="#/team" label="Clinics" />
                <Current label="Houston, Memorial Hermann Medical Plaza" />
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </DsCase>
      </Example>

      <Example contentClassName="flex-col items-start" title="Narrow screens">
        <DsCase id="Breadcrumb-mobile">
          <Breadcrumb>
            <BreadcrumbList>
              <Crumb href="#/" label="Workspace" />
              <Crumb href="#/team" label="Team" />
              <Crumb href="#/team/members" label="Members" />
              <Current label="Invitations" />
            </BreadcrumbList>
          </Breadcrumb>
        </DsCase>
      </Example>

      <Example contentClassName="flex-col items-start" title="Collapsed trail">
        <Breadcrumb>
          <BreadcrumbList>
            <Crumb href="#/" label="Home" />
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <Crumb href="/orders" label="Orders" />
            <Current label="Details" />
          </BreadcrumbList>
        </Breadcrumb>
      </Example>
    </ComponentSection>
  );
}
