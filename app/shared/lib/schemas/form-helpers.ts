export function firstError(errors: unknown[]) {
  for (const error of errors) {
    if (typeof error === 'string' && error) {
      return error;
    }

    if (
      typeof error === 'object' &&
      error !== null &&
      'message' in error &&
      typeof error.message === 'string' &&
      error.message
    ) {
      return error.message;
    }
  }
}

export function revalidateIfError({
  fieldApi,
}: {
  fieldApi: {
    state: { meta: { errors: unknown[] } };
    validate: (cause: 'blur') => unknown;
  };
}) {
  if (fieldApi.state.meta.errors.length > 0) {
    void fieldApi.validate('blur');
  }
}
