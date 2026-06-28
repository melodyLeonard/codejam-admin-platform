import styles from './FinancePage.module.css'

type FinancePayoutsPanelProps = {
  readonly hasJournalEntries: boolean
}

export const FinancePayoutsPanel = ({
  hasJournalEntries,
}: FinancePayoutsPanelProps) => (
  <section className={styles.payoutPanel}>
    <div className={styles.payoutHeader}>
      <h2 className={styles.panelTitle}>Pending payouts</h2>
      <button type="button" className={styles.payoutBtn} disabled>
        Run payout batch
      </button>
    </div>
    <p className={styles.emptyState}>
      {hasJournalEntries
        ? 'Payout scheduling connects to commerce settlement — review the ledger journal below for current balances.'
        : 'No payout recipients yet. Payouts appear after settled ledger credits.'}
    </p>
  </section>
)