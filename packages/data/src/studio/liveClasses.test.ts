import { describe, expect, it } from 'vitest'
import { getStudioLiveClasses } from './liveClasses'

describe('getStudioLiveClasses', () => {
  it('returns frozen studio live class data', () => {
    const liveClasses = getStudioLiveClasses()
    expect(liveClasses.upcoming.length).toBeGreaterThan(0)
    expect(liveClasses.past.length).toBeGreaterThan(0)
    expect(Object.isFrozen(liveClasses)).toBe(true)
  })
})