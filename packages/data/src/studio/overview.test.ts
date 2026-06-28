import { describe, expect, it } from 'vitest'
import { getStudioOverview } from './overview'

describe('getStudioOverview', () => {
  it('returns frozen studio overview data', () => {
    const overview = getStudioOverview()
    expect(overview.kpis.length).toBeGreaterThan(0)
    expect(overview.chartBars.length).toBeGreaterThan(0)
    expect(Object.isFrozen(overview)).toBe(true)
  })
})