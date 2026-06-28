import { flattenLocale } from '../flattenLocale'
import { mergeLocales } from '../mergeLocales'
import { en } from './en'
import { ha } from './ha'
import { ig } from './ig'
import type { LocaleCode } from './types'
import { yo } from './yo'

const enFlat = flattenLocale(en)

const localeTrees = {
  en,
  ig: mergeLocales(en, ig),
  ha: mergeLocales(en, ha),
  yo: mergeLocales(en, yo),
} as const

export const locales: Record<LocaleCode, Readonly<Record<string, string>>> = {
  en: enFlat,
  ig: flattenLocale(localeTrees.ig),
  ha: flattenLocale(localeTrees.ha),
  yo: flattenLocale(localeTrees.yo),
}

export const localeOptions: readonly {
  readonly code: LocaleCode
  readonly labelKey: string
}[] = [
  { code: 'en', labelKey: 'language.english' },
  { code: 'ig', labelKey: 'language.igbo' },
  { code: 'ha', labelKey: 'language.hausa' },
  { code: 'yo', labelKey: 'language.yoruba' },
]

export const defaultLocale: LocaleCode = 'en'