import { MockedProvider } from '@apollo/client/testing/react'
import { I18nProvider } from '@codejam/i18n'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import {
  LEDGER_JOURNAL_QUERY,
  ME_QUERY,
  PAYSTACK_RECONCILIATION_QUERY,
} from '@codejam/graphql'
import { AdminGuard } from '../shared/AdminGuard'
import { FinancePage } from './FinancePage'

const superadminMocks = [
  {
    request: { query: ME_QUERY },
    result: {
      data: {
        me: {
          __typename: 'User',
          id: '1',
          email: 'admin@test.com',
          name: 'Admin',
          role: 'superadmin',
        },
      },
    },
  },
  {
    request: { query: LEDGER_JOURNAL_QUERY },
    result: {
      data: {
        ledgerJournal: [
          {
            __typename: 'LedgerEntry',
            id: 'e1',
            journalId: 'j1',
            accountId: 'revenue',
            accountName: 'Revenue',
            amountCents: 9500,
            side: 'credit',
            paystackReference: 'cj_ref',
            createdAt: '2026-01-01T00:00:00Z',
          },
        ],
      },
    },
  },
  {
    request: { query: PAYSTACK_RECONCILIATION_QUERY },
    result: {
      data: {
        paystackReconciliation: [
          {
            __typename: 'PaystackReconciliationRow',
            reference: 'cj_ref',
            amountCents: 10000,
            ledgerDebitCents: 10000,
            status: 'balanced',
            createdAt: '2026-01-01T00:00:00Z',
          },
        ],
      },
    },
  },
]

const learnerMocks = [
  {
    request: { query: ME_QUERY },
    result: {
      data: {
        me: {
          __typename: 'User',
          id: '2',
          email: 'learner@test.com',
          name: 'Learner',
          role: 'learner',
        },
      },
    },
  },
]

const renderPage = (mocks: typeof superadminMocks) =>
  render(
    <I18nProvider>
      <MockedProvider mocks={mocks}>
        <MemoryRouter initialEntries={['/admin/finance']}>
          <AdminGuard>
            <FinancePage />
          </AdminGuard>
        </MemoryRouter>
      </MockedProvider>
    </I18nProvider>,
  )

describe('FinancePage', () => {
  it('renders journal and reconciliation for superadmin', async () => {
    renderPage(superadminMocks)
    const financeHeading = await screen.findByRole('heading', {
      name: 'Finance',
    })
    expect(financeHeading).toBeDefined()
    expect(screen.getByRole('heading', { name: 'Ledger journal' })).toBeDefined()
    expect(screen.getByText('Revenue')).toBeDefined()
    expect(screen.getByText('Paystack reconciliation')).toBeDefined()
    expect(screen.getAllByText('cj_ref').length).toBe(2)
  })

  it('denies access for non-superadmin users', async () => {
    renderPage(learnerMocks)
    const denied = await screen.findByText(/Administrator access is required/)
    expect(denied).toBeDefined()
  })
})