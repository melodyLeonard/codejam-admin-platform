import { describe, expect, it } from 'vitest'
import { getCourseById, getExploreCourses } from './courses'

describe('getExploreCourses', () => {
  it('returns frozen course data', () => {
    const courses = getExploreCourses()
    expect(courses.items.length).toBeGreaterThan(0)
    expect(courses.filters).toContain('All')
    expect(Object.isFrozen(courses)).toBe(true)
  })
})

describe('getCourseById', () => {
  it('returns a course when the id exists', () => {
    expect(getCourseById('js')?.title).toBe('JavaScript Mastery')
  })

  it('returns undefined for unknown ids', () => {
    expect(getCourseById('missing')).toBeUndefined()
  })
})