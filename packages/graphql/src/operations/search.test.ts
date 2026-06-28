import { describe, expect, it } from 'vitest'
import { SEARCH_QUERY } from './search'

describe('SEARCH_QUERY', () => {
  it('requests course and mentor hits', () => {
    const body = SEARCH_QUERY.loc?.source.body ?? ''
    expect(body).toContain('search(query: $query)')
    expect(body).toContain('courseIds')
  })
})