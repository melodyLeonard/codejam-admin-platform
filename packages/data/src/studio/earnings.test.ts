import { describe, expect, it } from 'vitest'
import { getStudioEarnings } from './earnings'

describe('getStudioEarnings', () => {
  it('returns frozen studio earnings data', () => {
    const earnings = getStudioEarnings()
    expect(earnings.summary).toBeDefined()
    expect(earnings.monthBars.length).toBeGreaterThan(0)
    expect(Object.isFrozen(earnings)).toBe(true)
  })
})