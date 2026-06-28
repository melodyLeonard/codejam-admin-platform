import { describe, expect, it } from 'vitest'
import { buildFinanceKpis, sumCreditCents } from './ledgerMetrics'

const sampleJournal = [
  {
    id: '1',
    journalId: 'j1',
    accountId: 'revenue',
    accountName: 'Revenue',
    amountCents: 10_000,
    side: 'credit' as const,
    paystackReference: 'ref',
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: '2',
    journalId: 'j1',
    accountId: 'fee',
    accountName: 'Platform fee',
    amountCents: 500,
    side: 'debit' as const,
    paystackReference: 'ref',
    createdAt: '2026-01-01T00:00:00Z',
  },
]

const sampleReconciliation = [
  {
    reference: 'ref',
    amountCents: 10_000,
    ledgerDebitCents: 10_000,
    status: 'balanced' as const,
    createdAt: '2026-01-01T00:00:00Z',
  },
]

describe('sumCreditCents', () => {
  it('totals credit-side ledger entries', () => {
    expect(sumCreditCents(sampleJournal)).toBe(10_000)
  })
})

describe('buildFinanceKpis', () => {
  it('builds KPI cards from journal and reconciliation', () => {
    const kpis = buildFinanceKpis(sampleJournal, sampleReconciliation)
    expect(kpis[0]?.value).toContain('100')
    expect(kpis[2]?.value).toBe('1')
  })
})