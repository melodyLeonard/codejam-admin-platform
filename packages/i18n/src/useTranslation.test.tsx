import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { I18nProvider } from './I18nProvider'
import { useTranslation } from './useTranslation'

describe('useTranslation', () => {
  it('throws outside provider', () => {
    expect(() => renderHook(() => useTranslation())).toThrow(
      'useTranslation must be used within I18nProvider',
    )
  })

  it('returns translator inside provider', () => {
    const { result } = renderHook(() => useTranslation(), {
      wrapper: ({ children }) => (
        <I18nProvider initialLocale="en">{children}</I18nProvider>
      ),
    })

    expect(result.current.t('shell.header.teach')).toBe('Teach')
  })
})