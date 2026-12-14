import { z } from 'zod';

export function requiredText(message: string) {
  return z.string().trim().min(1, message);
}

export const FULL_NAME_MAX_LENGTH = 100;

export const fullNameSchema = requiredText('Please enter a full name')
  .max(FULL_NAME_MAX_LENGTH, `Must be ${FULL_NAME_MAX_LENGTH} characters or fewer`)
  .regex(
    /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u,
    'Use letters, spaces, hyphens, apostrophes, and periods only',
  );
