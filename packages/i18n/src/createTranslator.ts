import { interpolate } from './interpolate'
import { defaultLocale, locales } from './locales'
import type { LocaleCode, TranslationParams } from './locales/types'

export const createTranslator = (locale: LocaleCode) => {
  const table = locales[locale]
  const fallback = locales[defaultLocale]

  return (key: string, params?: TranslationParams): string => {
    const template = table[key] ?? fallback[key] ?? key
    return interpolate(template, params)
  }
}