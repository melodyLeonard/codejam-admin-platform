import { describe, expect, it } from 'vitest'
import { getLiveHub } from './liveHub'

describe('getLiveHub', () => {
  it('returns frozen live hub data', () => {
    const hub = getLiveHub()
    expect(hub.hero.title).toBeTruthy()
    expect(hub.upNext.length).toBeGreaterThan(0)
    expect(Object.isFrozen(hub)).toBe(true)
  })
})