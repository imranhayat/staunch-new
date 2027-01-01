import type { ReactNode } from 'react';

type SiteFieldProps = {
  children: ReactNode;
  label: string;
  /** A shorter label for phones, where the full one would be cut off. */
  phoneLabel?: string;
  tall?: boolean;
};

/**
 * Outlined floating-label frame for the dark-glass form. The outline is a fieldset so its legend can cut
 * a notch for the label; `site-form.css` animates the label and stroke from the control's own state.
 */
export function SiteField({ children, label, phoneLabel, tall = false }: SiteFieldProps) {
  const labelContent = phoneLabel ? (
    <>
      <span className="md:hidden">{phoneLabel}</span>
      <span className="max-md:hidden">{label}</span>
    </>
  ) : (
    label
  );

  return (
    <div className="site-field" data-tall={tall || undefined}>
      <fieldset aria-hidden className="site-field-outline">
        <legend>
          <span>{labelContent}</span>
        </legend>
      </fieldset>
      <span aria-hidden className="site-field-label">
        {labelContent}
      </span>
      {children}
    </div>
  );
}
