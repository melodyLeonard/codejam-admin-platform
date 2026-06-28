import { describe, expect, it } from 'vitest'
import { freezeObject, mapReadonly } from './readonly'

describe('freezeObject', () => {
  it('returns a frozen object', () => {
    const value = freezeObject({ a: 1 })
    expect(Object.isFrozen(value)).toBe(true)
    expect(value).toEqual({ a: 1 })
  })
})

describe('mapReadonly', () => {
  it('maps readonly arrays with index', () => {
    expect(mapReadonly([1, 2, 3], (item, index) => item + index)).toEqual([
      1, 3, 5,
    ])
  })

  it('returns empty array for empty input', () => {
    expect(mapReadonly([], (item) => item)).toEqual([])
  })
})