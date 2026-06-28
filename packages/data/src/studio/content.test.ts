import { describe, expect, it } from 'vitest'
import { getStudioContent } from './content'

describe('getStudioContent', () => {
  it('returns frozen studio content data', () => {
    const content = getStudioContent()
    expect(content.tabs.length).toBeGreaterThan(0)
    expect(content.items.length).toBeGreaterThan(0)
    expect(Object.isFrozen(content)).toBe(true)
  })
})