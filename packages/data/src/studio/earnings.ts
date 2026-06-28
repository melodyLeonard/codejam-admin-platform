import { freezeObject } from '@codejam/fp'
import earningsJson from '../../../../data/studio/earnings.json'
import type {
  ChartBar,
  EarningsSummary,
  PayoutAccount,
  TransactionItem,
} from '../types/studio'

type EarningsJson = {
  readonly summary: EarningsSummary
  readonly monthBars: readonly ChartBar[]
  readonly transactions: readonly TransactionItem[]
  readonly payout: PayoutAccount
}

const earnings = freezeObject(earningsJson as EarningsJson)

export const getStudioEarnings = (): EarningsJson => earnings