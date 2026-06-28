import { describe, expect, it } from 'vitest'
import { mergeLocales } from './mergeLocales'

describe('mergeLocales', () => {
  it('deep merges locale overrides', () => {
    expect(
      mergeLocales(
        { shell: { nav: { explore: 'Explore', live: 'Live' } } },
        { shell: { nav: { explore: 'Nyochaa' } } },
      ),
    ).toEqual({
      shell: { nav: { explore: 'Nyochaa', live: 'Live' } },
    })
  })
})