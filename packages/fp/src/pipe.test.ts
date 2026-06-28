import { describe, expect, it } from 'vitest'
import { pipe, pipe2, pipe3 } from './pipe'

describe('pipe', () => {
  it('applies a single function', () => {
    expect(pipe(2)((n) => n * 3)).toBe(6)
  })
})

describe('pipe2', () => {
  it('applies two functions left to right', () => {
    expect(pipe2(1)((n) => n + 1, (n) => n * 2)).toBe(4)
  })
})

describe('pipe3', () => {
  it('applies three functions left to right', () => {
    expect(
      pipe3('hi')(
        (s) => s.toUpperCase(),
        (s) => `${s}!`,
        (s) => s.length,
      ),
    ).toBe(3)
  })
})