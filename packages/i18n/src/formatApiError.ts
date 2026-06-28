import { DEFAULT_ERROR_I18N_KEY } from './keys'
import type { TranslationParams } from './locales/types'

export type ParsedApiError = {
  readonly code: string
  readonly i18nKey: string
  readonly httpStatus?: number
  readonly message?: string
}

type TranslateFn = (key: string, params?: TranslationParams) => string

export const formatApiError = (
  error: unknown,
  translate: TranslateFn,
  parse: (error: unknown) => ParsedApiError,
): string => {
  const parsed = parse(error)
  const translated = translate(parsed.i18nKey)
  if (translated !== parsed.i18nKey) {
    return translated
  }
  return translate(DEFAULT_ERROR_I18N_KEY)
}