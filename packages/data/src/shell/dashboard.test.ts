import { describe, expect, it } from 'vitest'
import { getDashboard } from './dashboard'

describe('getDashboard', () => {
  it('returns frozen dashboard data', () => {
    const dashboard = getDashboard()
    expect(dashboard.greeting).toBeTruthy()
    expect(dashboard.continueCards.length).toBeGreaterThan(0)
    expect(Object.isFrozen(dashboard)).toBe(true)
  })
})