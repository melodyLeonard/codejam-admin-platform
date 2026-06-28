import { describe, expect, it } from 'vitest'
import { buildSeriesDetail } from './seriesDefaults'

describe('buildSeriesDetail', () => {
  it('builds a series detail from course metadata', () => {
    const detail = buildSeriesDetail({
      category: 'Web',
      lessonCount: 12,
      mentorKey: 'tunde',
    })

    expect(detail.moduleOneLabel).toBe('MODULE 1 · WEB BASICS')
    expect(detail.mentorKey).toBe('tunde')
    expect(detail.perks[0]?.text).toBe('12 video lessons')
    expect(detail.lessons.length).toBeGreaterThan(0)
  })
})