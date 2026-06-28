import { describe, expect, it } from 'vitest'
import { getStudioRecordings } from './recordings'

describe('getStudioRecordings', () => {
  it('returns frozen studio recordings data', () => {
    const recordings = getStudioRecordings()
    expect(recordings.tabs.length).toBeGreaterThan(0)
    expect(recordings.items.length).toBeGreaterThan(0)
    expect(Object.isFrozen(recordings)).toBe(true)
  })
})