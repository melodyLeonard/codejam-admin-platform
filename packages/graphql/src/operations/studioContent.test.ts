import { describe, expect, it } from 'vitest'
import { STUDIO_CONTENT_QUERY } from './studioContent'

describe('STUDIO_CONTENT_QUERY', () => {
  it('requests studio content fields', () => {
    expect(STUDIO_CONTENT_QUERY).toBeDefined()
    expect(STUDIO_CONTENT_QUERY.loc?.source.body).toContain('studioContent')
    expect(STUDIO_CONTENT_QUERY.loc?.source.body).toContain('statusBg')
  })
})