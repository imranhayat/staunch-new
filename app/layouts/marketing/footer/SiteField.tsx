import type { ReactNode } from 'react';

type SiteFieldProps = {
  children: ReactNode;
  label: string;
  tall?: boolean;
};

/**
 * Outlined floating-label frame for the dark-glass form. The outline is a fieldset so its legend can cut
 * a notch for the label; `site-form.css` animates the label and stroke from the control's own state.
 */
export function SiteField({ children, label, tall = false }: SiteFieldProps) {
  return (
    <div className="site-field" data-tall={tall || undefined}>
      <fieldset aria-hidden className="site-field-outline">
        <legend>
          <span>{label}</span>
        </legend>
      </fieldset>
      <span aria-hidden className="site-field-label">
        {label}
      </span>
      {children}
    </div>
  );
}
