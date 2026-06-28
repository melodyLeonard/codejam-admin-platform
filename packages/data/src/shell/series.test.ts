import { describe, expect, it } from 'vitest'
import { getSeriesDetail } from './series'

describe('getSeriesDetail', () => {
  it('returns pre-defined series data when available', () => {
    const detail = getSeriesDetail('js')
    expect(detail?.mentorKey).toBe('tunde')
    expect(detail?.moduleOneLabel).toBe('MODULE 1 · FOUNDATIONS')
  })

  it('builds series detail for courses not in series.json', () => {
    const detail = getSeriesDetail('py')
    expect(detail?.mentorKey).toBe('ada')
    expect(detail?.moduleOneLabel).toBe('MODULE 1 · DATA BASICS')
    expect(detail?.perks[0]?.text).toBe('20 video lessons')
  })

  it('returns undefined for unknown course ids', () => {
    expect(getSeriesDetail('missing')).toBeUndefined()
  })
})