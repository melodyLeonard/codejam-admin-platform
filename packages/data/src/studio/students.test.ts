import { describe, expect, it } from 'vitest'
import { getStudioStudents } from './students'

describe('getStudioStudents', () => {
  it('returns frozen studio students data', () => {
    const students = getStudioStudents()
    expect(students.total).toBeTruthy()
    expect(students.items.length).toBeGreaterThan(0)
    expect(Object.isFrozen(students)).toBe(true)
  })
})