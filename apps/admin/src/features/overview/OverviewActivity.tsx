import type { LedgerEntry } from '@codejam/graphql'
import { formatCents } from '../ledger/formatCents'
import styles from './OverviewPage.module.css'

type OverviewActivityProps = {
  readonly entries: readonly LedgerEntry[]
}

export const OverviewActivity = ({ entries }: OverviewActivityProps) => (
  <section className={styles.activityPanel}>
    <h2 className={styles.panelTitle}>Recent ledger activity</h2>
    {entries.length === 0 ? (
      <p className={styles.emptyState}>No ledger postings yet.</p>
    ) : (
      <ul className={styles.activityList}>
        {entries.map((entry) => (
          <li key={entry.id} className={styles.activityRow}>
            <span className={styles.activityText}>
              {entry.accountName} · {entry.side} ·{' '}
              {formatCents(entry.amountCents)}
            </span>
            <span className={styles.activityTime}>
              {new Date(entry.createdAt).toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    )}
  </section>
)