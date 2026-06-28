import { describe, expect, it } from 'vitest'
import { getExploreCourses } from './courses'
import { filterCoursesByCategory, filterCoursesByQuery } from './filterCourses'

const courses = getExploreCourses().items

describe('filterCoursesByCategory', () => {
  it('returns all courses when filter is All', () => {
    expect(filterCoursesByCategory(courses, 'All')).toEqual(courses)
  })

  it('filters courses by category', () => {
    const webCourses = filterCoursesByCategory(courses, 'Web')
    expect(webCourses.every((course) => course.category === 'Web')).toBe(true)
    expect(webCourses.length).toBeGreaterThan(0)
  })
})

describe('filterCoursesByQuery', () => {
  it('returns all courses for empty query', () => {
    expect(filterCoursesByQuery(courses, '')).toEqual(courses)
    expect(filterCoursesByQuery(courses, '   ')).toEqual(courses)
  })

  it('filters courses by title, category, or mentor', () => {
    const results = filterCoursesByQuery(courses, 'python')
    expect(results.some((course) => course.id === 'py')).toBe(true)
  })

  it('returns empty array when nothing matches', () => {
    expect(filterCoursesByQuery(courses, 'zzznomatch')).toEqual([])
  })
})