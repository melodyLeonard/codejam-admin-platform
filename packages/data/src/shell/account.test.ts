import { describe, expect, it } from 'vitest'
import { getAccountData } from './account'

describe('getAccountData', () => {
  it('returns frozen account data', () => {
    const account = getAccountData()
    expect(account.purchases.length).toBeGreaterThan(0)
    expect(Object.isFrozen(account)).toBe(true)
  })
})