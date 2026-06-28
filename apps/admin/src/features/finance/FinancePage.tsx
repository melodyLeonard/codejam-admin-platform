import {
  useLedgerJournalQuery,
  usePaystackReconciliationQuery,
} from '@codejam/graphql'
import { useTranslation } from '@codejam/i18n'
import { LedgerJournalTable } from '../ledger/LedgerJournalTable'
import { ReconciliationTable } from '../ledger/ReconciliationTable'
import { buildFinanceKpis } from '../ledger/ledgerMetrics'
import { formatAdminError } from '../shared/formatAdminError'
import shared from '../shared/AdminShared.module.css'
import { FinanceKpiGrid } from './FinanceKpiGrid'
import { FinancePayoutsPanel } from './FinancePayoutsPanel'

export const FinancePage = () => {
  const { t } = useTranslation()
  const journalQuery = useLedgerJournalQuery()
  const reconciliationQuery = usePaystackReconciliationQuery()

  if (journalQuery.loading || reconciliationQuery.loading) {
    return <p className={shared.loading}>{t('admin.finance.loading')}</p>
  }

  const queryError =
    formatAdminError(journalQuery.error, t)
    ?? formatAdminError(reconciliationQuery.error, t)
  if (queryError) {
    return (
      <div className={shared.page}>
        <p className={shared.error} role="alert">
          {queryError}
        </p>
      </div>
    )
  }

  const journal = journalQuery.data?.ledgerJournal ?? []
  const reconciliation = reconciliationQuery.data?.paystackReconciliation ?? []

  return (
    <div className={shared.page}>
      <h1 className={shared.title}>{t('admin.finance.title')}</h1>
      <p className={shared.subtitle}>{t('admin.finance.subtitle')}</p>
      <FinanceKpiGrid kpis={buildFinanceKpis(journal, reconciliation)} />
      <FinancePayoutsPanel hasJournalEntries={journal.length > 0} />
      <LedgerJournalTable entries={journal} />
      <ReconciliationTable rows={reconciliation} />
    </div>
  )
}