import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Link } from '@/shared/ui/link';
import { Otp } from '@/shared/ui/otp';

const WIDTH = 'w-[360px] max-w-full';
const RESEND_ROW = 'text-center font-body text-body-sm text-fg-secondary';

function ResendActive() {
  return (
    <p className={RESEND_ROW}>
      Didn&apos;t get a code? <Link href="#resend">Resend code</Link>
    </p>
  );
}

export function OtpSection() {
  return (
    <ComponentSection
      description="Six single-digit boxes in two groups of three with a minus between. One message under the boxes, centred: an error with its icon. Resend and the submit button belong to the form."
      id="otp"
      title="OTP"
    >
      <Example title="States">
        <DsCase id="OtpInput-empty">
          <Otp className={WIDTH} />
        </DsCase>
        <DsCase id="OtpInput-partial">
          <Otp className={WIDTH} value="48" />
        </DsCase>
        <DsCase id="OtpInput-filled">
          <Otp className={WIDTH} value="482915" />
        </DsCase>
        <DsCase id="OtpInput-disabled">
          <Otp className={WIDTH} disabled value="482915" />
        </DsCase>
        <DsCase id="OtpInput-error">
          <div className={`${WIDTH} flex flex-col gap-3`}>
            <Otp error helperText="That code is incorrect. Try again." value="482915" />
            <ResendActive />
          </div>
        </DsCase>
      </Example>

      <Example description="Resend sits under the boxes, active or counting down." title="Resend">
        <DsCase id="OtpInput-resend-active">
          <div className={`${WIDTH} flex flex-col gap-3`}>
            <Otp value="482916" />
            <ResendActive />
          </div>
        </DsCase>
        <DsCase id="OtpInput-resend-cooldown">
          <div className={`${WIDTH} flex flex-col gap-3`}>
            <Otp />
            <p className={RESEND_ROW}>
              Didn&apos;t get a code?{' '}
              <span className="text-fg-muted [font-variant-numeric:tabular-nums]" role="timer">
                Resend code in 1:00
              </span>
            </p>
          </div>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
