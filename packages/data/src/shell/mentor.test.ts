import { describe, expect, it } from 'vitest'
import { getMentorCourses, getMentorProfile } from './mentor'

describe('getMentorProfile', () => {
  it('returns a mentor profile when the id exists', () => {
    expect(getMentorProfile('tunde')?.name).toBe('Tunde Olawale')
  })

  it('returns undefined for unknown ids', () => {
    expect(getMentorProfile('missing')).toBeUndefined()
  })
})

describe('getMentorCourses', () => {
  it('resolves course items from mentor course ids', () => {
    const mentor = getMentorProfile('tunde')
    expect(mentor).toBeDefined()
    const courses = getMentorCourses(mentor!)
    expect(courses.length).toBe(2)
    expect(courses.every((course) => course.id === 'js' || course.id === 'react')).toBe(
      true,
    )
  })
})