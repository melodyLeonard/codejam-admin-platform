import type { FinanceKpi } from '../ledger/ledgerMetrics'
import styles from './OverviewPage.module.css'

type OverviewKpiGridProps = {
  readonly kpis: readonly FinanceKpi[]
}

export const OverviewKpiGrid = ({ kpis }: OverviewKpiGridProps) => (
  <div className={styles.kpiGrid}>
    {kpis.map((kpi) => (
      <div key={kpi.label} className={styles.kpiCard}>
        <div className={styles.kpiLabel}>{kpi.label}</div>
        <div className={styles.kpiValue}>{kpi.value}</div>
        <div className={styles.kpiSub}>{kpi.sub}</div>
      </div>
    ))}
  </div>
)