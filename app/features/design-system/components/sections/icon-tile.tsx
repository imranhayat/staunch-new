import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { IconTile } from '@/shared/ui/icon-tile';
import {
  CalendarIcon,
  FileTextIcon,
  FolderIcon,
  TriangleAlertIcon,
  UserIcon,
} from '@/shared/ui/icons';

export function IconTileSection() {
  return (
    <ComponentSection
      description="The tinted holder for an icon: leading visual of rows, cards, dialogs and empty states. Size 32, 36 or 44, a tone, square or circle. The icon inside scales with the tile (16 on 32 and 36, 20 on 44). The icon alone does not carry meaning: put the words next to the tile."
      id="icon-tile"
      title="Icon tile"
    >
      <Example
        description="size sm (32), md (36) and lg (44, the default). Square tiles round by size: 10, 10 and 12."
        title="Sizes"
      >
        <DsCase id="IconTile-sm-brand">
          <IconTile size="sm">
            <FileTextIcon />
          </IconTile>
        </DsCase>
        <DsCase id="IconTile-md-brand">
          <IconTile size="md">
            <FileTextIcon />
          </IconTile>
        </DsCase>
        <DsCase id="IconTile-lg-brand">
          <IconTile size="lg">
            <FileTextIcon />
          </IconTile>
        </DsCase>
      </Example>

      <Example
        description="tone brand (default), neutral, success, warning, danger and info. Kind tiles in the design file map to these: procedure is brand, order and image are info, referral and bill are success, pdf is danger."
        title="Tones"
      >
        <DsCase id="IconTile-lg-neutral">
          <IconTile tone="neutral">
            <UserIcon />
          </IconTile>
        </DsCase>
        <DsCase id="IconTile-lg-success">
          <IconTile tone="success">
            <CalendarIcon />
          </IconTile>
        </DsCase>
        <DsCase id="IconTile-lg-warning">
          <IconTile tone="warning">
            <CalendarIcon />
          </IconTile>
        </DsCase>
        <DsCase id="IconTile-lg-danger">
          <IconTile tone="danger">
            <FileTextIcon />
          </IconTile>
        </DsCase>
        <DsCase id="IconTile-lg-info">
          <IconTile tone="info">
            <FolderIcon />
          </IconTile>
        </DsCase>
      </Example>

      <Example
        description='shape="circle" is fully round. bordered draws a hairline edge instead of the neutral fill.'
        title="Circle"
      >
        <DsCase id="IconTile-circle-sm-neutral">
          <IconTile shape="circle" size="sm" tone="neutral">
            <UserIcon />
          </IconTile>
        </DsCase>
        <DsCase id="IconTile-circle-sm-brand">
          <IconTile shape="circle" size="sm">
            <UserIcon />
          </IconTile>
        </DsCase>
        <DsCase id="IconTile-circle-md-neutral-bordered">
          <IconTile bordered shape="circle" size="md" tone="neutral">
            <CalendarIcon />
          </IconTile>
        </DsCase>
        <DsCase id="IconTile-circle-md-success">
          <IconTile shape="circle" size="md" tone="success">
            <CalendarIcon />
          </IconTile>
        </DsCase>
        <DsCase id="IconTile-circle-md-danger">
          <IconTile shape="circle" size="md" tone="danger">
            <TriangleAlertIcon />
          </IconTile>
        </DsCase>
        <DsCase id="IconTile-circle-md-warning">
          <IconTile shape="circle" size="md" tone="warning">
            <TriangleAlertIcon />
          </IconTile>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
