import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { TruncatedText } from '@/shared/ui/truncated-text';

const SHORT = 'aarav.mehta@saastemp.example';
const LONG = 'aarav.mehta.with.a.very.long.address@regional-medical-group.saastemp.example';

export function TruncatedTextSection() {
  return (
    <ComponentSection
      description="A single line of text that ends in an ellipsis when it does not fit its parent. Only then does hovering or focusing it show the full text in a Tooltip. Give the parent a width; the text takes min-w-0."
      id="truncated-text"
      title="Truncated Text"
    >
      <Example description="The text fits: no ellipsis and no tooltip." title="Fits">
        <DsCase id="TruncatedText-fits">
          <div className="w-80 text-body-base text-fg-default">
            <TruncatedText>{SHORT}</TruncatedText>
          </div>
        </DsCase>
      </Example>

      <Example
        description="The text overflows: it ends in an ellipsis. Hover it to read the whole text."
        title="Truncated"
      >
        <DsCase id="TruncatedText-truncated">
          <div className="w-80 text-body-base text-fg-default">
            <TruncatedText>{LONG}</TruncatedText>
          </div>
        </DsCase>
      </Example>

      <Example
        description="className goes on the text line, for example a secondary colour."
        title="Styled"
      >
        <DsCase id="TruncatedText-styled">
          <div className="w-60 text-body-sm">
            <TruncatedText className="text-fg-secondary">{LONG}</TruncatedText>
          </div>
        </DsCase>
      </Example>

      <Example
        description="It follows its container: the same text fits at 288 wide and is cut at 128."
        title="Resizes with the container"
      >
        {['w-72', 'w-32'].map((width) => (
          <DsCase id={`TruncatedText-${width}`} key={width}>
            <div className={`${width} text-body-base text-fg-default`}>
              <TruncatedText>{SHORT}</TruncatedText>
            </div>
          </DsCase>
        ))}
      </Example>
    </ComponentSection>
  );
}
