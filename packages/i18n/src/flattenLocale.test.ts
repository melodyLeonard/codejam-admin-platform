import { describe, expect, it } from 'vitest'
import { flattenLocale } from './flattenLocale'

describe('flattenLocale', () => {
  it('flattens nested translation trees', () => {
    expect(
      flattenLocale({
        shell: {
          nav: {
            explore: 'Explore',
          },
        },
      }),
    ).toEqual({
      'shell.nav.explore': 'Explore',
    })
  })
})