import { DEFAULT_ERROR_I18N_KEY } from '@codejam/i18n/keys'
import { parseGraphqlError } from './parseGraphqlError'

type TranslateFn = (key: string, params?: Record<string, string | number>) => string

export const formatGraphqlError = (
  error: unknown,
  translate: TranslateFn,
): string => {
  const parsed = parseGraphqlError(error)
  const translated = translate(parsed.i18nKey)
  if (translated !== parsed.i18nKey) {
    return translated
  }
  return translate(DEFAULT_ERROR_I18N_KEY)
}