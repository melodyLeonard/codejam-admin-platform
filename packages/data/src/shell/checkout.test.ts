import { describe, expect, it } from 'vitest'
import { getCheckoutConfig } from './checkout'

describe('getCheckoutConfig', () => {
  it('returns frozen checkout configuration', () => {
    const checkout = getCheckoutConfig()
    expect(checkout.payMethods.length).toBeGreaterThan(0)
    expect(checkout.coupon.code).toBeTruthy()
    expect(Object.isFrozen(checkout)).toBe(true)
  })
})