import {
  useLedgerJournalQuery,
  usePaystackReconciliationQuery,
} from '@codejam/graphql'
import { useTranslation } from '@codejam/i18n'
import { buildOverviewKpis } from '../ledger/ledgerMetrics'
import { formatAdminError } from '../shared/formatAdminError'
import shared from '../shared/AdminShared.module.css'
import { OverviewActivity } from './OverviewActivity'
import { OverviewKpiGrid } from './OverviewKpiGrid'
import styles from './OverviewPage.module.css'

export const OverviewPage = () => {
  const { t } = useTranslation()
  const journalQuery = useLedgerJournalQuery()
  const reconciliationQuery = usePaystackReconciliationQuery()

  if (journalQuery.loading || reconciliationQuery.loading) {
    return <p className={shared.loading}>{t('admin.overview.loading')}</p>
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
  const recentJournal = [...journal]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5)

  return (
    <div className={shared.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={shared.title}>{t('admin.overview.title')}</h1>
          <p className={shared.subtitle}>{t('admin.overview.subtitle')}</p>
        </div>
      </div>
      <OverviewKpiGrid kpis={buildOverviewKpis(journal, reconciliation)} />
      <OverviewActivity entries={recentJournal} />
    </div>
  )
}