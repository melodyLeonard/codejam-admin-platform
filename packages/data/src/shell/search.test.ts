import { describe, expect, it } from 'vitest'
import { getSearchPage } from './search'

describe('getSearchPage', () => {
  it('returns frozen search page data', () => {
    const search = getSearchPage()
    expect(search.filters.types.length).toBeGreaterThan(0)
    expect(search.defaultQuery).toBeTruthy()
    expect(Object.isFrozen(search)).toBe(true)
  })
})