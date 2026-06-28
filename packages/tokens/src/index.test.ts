import { describe, expect, it } from 'vitest'
import { brandName } from './index'

describe('brandName', () => {
  it('exports the CodeJam brand name', () => {
    expect(brandName).toBe('CodeJam')
  })
})