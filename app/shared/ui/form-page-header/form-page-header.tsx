import { Button } from '@/shared/ui/button';
import { ArrowLeftIcon, LoaderIcon } from '@/shared/ui/icons';

export type FormPageHeaderProps = {
  backAriaLabel?: string;
  discardLabel?: string;
  loading?: boolean;
  onBack: () => void;
  onDiscard?: () => void;
  onSecondary?: () => void;
  secondaryDisabled?: boolean;
  secondaryLabel?: string;
  secondaryLoading?: boolean;
  submitDisabled?: boolean;
  submitForm?: string;
  submitLabel: string;
  submitPending?: boolean;
  title: string;
};

export function FormPageHeader({
  backAriaLabel = 'Back',
  discardLabel = 'Discard',
  loading = false,
  onBack,
  onDiscard,
  onSecondary,
  secondaryDisabled = false,
  secondaryLabel,
  secondaryLoading = false,
  submitDisabled = false,
  submitForm,
  submitLabel,
  submitPending = false,
  title,
}: FormPageHeaderProps) {
  const showSecondary = Boolean(onSecondary && secondaryLabel);
  const pageBusy = loading || secondaryLoading || submitPending;
  const submitBusy = submitDisabled || pageBusy;

  return (
    <header
      data-slot="page-header"
      className="flex shrink-0 flex-col gap-3 border-b border-subtle bg-bg-surface px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-4"
    >
      <div className="flex min-w-0 items-center gap-3">
        <Button
          aria-label={backAriaLabel}
          className="shrink-0"
          disabled={pageBusy}
          onClick={onBack}
          size="icon-md"
          variant="secondary"
        >
          <ArrowLeftIcon className="text-fg-secondary" />
        </Button>
        <h1 className="m-0 min-w-0 truncate text-heading-md font-semibold text-fg-default">
          {title}
        </h1>
        {pageBusy ? (
          <LoaderIcon className="shrink-0 animate-spin text-fg-primary motion-reduce:animate-none" />
        ) : null}
      </div>
      <div className="flex shrink-0 items-center gap-2" data-slot="page-actions">
        {onDiscard ? (
          <Button
            className="min-w-0 flex-1 sm:flex-none"
            disabled={pageBusy}
            onClick={onDiscard}
            size="md"
            variant="secondary"
          >
            {discardLabel}
          </Button>
        ) : null}
        {showSecondary ? (
          <Button
            className="min-w-0 flex-1 sm:flex-none"
            disabled={secondaryDisabled || pageBusy}
            leftIcon={
              secondaryLoading ? (
                <LoaderIcon className="animate-spin motion-reduce:animate-none" />
              ) : undefined
            }
            onClick={onSecondary}
            size="md"
            type="button"
            variant="secondary"
          >
            {secondaryLabel}
          </Button>
        ) : null}
        <Button
          aria-busy={submitPending || loading}
          className="min-w-0 flex-1 sm:flex-none"
          disabled={submitBusy}
          form={submitForm}
          leftIcon={
            submitPending || loading ? (
              <LoaderIcon className="animate-spin motion-reduce:animate-none" />
            ) : undefined
          }
          size="md"
          type="submit"
        >
          {submitLabel}
        </Button>
      </div>
    </header>
  );
}
