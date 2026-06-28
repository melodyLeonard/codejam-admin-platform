import { afterEach, describe, expect, it } from 'vitest'
import { readStoredLocale, writeStoredLocale } from './storage'

describe('locale storage', () => {
  afterEach(() => {
    localStorage.clear()
  })

  it('reads and writes supported locale codes', () => {
    writeStoredLocale('yo')
    expect(readStoredLocale()).toBe('yo')
  })

  it('returns null for unsupported stored values', () => {
    localStorage.setItem('codejam-locale', 'fr')
    expect(readStoredLocale()).toBeNull()
  })

  it('no-ops when localStorage is unavailable', () => {
    const original = globalThis.localStorage
    Object.defineProperty(globalThis, 'localStorage', {
      value: undefined,
      configurable: true,
    })

    expect(readStoredLocale()).toBeNull()
    expect(() => writeStoredLocale('en')).not.toThrow()

    Object.defineProperty(globalThis, 'localStorage', {
      value: original,
      configurable: true,
    })
  })
})