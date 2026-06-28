import { gql } from '@apollo/client'

export const LEDGER_JOURNAL_QUERY = gql`
  query LedgerJournal {
    ledgerJournal {
      id
      journalId
      accountId
      accountName
      amountCents
      side
      paystackReference
      createdAt
    }
  }
`

export const PAYSTACK_RECONCILIATION_QUERY = gql`
  query PaystackReconciliation {
    paystackReconciliation {
      reference
      amountCents
      ledgerDebitCents
      status
      createdAt
    }
  }
`