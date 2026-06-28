import type { LedgerEntry } from '@codejam/graphql'
import { formatCents } from './formatCents'
import styles from './LedgerJournalPage.module.css'

type LedgerJournalRowProps = {
  readonly entry: LedgerEntry
}

const LedgerJournalRow = ({ entry }: LedgerJournalRowProps) => (
  <tr>
    <td>{entry.accountName}</td>
    <td className={entry.side === 'debit' ? styles.debit : styles.credit}>
      {entry.side}
    </td>
    <td>{formatCents(entry.amountCents)}</td>
    <td>{entry.paystackReference ?? '—'}</td>
    <td>{new Date(entry.createdAt).toLocaleString()}</td>
  </tr>
)

type LedgerJournalTableProps = {
  readonly entries: readonly LedgerEntry[]
}

export const LedgerJournalTable = ({ entries }: LedgerJournalTableProps) => (
  <section className={styles.panel}>
    <h2 className={styles.panelTitle}>Ledger journal</h2>
    {entries.length === 0 ? (
      <p className={styles.empty}>No journal entries yet.</p>
    ) : (
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Account</th>
            <th>Side</th>
            <th>Amount</th>
            <th>Reference</th>
            <th>Created</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <LedgerJournalRow key={entry.id} entry={entry} />
          ))}
        </tbody>
      </table>
    )}
  </section>
)