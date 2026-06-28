import { describe, expect, it } from 'vitest'
import { interpolate } from './interpolate'

describe('interpolate', () => {
  it('replaces placeholders with values', () => {
    expect(interpolate('Hello {name}', { name: 'Chidi' })).toBe('Hello Chidi')
  })

  it('returns template unchanged when params are omitted', () => {
    expect(interpolate('Hello {name}')).toBe('Hello {name}')
  })

  it('keeps placeholders for missing param keys', () => {
    expect(interpolate('Hello {name}', { other: 'x' })).toBe('Hello {name}')
  })
})