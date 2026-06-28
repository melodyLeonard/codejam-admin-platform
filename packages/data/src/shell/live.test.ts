import { describe, expect, it } from 'vitest'
import { getLiveSession } from './live'

describe('getLiveSession', () => {
  it('returns frozen live session data', () => {
    const live = getLiveSession()
    expect(live.title).toBeTruthy()
    expect(live.chat.length).toBeGreaterThan(0)
    expect(Object.isFrozen(live)).toBe(true)
  })
})