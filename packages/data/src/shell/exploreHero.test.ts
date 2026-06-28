import { describe, expect, it } from 'vitest'
import { getExploreHero } from './exploreHero'

describe('getExploreHero', () => {
  it('returns frozen explore hero data', () => {
    const hero = getExploreHero()
    expect(hero.featured.title).toBeTruthy()
    expect(hero.featured.enrollPath).toContain('/checkout')
    expect(hero.liveNow.title).toBeTruthy()
    expect(Object.isFrozen(hero)).toBe(true)
  })
})