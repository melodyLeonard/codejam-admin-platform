import { describe, expect, it } from 'vitest'
import { getLearnerProfile } from './profile'

describe('getLearnerProfile', () => {
  it('returns frozen learner profile data', () => {
    const profile = getLearnerProfile()
    expect(profile.name).toBeTruthy()
    expect(profile.stats.length).toBeGreaterThan(0)
    expect(Object.isFrozen(profile)).toBe(true)
  })
})