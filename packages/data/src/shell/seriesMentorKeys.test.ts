import { describe, expect, it } from 'vitest'
import { seriesMentorKey } from './seriesMentorKeys'

describe('seriesMentorKey', () => {
  it('maps known course ids to mentor keys', () => {
    expect(seriesMentorKey('js')).toBe('tunde')
    expect(seriesMentorKey('react')).toBe('tunde')
    expect(seriesMentorKey('py')).toBe('ada')
    expect(seriesMentorKey('ui')).toBe('bisi')
    expect(seriesMentorKey('flutter')).toBe('emeka')
    expect(seriesMentorKey('node')).toBe('adaeze')
  })

  it('returns undefined for unknown course ids', () => {
    expect(seriesMentorKey('missing')).toBeUndefined()
  })
})