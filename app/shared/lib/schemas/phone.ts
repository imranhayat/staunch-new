import { isValidPhoneNumber } from 'react-phone-number-input';
import { z } from 'zod';

/** Imported by path, not through the `schemas` barrel, so pages without a phone field skip the phone library. */
export const phoneSchema = z
  .string()
  .refine(
    (value) => Boolean(value) && isValidPhoneNumber(value),
    'Please enter a valid phone number',
  );
