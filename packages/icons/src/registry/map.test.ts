import { describe, expect, it } from 'vitest'
import { iconRegistry } from './map'

describe('iconRegistry', () => {
  it('contains expected icon keys', () => {
    expect(iconRegistry).toHaveProperty('search')
    expect(iconRegistry).toHaveProperty('bell')
    expect(iconRegistry).toHaveProperty('brand-react')
  })

  it('maps every entry to a renderable component', () => {
    for (const icon of Object.values(iconRegistry)) {
      expect(icon).toBeTruthy()
      expect(['function', 'object']).toContain(typeof icon)
    }
  })
})