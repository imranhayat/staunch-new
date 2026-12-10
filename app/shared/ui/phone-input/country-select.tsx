import { CountrySelect as BaseCountrySelect } from '@/shared/ui/country-select/country-select';

import { usePhoneField } from './phone-field-context';
import type { PhoneCountrySelectProps } from './types';

/** Phone Input's picker: the shared Country Select sized by the surrounding phone field. */
export function CountrySelect(props: PhoneCountrySelectProps) {
  const { size } = usePhoneField();

  return <BaseCountrySelect {...props} size={size} />;
}
