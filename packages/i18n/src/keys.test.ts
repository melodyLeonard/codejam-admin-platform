import { describe, expect, it } from 'vitest'
import { createTranslator } from './createTranslator'
import { I18nKeys } from './keys'

const collectKeyValues = (value: unknown): string[] => {
  if (typeof value === 'string') {
    return [value]
  }
  if (typeof value === 'object' && value !== null) {
    return Object.values(value).flatMap(collectKeyValues)
  }
  return []
}

describe('I18nKeys', () => {
  it('resolves every constant to English locale copy', () => {
    const translate = createTranslator('en')

    for (const key of collectKeyValues(I18nKeys)) {
      const message = translate(key)
      expect(message).not.toBe(key)
    }
  })
})