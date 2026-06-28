import { describe, expect, it } from 'vitest'
import { iconRegistry } from './map'
import { isIconName, resolveIcon } from './resolveIcon'

describe('resolveIcon', () => {
  it('returns the icon component for a known name', () => {
    expect(resolveIcon('search')).toBe(iconRegistry.search)
  })
})

describe('isIconName', () => {
  it('returns true for registered icon names', () => {
    expect(isIconName('search')).toBe(true)
    expect(isIconName('bell')).toBe(true)
  })

  it('returns false for unknown values', () => {
    expect(isIconName('not-an-icon')).toBe(false)
    expect(isIconName('')).toBe(false)
  })
})