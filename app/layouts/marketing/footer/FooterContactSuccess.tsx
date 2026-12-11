import { CheckCircleIcon } from '@phosphor-icons/react/CheckCircle';
import { useEffect, useRef } from 'react';

import { RollButton } from '@/shared/motion/button';

import { FORM_COPY } from './footer-content';

interface FooterContactSuccessProps {
  name: string;
  onReset: () => void;
}

export function FooterContactSuccess({ name, onReset }: FooterContactSuccessProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <div
      className="flex min-h-[420px] flex-col items-start justify-center gap-4 p-8 outline-none"
      ref={ref}
      role="status"
      tabIndex={-1}
    >
      <CheckCircleIcon aria-hidden className="text-site-brand-lighter" size={48} weight="fill" />
      <p className="text-site-heading-md font-medium">
        {name ? `Thanks, ${name}. We got your message.` : FORM_COPY.success.title}
      </p>
      <p className="text-site-body text-site-footer-link">{FORM_COPY.success.description}</p>
      <RollButton onClick={onReset} pill={false} size="md" type="button" variant="site-glass">
        {FORM_COPY.success.action}
      </RollButton>
    </div>
  );
}
