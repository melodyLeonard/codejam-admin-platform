import { Card } from '../Card/Card'
import styles from './KpiCard.module.css'

type KpiCardProps = {
  readonly label: string
  readonly value: string
  readonly delta: string
  readonly deltaColor: string
}

export const KpiCard = ({ label, value, delta, deltaColor }: KpiCardProps) => (
  <Card>
    <div className={styles.label}>{label}</div>
    <div className={styles.value}>{value}</div>
    <div className={styles.delta} style={{ color: deltaColor }}>
      {delta}
    </div>
  </Card>
)