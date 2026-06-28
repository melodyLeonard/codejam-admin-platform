import type { LocaleCode } from './locales/types'

const STORAGE_KEY = 'codejam-locale'

export const readStoredLocale = (): LocaleCode | null => {
  if (typeof localStorage === 'undefined') {
    return null
  }

  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'en' || stored === 'ig' || stored === 'ha' || stored === 'yo') {
    return stored
  }

  return null
}

export const writeStoredLocale = (locale: LocaleCode): void => {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, locale)
  }
}