import { describe, expect, it } from 'vitest'
import { STUDIO_OVERVIEW_QUERY } from './studioOverview'

describe('STUDIO_OVERVIEW_QUERY', () => {
  it('defines the studio overview query', () => {
    expect(STUDIO_OVERVIEW_QUERY).toBeDefined()
    expect(STUDIO_OVERVIEW_QUERY.loc?.source.body).toContain('studioOverview')
    expect(STUDIO_OVERVIEW_QUERY.loc?.source.body).toContain('chartBars')
  })
})