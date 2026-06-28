import { describe, expect, it } from 'vitest'
import {
  sharedSeriesLessons,
  sharedSeriesMaterials,
  sharedSeriesNotes,
  sharedSeriesReviews,
  sharedSeriesTranscript,
  sharedVideoUrl,
} from './seriesShared'

describe('series shared data', () => {
  it('exports shared series content', () => {
    expect(sharedSeriesLessons.length).toBeGreaterThan(0)
    expect(sharedSeriesMaterials.length).toBeGreaterThan(0)
    expect(sharedSeriesReviews.length).toBeGreaterThan(0)
    expect(sharedSeriesNotes.length).toBeGreaterThan(0)
    expect(sharedSeriesTranscript).toContain('scope')
    expect(sharedVideoUrl).toContain('http')
  })
})