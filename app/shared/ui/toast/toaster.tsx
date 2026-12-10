import { Toaster as Sonner, type ToasterProps } from 'sonner';

import { toastClassNames, toasterClass, toasterStyle } from './constants';
import { toastIcons } from './toast-icons';

export function Toaster({
  position = 'bottom-right',
  toastOptions,
  visibleToasts = 3,
  ...props
}: ToasterProps) {
  return (
    <Sonner
      className={toasterClass}
      closeButton
      gap={8}
      icons={toastIcons}
      offset={24}
      style={toasterStyle}
      theme="system"
      {...props}
      position={position}
      visibleToasts={visibleToasts}
      toastOptions={{
        unstyled: true,
        ...toastOptions,
        classNames: {
          ...toastClassNames,
          ...toastOptions?.classNames,
        },
      }}
    />
  );
}
