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
      className={`mx-auto flex h-12 w-93 items-center justify-between rounded-2xl border border-white-a10 bg-white-a06 px-3.5 font-display blur-2xs ${opacity}`}
    >
      <span className="flex items-center gap-2.5 text-body-base font-medium text-fg-inverse/80">
        {icon}
        {label}
      </span>
      <span className="text-body-base text-fg-inverse/50">{value}</span>
    </div>
  );
}

function SignAndSend() {
  return (
    <div className="relative mx-auto flex h-17 w-98 items-center justify-between overflow-hidden rounded-xl border border-white-a14 bg-neutral-1850 pr-3.5 pl-5 font-display">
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
        className="absolute inset-0 bg-gradient-to-r from-neutral-1850/90 via-neutral-1850/40 to-transparent"
      />
      <span className="relative text-body-lg font-medium text-fg-inverse">
        {SOAP_NOTE.actions.signAndSend}
      </span>
      <span className="relative flex size-control-md items-center justify-center rounded-full border border-white-a20 bg-white-a10">
        <CaretRightIcon aria-hidden className="size-icon-md" weight="bold" />
      </span>
    </div>
  );
}

function SoapStack() {
  const { aiReport, recording } = SOAP_NOTE.actions;
  return (
    <div className="flex size-full flex-col gap-2.5">
      <GhostCard
        icon={<PulseIcon aria-hidden className="size-icon-md" weight="regular" />}
        label={recording.label}
        opacity="opacity-40"
        value={recording.value}
      />
      <div className="mx-auto h-98 w-full">
        <SoapPanel />
      </div>
      <SignAndSend />
      <GhostCard
        icon={<SparkleIcon aria-hidden className="size-icon-md" weight="regular" />}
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
