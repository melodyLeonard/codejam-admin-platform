import { useMemo, useState, type ReactNode } from 'react'
import { createI18nValue, I18nContext } from './I18nContext'
import { defaultLocale } from './locales'
import type { LocaleCode } from './locales/types'
import { readStoredLocale, writeStoredLocale } from './storage'

type I18nProviderProps = {
  readonly children: ReactNode
  readonly initialLocale?: LocaleCode
}

export const I18nProvider = ({
  children,
  initialLocale,
}: I18nProviderProps) => {
  const [locale, setLocaleState] = useState<LocaleCode>(
    () => initialLocale ?? readStoredLocale() ?? defaultLocale,
  )

  const setLocale = (next: LocaleCode) => {
    setLocaleState(next)
    writeStoredLocale(next)
  }

  const value = useMemo(
    () => createI18nValue(locale, setLocale),
    [locale],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}