import { CaretRightIcon } from '@phosphor-icons/react/CaretRight';
import { PulseIcon } from '@phosphor-icons/react/Pulse';
import { SparkleIcon } from '@phosphor-icons/react/Sparkle';
import type { ReactNode } from 'react';

import {
  OPPORTUNITY_DESCRIPTIONS,
  OPPORTUNITY_TITLES,
  SOAP_NOTE,
} from '../../../ai-opportunities-content';
import { OpportunityCard } from './OpportunityCard';
import { ScaledStage } from './ScaledStage';
import { SoapPanel } from './SoapPanel';

const SIGN_AND_SEND_IMAGE = '/images/ai/opps-soap-sign-send.webp';

function GhostCard({
  icon,
  label,
  opacity,
  value,
}: {
  icon: ReactNode;
  label: string;
  opacity: string;
  value: string;
}) {
  return (
    <div
      aria-hidden
      className={`mx-auto flex h-12 w-[371px] items-center justify-between rounded-2xl border border-site-glass-stroke bg-site-ai-opp-chip px-[13px] font-site-heading blur-site-ai-opp-near ${opacity}`}
    >
      <span className="flex items-center gap-2.5 text-site-ai-opp-15 font-medium text-fg-inverse/80">
        {icon}
        {label}
      </span>
      <span className="text-site-ai-opp-14 text-fg-inverse/50">{value}</span>
    </div>
  );
}

function SignAndSend() {
  return (
    <div className="relative mx-auto flex h-[68px] w-[392px] items-center justify-between overflow-hidden rounded-[18px] border border-site-ai-opp-panel-stroke bg-site-ai-opp-ink pr-3.5 pl-5 font-site-heading">
      <img
        alt=""
        className="absolute inset-0 size-full object-cover"
        height={320}
        loading="lazy"
        src={SIGN_AND_SEND_IMAGE}
        width={960}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-site-ai-opp-ink/90 via-site-ai-opp-ink/40 to-transparent"
      />
      <span className="relative text-site-ai-opp-17 font-medium text-fg-inverse">
        {SOAP_NOTE.actions.signAndSend}
      </span>
      <span className="relative flex size-[38px] items-center justify-center rounded-full border border-site-ai-opp-pill-stroke bg-site-ai-opp-pill">
        <CaretRightIcon aria-hidden className="size-[18px]" weight="bold" />
      </span>
    </div>
  );
}

function SoapStack() {
  const { aiReport, recording } = SOAP_NOTE.actions;
  return (
    <div className="flex size-full flex-col gap-2.5">
      <GhostCard
        icon={<PulseIcon aria-hidden className="size-[18px]" weight="regular" />}
        label={recording.label}
        opacity="opacity-40"
        value={recording.value}
      />
      <div className="mx-auto h-[392px] w-full">
        <SoapPanel />
      </div>
      <SignAndSend />
      <GhostCard
        icon={<SparkleIcon aria-hidden className="size-[18px]" weight="regular" />}
        label={aiReport.label}
        opacity="opacity-25"
        value={aiReport.value}
      />
    </div>
  );
}

export function SoapCard({ delay }: { delay?: number }) {
  return (
    <OpportunityCard
      delay={delay}
      description={OPPORTUNITY_DESCRIPTIONS.soap}
      shape="soap"
      title={OPPORTUNITY_TITLES.soap}
      visual={
        <ScaledStage className="w-[76.39cqw]" height={586} width={412.5}>
          <SoapStack />
        </ScaledStage>
      }
    />
  );
}
