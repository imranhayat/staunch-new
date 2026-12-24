import { NuqsAdapter } from 'nuqs/adapters/react-router/v8';
import { useState } from 'react';

import { scrollbarClass } from '@/shared/lib/scrollbar';
import { APP_NAME } from '@/shared/ui/brand-logo';
import { ThemeToggle } from '@/shared/ui/theme-toggle';
import { Toaster } from '@/shared/ui/toast';
import { Typography } from '@/shared/ui/Typography';

import { DsStageContext } from './components/DsCase';
import { AccordionSection } from './components/sections/accordion';
import { AlertSection } from './components/sections/alert';
import { AspectRatioSection } from './components/sections/aspect-ratio';
import { AvatarSection } from './components/sections/avatar';
import { AvatarGroupSection } from './components/sections/avatar-group';
import { BadgeSection } from './components/sections/badge';
import { BannerSection } from './components/sections/banner';
import { BarListSection } from './components/sections/bar-list';
import { BreadcrumbSection } from './components/sections/breadcrumb';
import { ButtonSection } from './components/sections/button';
import { ButtonSiteSection } from './components/sections/button-site';
import { CalendarGridSection } from './components/sections/calendar-grid';
import { CardSection } from './components/sections/card';
import { CarouselSection } from './components/sections/carousel';
import { CaseStudyHeroSection } from './components/sections/case-study-hero';
import { CaseStudyMotionSection } from './components/sections/case-study-motion';
import { CaseStudyStorySection } from './components/sections/case-study-story';
import { ChartSection } from './components/sections/chart';
import { CheckboxSection } from './components/sections/checkbox';
import { ChipSection } from './components/sections/chip';
import { ChoiceCardSection } from './components/sections/choice-card';
import { ChoiceListSection } from './components/sections/choice-list';
import { CollapsibleSection } from './components/sections/collapsible';
import { ColorsSection } from './components/sections/colors';
import { ComboboxDemo } from './components/sections/combobox';
import { CommandSection } from './components/sections/command';
import { ContextMenuSection } from './components/sections/context-menu';
import { CopyInputSection } from './components/sections/copy-input';
import { CountrySelectSection } from './components/sections/country-select';
import { DatePickerSection } from './components/sections/date-picker';
import { DateTileSection } from './components/sections/date-tile';
import { DetailPanelSection } from './components/sections/detail-panel';
import { DialogDemo } from './components/sections/dialog';
import { DividerSection } from './components/sections/divider';
import { DrawerDemo } from './components/sections/drawer';
import { DropdownSection } from './components/sections/dropdown';
import { DropdownMenuDemo } from './components/sections/dropdown-menu';
import { EmptyStateSection } from './components/sections/empty-state';
import { EventChipSection } from './components/sections/event-chip';
import { FieldSection } from './components/sections/field';
import { FileUploaderSection } from './components/sections/file-uploader';
import { FormPageHeaderSection } from './components/sections/form-page-header';
import { GroupContainerSection } from './components/sections/group-container';
import { HoverCardSection } from './components/sections/hover-card';
import { IconTileSection } from './components/sections/icon-tile';
import { ImageUploaderSection } from './components/sections/image-uploader';
import { InputSection } from './components/sections/input';
import { InputClearSection } from './components/sections/input-clear';
import { InputHelperSection } from './components/sections/input-helper';
import { KbdSection } from './components/sections/kbd';
import { KeyValueListSection } from './components/sections/key-value-list';
import { LabelSection } from './components/sections/label';
import { ListSection } from './components/sections/list';
import { MotionSection } from './components/sections/motion';
import { MotionButtonTextSection } from './components/sections/motion-button-text';
import { MotionGlSection } from './components/sections/motion-gl';
import { MotionLoopSection } from './components/sections/motion-loop';
import { MotionMediaSection } from './components/sections/motion-media';
import { MotionPointerSection } from './components/sections/motion-pointer';
import { MotionRevealSection } from './components/sections/motion-reveal';
import { MotionScrollSection } from './components/sections/motion-scroll';
import { MultiSelectDemo } from './components/sections/multi-select';
import { OtpSection } from './components/sections/otp';
import { PaginationSection } from './components/sections/pagination';
import { PasswordRulesSection } from './components/sections/password-rules';
import { PhoneInputSection } from './components/sections/phone-input';
import { PopoverSection } from './components/sections/popover';
import { ProgressSection } from './components/sections/progress';
import { ProgressCircleSection } from './components/sections/progress-circle';
import { RadioSection } from './components/sections/radio';
import { ResizableSection } from './components/sections/resizable';
import { ScrollAreaSection } from './components/sections/scroll-area';
import { SearchSection } from './components/sections/search';
import { SegmentedDemo } from './components/sections/segmented';
import { SeparatorSection } from './components/sections/separator';
import { SheetSection } from './components/sections/sheet';
import { SidebarSection } from './components/sections/sidebar';
import { SiteSectionsSection } from './components/sections/site-sections';
import { SkeletonSection } from './components/sections/skeleton';
import { SliderSection } from './components/sections/slider';
import { SortableSection } from './components/sections/sortable';
import { StatSection } from './components/sections/stat';
import { StatIconSection } from './components/sections/stat-icon';
import { StatusDotsSection } from './components/sections/status-dots';
import { StepperSection } from './components/sections/stepper';
import { SubNavSection } from './components/sections/sub-nav';
import { SummaryCardSection } from './components/sections/summary-card';
import { SwitchSection } from './components/sections/switch-section';
import { TabCountSection } from './components/sections/tab-count';
import { TabRowSection } from './components/sections/tab-row';
import { TableSection } from './components/sections/table';
import { TabsDemo } from './components/sections/tabs';
import { TagSection } from './components/sections/tag';
import { TextareaSection } from './components/sections/textarea';
import { TimeRangePickerSection } from './components/sections/time-range-picker';
import { TimelineSection } from './components/sections/timeline';
import { ToastSection } from './components/sections/toast';
import { ToggleSection } from './components/sections/toggle';
import { ToggleGroupSection } from './components/sections/toggle-group';
import { TokenSections } from './components/sections/tokens';
import { TooltipSection } from './components/sections/tooltip';
import { TreeSection } from './components/sections/tree';
import { TruncatedTextSection } from './components/sections/truncated-text';
import { TypographySection } from './components/sections/typography';
import { SidebarNav } from './components/SidebarNav';
import { useIsolatedCase } from './dsCaseStore';

export function DesignSystemPage() {
  const isolated = useIsolatedCase();
  const [stage, setStage] = useState<HTMLElement | null>(null);

  return (
    <NuqsAdapter>
      <DsStageContext value={stage}>
        {isolated === null ? null : (
          <div className="min-h-screen bg-bg-surface p-6" id="ds-stage" ref={setStage} />
        )}
        <div hidden={isolated !== null}>
          <DesignSystemSections />
        </div>
      </DsStageContext>
      <div data-inert-ignore>
        <Toaster />
      </div>
    </NuqsAdapter>
  );
}

function DesignSystemSections() {
  return (
    <div className="min-h-screen bg-bg-canvas text-fg-default">
      <div className="mx-auto flex w-full max-w-extra-wide flex-1 gap-10 px-6 py-10 lg:px-10">
        <aside className="hidden w-56 shrink-0 lg:block">
          <div
            className={[
              'sticky top-10 max-h-[calc(100vh-(--spacing(20)))] overflow-y-auto pb-10',
              scrollbarClass,
            ].join(' ')}
          >
            <SidebarNav />
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="flex flex-wrap items-start justify-between gap-4 pb-10">
            <div className="space-y-2">
              <Typography as="h1" variant="h4">
                Design System
              </Typography>
              <Typography variant="body3" className="max-w-2xl text-fg-secondary">
                {APP_NAME} components, rendered with their variants, sizes, and states for visual
                QA.
              </Typography>
            </div>
            <ThemeToggle />
          </header>

          <TypographySection />
          <ColorsSection />
          <TokenSections />
          <AvatarSection />
          <AvatarGroupSection />
          <BadgeSection />
          <ChipSection />
          <TagSection />
          <IconTileSection />
          <StatusDotsSection />
          <DateTileSection />
          <DividerSection />
          <SeparatorSection />
          <EmptyStateSection />
          <SkeletonSection />
          <MotionSection />
          <MotionButtonTextSection />
          <MotionRevealSection />
          <MotionLoopSection />
          <MotionMediaSection />
          <MotionScrollSection />
          <MotionPointerSection />
          <CaseStudyMotionSection />
          <CaseStudyHeroSection />
          <CaseStudyStorySection />
          <SiteSectionsSection />
          <MotionGlSection />
          <AccordionSection />
          <CollapsibleSection />
          <AlertSection />
          <BannerSection />
          <ButtonSection />
          <ButtonSiteSection />
          <ToggleSection />
          <ToggleGroupSection />
          <LabelSection />
          <InputSection />
          <FieldSection />
          <InputClearSection />
          <InputHelperSection />
          <PasswordRulesSection />
          <CopyInputSection />
          <SearchSection />
          <PhoneInputSection />
          <CountrySelectSection />
          <OtpSection />
          <TextareaSection />
          <KbdSection />
          <FileUploaderSection />
          <ImageUploaderSection />
          <DatePickerSection />
          <TimeRangePickerSection />
          <CalendarGridSection />
          <EventChipSection />
          <CheckboxSection />
          <RadioSection />
          <SwitchSection />
          <SliderSection />
          <ProgressSection />
          <ProgressCircleSection />
          <StepperSection />
          <TimelineSection />
          <DropdownSection />
          <DropdownMenuDemo />
          <ContextMenuSection />
          <ComboboxDemo />
          <CommandSection />
          <MultiSelectDemo />
          <SegmentedDemo />
          <TabsDemo />
          <TabCountSection />
          <TabRowSection />
          <SubNavSection />
          <BreadcrumbSection />
          <PaginationSection />
          <CardSection />
          <SummaryCardSection />
          <StatSection />
          <StatIconSection />
          <BarListSection />
          <KeyValueListSection />
          <ChoiceCardSection />
          <ChoiceListSection />
          <AspectRatioSection />
          <ScrollAreaSection />
          <ResizableSection />
          <PopoverSection />
          <HoverCardSection />
          <DialogDemo />
          <DrawerDemo />
          <SheetSection />
          <ToastSection />
          <TooltipSection />
          <TruncatedTextSection />
          <CarouselSection />
          <ChartSection />
          <TableSection />
          <SortableSection />
          <TreeSection />
          <ListSection />
          <DetailPanelSection />
          <FormPageHeaderSection />
          <GroupContainerSection />
          <SidebarSection />
        </main>
      </div>
    </div>
  );
}
