import { describe, expect, it } from 'vitest'
import { compose2, compose3 } from './compose'

describe('compose2', () => {
  it('composes two functions right to left', () => {
    const double = (n: number) => n * 2
    const increment = (n: number) => n + 1
    expect(compose2(double, increment)(3)).toBe(8)
  })
})

describe('compose3', () => {
  it('composes three functions right to left', () => {
    const toLength = (s: string) => s.length
    const exclaim = (s: string) => `${s}!`
    const upper = (s: string) => s.toUpperCase()
    expect(compose3(toLength, exclaim, upper)('hi')).toBe(3)
  })
})