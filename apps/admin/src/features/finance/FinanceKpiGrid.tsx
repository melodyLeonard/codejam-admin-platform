import type { FinanceKpi } from '../ledger/ledgerMetrics'
import styles from './FinancePage.module.css'

type FinanceKpiGridProps = {
  readonly kpis: readonly FinanceKpi[]
}

export const FinanceKpiGrid = ({ kpis }: FinanceKpiGridProps) => (
  <div className={styles.kpiGrid}>
    {kpis.map((kpi) => (
      <div key={kpi.label} className={styles.kpiCard} data-tone={kpi.tone}>
        <div className={styles.kpiLabel}>{kpi.label}</div>
        <div className={styles.kpiValue}>{kpi.value}</div>
        <div className={styles.kpiSub}>{kpi.sub}</div>
      </div>
    ))}
  </div>
)