import { formatGraphqlError } from '@codejam/graphql'

type TranslateFn = (key: string, params?: Record<string, string | number>) => string

export const formatAdminError = (
  error: unknown,
  translate: TranslateFn,
): string | null => (error ? formatGraphqlError(error, translate) : null)