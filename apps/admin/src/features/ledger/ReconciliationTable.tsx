import type { PaystackReconciliationRow } from '@codejam/graphql'
import { formatCents } from './formatCents'
import styles from './LedgerJournalPage.module.css'

type ReconciliationRowProps = {
  readonly row: PaystackReconciliationRow
}

const ReconciliationRow = ({ row }: ReconciliationRowProps) => (
  <tr>
    <td>{row.reference}</td>
    <td>{formatCents(row.amountCents)}</td>
    <td>{formatCents(row.ledgerDebitCents)}</td>
    <td>
      <span
        className={
          row.status === 'balanced'
            ? styles.statusBalanced
            : styles.statusMismatch
        }
      >
        {row.status}
      </span>
    </td>
    <td>{new Date(row.createdAt).toLocaleString()}</td>
  </tr>
)

type ReconciliationTableProps = {
  readonly rows: readonly PaystackReconciliationRow[]
}

export const ReconciliationTable = ({ rows }: ReconciliationTableProps) => (
  <section className={styles.panel}>
    <h2 className={styles.panelTitle}>Paystack reconciliation</h2>
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Reference</th>
          <th>Paystack amount</th>
          <th>Ledger debit</th>
          <th>Status</th>
          <th>Created</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <ReconciliationRow key={row.reference} row={row} />
        ))}
      </tbody>
    </table>
  </section>
)