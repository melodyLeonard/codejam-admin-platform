import { freezeObject } from '@codejam/fp'
import type { IconName } from '@codejam/icons'
import checkoutJson from '../../../../data/shell/checkout.json'

export type CheckoutPayMethod = {
  readonly id: string
  readonly label: string
  readonly icon: IconName
}

export type CheckoutCardFields = {
  readonly number: string
  readonly expiry: string
  readonly cvv: string
}

export type CheckoutTransferFields = {
  readonly bank: string
  readonly account: string
  readonly reference: string
}

export type CheckoutUssdFields = {
  readonly provider: string
  readonly code: string
}

export type CheckoutCoupon = {
  readonly code: string
  readonly discountPercent: number
}

export type CheckoutConfig = {
  readonly payMethods: readonly CheckoutPayMethod[]
  readonly cardFields: CheckoutCardFields
  readonly transferFields: CheckoutTransferFields
  readonly ussdFields: CheckoutUssdFields
  readonly coupon: CheckoutCoupon
  readonly vatRate: number
}

const checkout = freezeObject(checkoutJson as CheckoutConfig)

export const getCheckoutConfig = (): CheckoutConfig => checkout