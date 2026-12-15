import { CheckCircleIcon } from '@phosphor-icons/react/CheckCircle';
import { useEffect, useRef } from 'react';

import { CtaButton } from '@/shared/motion/button';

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
      className="flex min-h-105 flex-col items-start justify-center gap-4 p-8 outline-none"
      ref={ref}
      role="status"
      tabIndex={-1}
    >
      <CheckCircleIcon aria-hidden className="text-primary-light" size={48} weight="fill" />
      <p className="text-heading-lg font-medium">
        {name ? `Thanks, ${name}. We got your message.` : FORM_COPY.success.title}
      </p>
      <p className="text-body-lg text-white-a80">{FORM_COPY.success.description}</p>
      <CtaButton onClick={onReset} size="md" type="button" variant="site-glass">
        {FORM_COPY.success.action}
      </CtaButton>
    </div>
  );
}
