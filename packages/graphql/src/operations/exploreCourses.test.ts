import { describe, expect, it } from 'vitest'
import { EXPLORE_COURSES_QUERY } from './exploreCourses'

describe('EXPLORE_COURSES_QUERY', () => {
  it('requests catalog fields', () => {
    expect(EXPLORE_COURSES_QUERY.loc?.source.body).toContain('exploreCourses')
    expect(EXPLORE_COURSES_QUERY.loc?.source.body).toContain('filters')
  })
})