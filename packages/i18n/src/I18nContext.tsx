import { createContext } from 'react'
import { createTranslator } from './createTranslator'
import type { LocaleCode, TranslationParams } from './locales/types'

export type TranslateFn = (key: string, params?: TranslationParams) => string

export type I18nContextValue = {
  readonly locale: LocaleCode
  readonly setLocale: (locale: LocaleCode) => void
  readonly t: TranslateFn
}

export const I18nContext = createContext<I18nContextValue | null>(null)

export const createI18nValue = (
  locale: LocaleCode,
  setLocale: (locale: LocaleCode) => void,
): I18nContextValue => ({
  locale,
  setLocale,
  t: createTranslator(locale),
})