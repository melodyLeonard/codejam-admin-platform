import { describe, expect, it } from 'vitest'
import { getBootcamp } from './bootcamp'

describe('getBootcamp', () => {
  it('returns frozen bootcamp data', () => {
    const bootcamp = getBootcamp()
    expect(bootcamp.id).toBeTruthy()
    expect(bootcamp.weeks.length).toBeGreaterThan(0)
    expect(Object.isFrozen(bootcamp)).toBe(true)
  })
})