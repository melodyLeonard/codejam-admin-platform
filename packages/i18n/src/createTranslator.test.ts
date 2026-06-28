import { describe, expect, it } from 'vitest'
import { createTranslator } from './createTranslator'

describe('createTranslator', () => {
  it('returns english strings and interpolates params', () => {
    const t = createTranslator('en')
    expect(t('shell.nav.explore')).toBe('Explore')
    expect(t('shell.liveHub.registered', { count: 88 })).toBe('88 registered')
  })

  it('falls back to english for missing locale keys', () => {
    const t = createTranslator('ig')
    expect(t('shell.nav.explore')).toBe('Nyochaa')
    expect(t('shell.account.switchToTeaching')).toBe('Switch to teaching')
  })

  it('returns the key when missing everywhere', () => {
    const t = createTranslator('en')
    expect(t('missing.key')).toBe('missing.key')
  })
})