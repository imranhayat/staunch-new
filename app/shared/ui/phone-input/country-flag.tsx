import { CountryFlag as BaseCountryFlag } from '@/shared/ui/country-select/country-flag';

import { usePhoneField } from './phone-field-context';

export function CountryFlag({ className, country }: { className?: string; country?: string }) {
  const { size } = usePhoneField();

  return <BaseCountryFlag className={className} country={country} size={size} />;
}
