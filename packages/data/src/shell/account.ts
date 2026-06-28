import { freezeObject } from '@codejam/fp'
import accountJson from '../../../../data/shell/account.json'

export type AccountPurchase = {
  readonly title: string
  readonly amount?: string
  readonly amountKey?: string
}

export type AccountData = {
  readonly memberSince: string
  readonly goal: string
  readonly stats: {
    readonly watched: string
    readonly certificates: string
    readonly courses: string
    readonly streak: string
  }
  readonly paymentMethod: {
    readonly label: string
    readonly expires: string
  }
  readonly purchases: readonly AccountPurchase[]
}

const account = freezeObject(accountJson as AccountData)

export const getAccountData = (): AccountData => account