import type { LedgerEntry, PaystackReconciliationRow } from '@codejam/graphql'
import { formatCents } from './formatCents'

export type FinanceKpi = {
  readonly label: string
  readonly value: string
  readonly sub: string
  readonly tone: 'default' | 'green' | 'blue'
}

export const sumCreditCents = (journal: readonly LedgerEntry[]): number =>
  journal
    .filter((entry) => entry.side === 'credit')
    .reduce((total, entry) => total + entry.amountCents, 0)

export const sumDebitCents = (journal: readonly LedgerEntry[]): number =>
  journal
    .filter((entry) => entry.side === 'debit')
    .reduce((total, entry) => total + entry.amountCents, 0)

const countBalanced = (
  reconciliation: readonly PaystackReconciliationRow[],
): number =>
  reconciliation.filter((row) => row.status === 'balanced').length

const revenueKpi = (journal: readonly LedgerEntry[]): FinanceKpi => ({
  label: 'Gross revenue',
  value: formatCents(sumCreditCents(journal)),
  sub: `${String(journal.length)} ledger postings`,
  tone: 'default',
})

const feesKpi = (journal: readonly LedgerEntry[]): FinanceKpi => ({
  label: 'Platform fees',
  value: formatCents(
    sumDebitCents(
      journal.filter((entry) =>
        entry.accountName.toLowerCase().includes('fee'),
      ),
    ),
  ),
  sub: 'From fee accounts',
  tone: 'blue',
})

const balancedKpi = (
  reconciliation: readonly PaystackReconciliationRow[],
): FinanceKpi => ({
  label: 'Balanced settlements',
  value: String(countBalanced(reconciliation)),
  sub: `${String(reconciliation.length)} Paystack references`,
  tone: 'green',
})

const gapsKpi = (
  reconciliation: readonly PaystackReconciliationRow[],
): FinanceKpi => {
  const mismatched = reconciliation.length - countBalanced(reconciliation)
  return {
    label: 'Reconciliation gaps',
    value: String(mismatched),
    sub: mismatched === 0 ? 'All references balanced' : 'Needs review',
    tone: mismatched === 0 ? 'green' : 'default',
  }
}

export const buildFinanceKpis = (
  journal: readonly LedgerEntry[],
  reconciliation: readonly PaystackReconciliationRow[],
): readonly FinanceKpi[] => [
  revenueKpi(journal),
  feesKpi(journal),
  balancedKpi(reconciliation),
  gapsKpi(reconciliation),
]

const overviewRevenueKpi = (journal: readonly LedgerEntry[]): FinanceKpi => ({
  label: 'Gross revenue',
  value: formatCents(sumCreditCents(journal)),
  sub: 'Ledger credits',
  tone: 'default',
})

const overviewSettledKpi = (
  reconciliation: readonly PaystackReconciliationRow[],
): FinanceKpi => ({
  label: 'Settled payments',
  value: String(countBalanced(reconciliation)),
  sub: 'Balanced with Paystack',
  tone: 'green',
})

const overviewJournalKpi = (journal: readonly LedgerEntry[]): FinanceKpi => ({
  label: 'Journal entries',
  value: String(journal.length),
  sub: 'Double-entry postings',
  tone: 'blue',
})

const overviewOpenKpi = (
  reconciliation: readonly PaystackReconciliationRow[],
): FinanceKpi => ({
  label: 'Open reconciliation',
  value: String(reconciliation.length - countBalanced(reconciliation)),
  sub: 'Pending review',
  tone: 'default',
})

export const buildOverviewKpis = (
  journal: readonly LedgerEntry[],
  reconciliation: readonly PaystackReconciliationRow[],
): readonly FinanceKpi[] => [
  overviewRevenueKpi(journal),
  overviewSettledKpi(reconciliation),
  overviewJournalKpi(journal),
  overviewOpenKpi(reconciliation),
]