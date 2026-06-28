import { describe, expect, it } from 'vitest'
import { getExploreMentors } from './mentors'

describe('getExploreMentors', () => {
  it('returns frozen mentor data', () => {
    const mentors = getExploreMentors()
    expect(mentors.items.length).toBeGreaterThan(0)
    expect(mentors.items[0]).toHaveProperty('name')
    expect(Object.isFrozen(mentors)).toBe(true)
  })
})